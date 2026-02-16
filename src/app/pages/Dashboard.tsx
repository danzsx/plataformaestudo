import { Link } from 'react-router';
import { useProgress } from '../hooks/useProgress';
import { subjects, getAllLessonsForSubject } from '../data/courses';
import { BookOpen, PlayCircle, Clock } from 'lucide-react';
import { Progress } from '../components/ui/progress';
import { StudyStats } from '../components/StudyStats';

export default function Dashboard() {
  const { 
    progress, 
    calculateProgress, 
    countCompleted, 
    loading, 
    useLocalStorage,
    getTodayStudyTime,
    getWeekStudyTime,
    getWeeklyStats,
  } = useProgress();

  // Formatar duração total
  const formatTotalDuration = (subjectId: string) => {
    const lessons = getAllLessonsForSubject(subjectId);
    const totalSeconds = lessons.reduce((sum, lesson) => sum + lesson.duration, 0);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}min`;
  };

  // Obter última aula assistida
  const lastLesson = progress.lastLesson;
  const continueWatchingSubject = lastLesson
    ? subjects.find((s) => s.id === lastLesson.subjectId)
    : null;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-neutral-300 border-t-neutral-900 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Carregando seus estudos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-semibold text-neutral-900">Meus Estudos</h1>
          <p className="text-neutral-600 mt-1">Continue de onde parou ou explore novos conteúdos</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Continue Watching Section */}
        {lastLesson && continueWatchingSubject && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <PlayCircle className="w-5 h-5" />
              Continuar Assistindo
            </h2>
            <Link
              to={`/subject/${lastLesson.subjectId}/topic/${lastLesson.topicId}/lesson/${lastLesson.lessonId}`}
              className="block bg-gradient-to-r from-neutral-900 to-neutral-700 rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm mb-1">Última aula</p>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {continueWatchingSubject.title}
                  </h3>
                  <p className="text-neutral-300">
                    Clique para retomar seus estudos
                  </p>
                </div>
                <PlayCircle className="w-16 h-16 text-white opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          </section>
        )}

        {/* Subjects Grid */}
        <section>
          <h2 className="text-xl font-semibold text-neutral-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Todas as Matérias
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => {
              const allLessons = getAllLessonsForSubject(subject.id);
              const lessonIds = allLessons.map((l) => l.id);
              const progressPercent = calculateProgress(lessonIds);
              const completed = countCompleted(lessonIds);
              const total = lessonIds.length;

              return (
                <Link
                  key={subject.id}
                  to={`/subject/${subject.id}`}
                  className="bg-white rounded-xl p-6 border border-neutral-200 hover:shadow-lg hover:border-neutral-300 transition-all duration-300 group"
                >
                  {/* Color Indicator */}
                  <div
                    className="w-full h-1 rounded-full mb-4"
                    style={{ backgroundColor: subject.color }}
                  />

                  {/* Subject Title */}
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-neutral-700 transition-colors">
                    {subject.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
                    {subject.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{subject.topics.length} assuntos</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTotalDuration(subject.id)}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600">
                        {completed} de {total} aulas concluídas
                      </span>
                      <span className="font-semibold text-neutral-900">{progressPercent}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Study Stats */}
        <section className="mt-12">
          <StudyStats
            todayTime={getTodayStudyTime()}
            weekTime={getWeekStudyTime()}
            weeklyData={getWeeklyStats()}
          />
        </section>
      </main>
    </div>
  );
}