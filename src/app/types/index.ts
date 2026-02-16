export interface Lesson {
  id: string;
  title: string;
  duration: number; // em segundos
  videoUrl: string;
  order: number;
}

export interface Topic {
  id: string;
  title: string;
  lessons: Lesson[];
  order: number;
}

export interface Subject {
  id: string;
  title: string;
  description: string;
  color: string;
  topics: Topic[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  watchedTime: number;
  lastWatched?: number;
}

export interface DailyStats {
  date: string; // formato YYYY-MM-DD
  totalTime: number; // tempo total em segundos
  lessonsCompleted: number;
  subjects: Record<string, number>; // tempo por matéria
}

export interface Progress {
  lessons: Record<string, LessonProgress>;
  lastLesson?: {
    subjectId: string;
    topicId: string;
    lessonId: string;
  };
  dailyStats?: Record<string, DailyStats>; // stats organizadas por data
}