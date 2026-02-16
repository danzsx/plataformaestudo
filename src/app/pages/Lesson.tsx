import { useParams, Link, useNavigate } from 'react-router';
import { useState, useRef, useEffect } from 'react';
import { getSubjectById, getTopicById, getLessonById } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Circle,
  PlayCircle,
  Maximize,
  Minimize,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { ScrollArea } from '../components/ui/scroll-area';

export default function Lesson() {
  const { subjectId, topicId, lessonId } = useParams<{
    subjectId: string;
    topicId: string;
    lessonId: string;
  }>();
  const navigate = useNavigate();

  const {
    markLessonComplete,
    updateWatchedTime,
    setLastLesson,
    getLessonProgress,
    syncing,
    recordStudyTime,
  } = useProgress();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSidebar, setShowSidebar] = useState(true);
  const lastRecordedTime = useRef(0); // Track last recorded time

  const subject = subjectId ? getSubjectById(subjectId) : undefined;
  const topic = subjectId && topicId ? getTopicById(subjectId, topicId) : undefined;
  const lesson = subjectId && topicId && lessonId ? getLessonById(subjectId, topicId, lessonId) : undefined;

  // Obter todas as aulas do tópico para navegação
  const lessons = topic?.lessons || [];
  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  // Configurar última aula assistida
  useEffect(() => {
    if (subjectId && topicId && lessonId) {
      setLastLesson(subjectId, topicId, lessonId);
    }
  }, [subjectId, topicId, lessonId, setLastLesson]);

  // Carregar progresso salvo ao montar o componente ou mudar de aula
  useEffect(() => {
    if (lessonId && videoRef.current) {
      // Apenas carregar o progresso inicial se não estivermos já reproduzindo ou se mudou a aula
      const progress = getLessonProgress(lessonId);
      if (progress.watchedTime > 0 && !progress.completed) {
        videoRef.current.currentTime = progress.watchedTime;
        lastRecordedTime.current = progress.watchedTime;
      } else {
        lastRecordedTime.current = 0;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]); // Removido getLessonProgress para evitar loop de reset

  // Salvar progresso a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      if (lessonId && subjectId && videoRef.current && isPlaying) {
        const currentSeconds = Math.floor(videoRef.current.currentTime);
        const timeElapsed = currentSeconds - lastRecordedTime.current;

        // Se o tempo decorrido for negativo (voltou o vídeo) ou muito grande (adiantou o vídeo ou pausou por muito tempo)
        // apenas atualizamos o lastRecordedTime sem contar como tempo estudado
        const isSeek = timeElapsed < 0 || timeElapsed > 10;

        if (!isSeek && timeElapsed > 0) {
          recordStudyTime(subjectId, timeElapsed);
        }

        // Sempre atualizar o tempo assistido e o último tempo gravado
        updateWatchedTime(lessonId, currentSeconds);
        lastRecordedTime.current = currentSeconds;
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [lessonId, subjectId, isPlaying, updateWatchedTime, recordStudyTime]);

  // Handlers de vídeo
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleVideoEnd = () => {
    if (lessonId) {
      markLessonComplete(lessonId);
      // Auto-avançar para próxima aula se existir
      if (nextLesson && subjectId && topicId) {
        setTimeout(() => {
          navigate(`/subject/${subjectId}/topic/${topicId}/lesson/${nextLesson.id}`);
        }, 1500);
      }
    }
  };

  const handleMarkComplete = () => {
    if (lessonId) {
      markLessonComplete(lessonId);
    }
  };

  const handlePrevious = () => {
    if (previousLesson && subjectId && topicId) {
      navigate(`/subject/${subjectId}/topic/${topicId}/lesson/${previousLesson.id}`);
    }
  };

  const handleNext = () => {
    if (nextLesson && subjectId && topicId) {
      navigate(`/subject/${subjectId}/topic/${topicId}/lesson/${nextLesson.id}`);
    }
  };

  // Formatar tempo
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!subject || !topic || !lesson) {
    return (
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-semibold mb-2">Aula não encontrada</h1>
          <Link to="/" className="text-blue-400 hover:underline">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  const lessonProgress = getLessonProgress(lesson.id);

  return (
    <div className="h-screen bg-neutral-900 flex flex-col">
      {/* Top Bar */}
      <header className="bg-neutral-800 border-b border-neutral-700">
        <div className="px-6 py-4 flex items-center justify-between">
          <Link
            to={`/subject/${subjectId}`}
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {subject.title}
          </Link>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSidebar(!showSidebar)}
            className="text-neutral-400 hover:text-white"
          >
            {showSidebar ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            <span className="ml-2">{showSidebar ? 'Ocultar Lista' : 'Mostrar Lista'}</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Section */}
        <div className={`flex-1 flex flex-col ${showSidebar ? 'pr-0' : 'pr-0'}`}>
          {/* Video Player */}
          <div className="flex-1 bg-black flex items-center justify-center p-6">
            <div className="w-full max-w-5xl">
              <video
                ref={videoRef}
                src={lesson.videoUrl}
                controls
                className="w-full rounded-lg shadow-2xl"
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleVideoEnd}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            </div>
          </div>

          {/* Video Info & Controls */}
          <div className="bg-neutral-800 border-t border-neutral-700 px-6 py-6">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-neutral-400 mb-1">{topic.title}</p>
                  <h1 className="text-2xl font-semibold text-white mb-2">{lesson.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-neutral-400">
                    <span>
                      {formatTime(currentTime)} / {formatTime(lesson.duration)}
                    </span>
                    {lessonProgress.completed && (
                      <span className="flex items-center gap-1 text-green-400">
                        <CheckCircle className="w-4 h-4" />
                        Concluída
                      </span>
                    )}
                  </div>
                </div>

                {!lessonProgress.completed && (
                  <Button onClick={handleMarkComplete} className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Marcar como Concluída
                  </Button>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3">
                <Button
                  onClick={handlePrevious}
                  disabled={!previousLesson}
                  variant="outline"
                  className="flex-1 border-neutral-600 text-neutral-300 hover:bg-neutral-700"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Aula Anterior
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!nextLesson}
                  variant="outline"
                  className="flex-1 border-neutral-600 text-neutral-300 hover:bg-neutral-700"
                >
                  Próxima Aula
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Lesson List */}
        {showSidebar && (
          <aside className="w-96 bg-neutral-800 border-l border-neutral-700 flex flex-col">
            <div className="px-6 py-4 border-b border-neutral-700">
              <h2 className="font-semibold text-white">{topic.title}</h2>
              <p className="text-sm text-neutral-400 mt-1">
                {lessons.length} aulas
              </p>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-3">
                {lessons.map((l, index) => {
                  const isActive = l.id === lessonId;
                  const progress = getLessonProgress(l.id);

                  return (
                    <Link
                      key={l.id}
                      to={`/subject/${subjectId}/topic/${topicId}/lesson/${l.id}`}
                      className={`flex items-start gap-3 p-3 rounded-lg mb-2 transition-colors ${isActive
                        ? 'bg-neutral-700 border border-neutral-600'
                        : 'hover:bg-neutral-750 border border-transparent'
                        }`}
                    >
                      {/* Status Icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        {progress.completed ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : isActive ? (
                          <PlayCircle className="w-5 h-5 text-blue-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-neutral-500" />
                        )}
                      </div>

                      {/* Lesson Info */}
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-neutral-400 mb-1">
                          Aula {String(index + 1).padStart(2, '0')}
                        </div>
                        <div
                          className={`text-sm font-medium ${isActive ? 'text-white' : 'text-neutral-300'
                            }`}
                        >
                          {l.title}
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                          {formatTime(l.duration)}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </ScrollArea>
          </aside>
        )}
      </div>
    </div>
  );
}