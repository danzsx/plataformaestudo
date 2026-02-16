import { useState, useEffect, useCallback } from 'react';
import { Progress, LessonProgress } from '../types';
import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-dc856d15`;
const STORAGE_KEY = 'course-progress';

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({ lessons: {} });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [useLocalStorage, setUseLocalStorage] = useState(false);

  // Fetch progress from server on mount, fallback to localStorage
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await fetch(`${API_URL}/progress`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProgress(data.progress);
          setUseLocalStorage(false);
        } else {
          throw new Error('Server not available');
        }
      } catch (error) {
        console.log('Server not available, using localStorage fallback');
        // Fallback to localStorage
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            setProgress(JSON.parse(stored));
          } catch {
            setProgress({ lessons: {} });
          }
        }
        setUseLocalStorage(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  // Save to localStorage when using fallback
  useEffect(() => {
    if (useLocalStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, useLocalStorage]);

  // Marcar aula como concluída
  const markLessonComplete = useCallback(async (lessonId: string) => {
    if (useLocalStorage) {
      // Local storage fallback
      setProgress((prev) => ({
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...prev.lessons[lessonId],
            lessonId,
            completed: true,
            watchedTime: prev.lessons[lessonId]?.watchedTime || 0,
            lastWatched: Date.now(),
          },
        },
      }));
      return;
    }

    setSyncing(true);
    try {
      const response = await fetch(`${API_URL}/progress/lesson/${lessonId}/complete`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProgress(data.progress);
      } else {
        throw new Error('Server request failed');
      }
    } catch (error) {
      console.error('Error marking lesson as complete, updating locally:', error);
      // Update locally if server fails
      setProgress((prev) => ({
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...prev.lessons[lessonId],
            lessonId,
            completed: true,
            watchedTime: prev.lessons[lessonId]?.watchedTime || 0,
            lastWatched: Date.now(),
          },
        },
      }));
    } finally {
      setSyncing(false);
    }
  }, [useLocalStorage, publicAnonKey]);

  // Atualizar tempo assistido
  const updateWatchedTime = useCallback(async (lessonId: string, time: number) => {
    if (useLocalStorage) {
      // Local storage fallback
      setProgress((prev) => ({
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...prev.lessons[lessonId],
            lessonId,
            completed: prev.lessons[lessonId]?.completed || false,
            watchedTime: time,
            lastWatched: Date.now(),
          },
        },
      }));
      return;
    }

    setSyncing(true);
    try {
      const response = await fetch(`${API_URL}/progress/lesson/${lessonId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          watchedTime: time,
          completed: progress.lessons[lessonId]?.completed || false,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setProgress(data.progress);
      } else {
        throw new Error('Server request failed');
      }
    } catch (error) {
      console.log('Error updating watched time, updating locally');
      // Update locally if server fails
      setProgress((prev) => ({
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...prev.lessons[lessonId],
            lessonId,
            completed: prev.lessons[lessonId]?.completed || false,
            watchedTime: time,
            lastWatched: Date.now(),
          },
        },
      }));
    } finally {
      setSyncing(false);
    }
  }, [useLocalStorage, progress, publicAnonKey]);

  // Definir última aula assistida
  const setLastLesson = useCallback(async (subjectId: string, topicId: string, lessonId: string) => {
    if (useLocalStorage) {
      // Local storage fallback
      setProgress((prev) => ({
        ...prev,
        lastLesson: { subjectId, topicId, lessonId },
      }));
      return;
    }

    try {
      const response = await fetch(`${API_URL}/progress/last-lesson`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subjectId, topicId, lessonId }),
      });

      if (response.ok) {
        const data = await response.json();
        setProgress(data.progress);
      } else {
        throw new Error('Server request failed');
      }
    } catch (error) {
      console.log('Error setting last lesson, updating locally');
      // Update locally if server fails
      setProgress((prev) => ({
        ...prev,
        lastLesson: { subjectId, topicId, lessonId },
      }));
    }
  }, [useLocalStorage, publicAnonKey]);

  // Obter progresso de uma aula específica
  const getLessonProgress = useCallback(
    (lessonId: string): LessonProgress => {
      return (
        progress.lessons[lessonId] || {
          lessonId,
          completed: false,
          watchedTime: 0,
        }
      );
    },
    [progress]
  );

  // Calcular progresso percentual de um conjunto de aulas
  const calculateProgress = useCallback(
    (lessonIds: string[]): number => {
      if (lessonIds.length === 0) return 0;
      const completed = lessonIds.filter((id) => progress.lessons[id]?.completed).length;
      return Math.round((completed / lessonIds.length) * 100);
    },
    [progress]
  );

  // Contar aulas concluídas
  const countCompleted = useCallback(
    (lessonIds: string[]): number => {
      return lessonIds.filter((id) => progress.lessons[id]?.completed).length;
    },
    [progress]
  );

  // Registrar tempo de estudo
  const recordStudyTime = useCallback(async (subjectId: string, timeInSeconds: number) => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    if (useLocalStorage) {
      // Local storage fallback
      setProgress((prev) => {
        const dailyStats = prev.dailyStats || {};
        const todayStats = dailyStats[today] || {
          date: today,
          totalTime: 0,
          lessonsCompleted: 0,
          subjects: {},
        };

        return {
          ...prev,
          dailyStats: {
            ...dailyStats,
            [today]: {
              ...todayStats,
              totalTime: todayStats.totalTime + timeInSeconds,
              subjects: {
                ...todayStats.subjects,
                [subjectId]: (todayStats.subjects[subjectId] || 0) + timeInSeconds,
              },
            },
          },
        };
      });
      return;
    }

    try {
      const response = await fetch(`${API_URL}/progress/record-time`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subjectId, timeInSeconds, date: today }),
      });

      if (response.ok) {
        const data = await response.json();
        setProgress(data.progress);
      } else {
        throw new Error('Server request failed');
      }
    } catch (error) {
      console.log('Error recording study time, updating locally');
      // Update locally if server fails
      setProgress((prev) => {
        const dailyStats = prev.dailyStats || {};
        const todayStats = dailyStats[today] || {
          date: today,
          totalTime: 0,
          lessonsCompleted: 0,
          subjects: {},
        };

        return {
          ...prev,
          dailyStats: {
            ...dailyStats,
            [today]: {
              ...todayStats,
              totalTime: todayStats.totalTime + timeInSeconds,
              subjects: {
                ...todayStats.subjects,
                [subjectId]: (todayStats.subjects[subjectId] || 0) + timeInSeconds,
              },
            },
          },
        };
      });
    }
  }, [useLocalStorage, publicAnonKey]);

  // Obter tempo estudado hoje
  const getTodayStudyTime = useCallback((): number => {
    const today = new Date().toISOString().split('T')[0];
    return progress.dailyStats?.[today]?.totalTime || 0;
  }, [progress]);

  // Obter tempo estudado esta semana
  const getWeekStudyTime = useCallback((): number => {
    const today = new Date();
    let total = 0;
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      total += progress.dailyStats?.[dateStr]?.totalTime || 0;
    }
    
    return total;
  }, [progress]);

  // Obter estatísticas dos últimos 7 dias
  const getWeeklyStats = useCallback((): Array<{ date: string; time: number; label: string }> => {
    const today = new Date();
    const stats = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayLabel = date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
      
      stats.push({
        date: dateStr,
        time: progress.dailyStats?.[dateStr]?.totalTime || 0,
        label: dayLabel,
      });
    }
    
    return stats;
  }, [progress]);

  return {
    progress,
    loading,
    syncing,
    useLocalStorage,
    markLessonComplete,
    updateWatchedTime,
    setLastLesson,
    getLessonProgress,
    calculateProgress,
    countCompleted,
    recordStudyTime,
    getTodayStudyTime,
    getWeekStudyTime,
    getWeeklyStats,
  };
}