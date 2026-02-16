import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { getSubjectById, getAllLessonsForSubject } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { ArrowLeft, PlayCircle, CheckCircle, Circle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Progress } from '../components/ui/progress';

export default function Subject() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { calculateProgress, countCompleted, getLessonProgress } = useProgress();
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});

  const toggleTopic = (topicId: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  const subject = subjectId ? getSubjectById(subjectId) : undefined;

  if (!subject) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-2">Matéria não encontrada</h1>
          <Link to="/" className="text-blue-600 hover:underline">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  const allLessons = getAllLessonsForSubject(subject.id);
  const overallProgress = calculateProgress(allLessons.map((l) => l.id));
  const totalCompleted = countCompleted(allLessons.map((l) => l.id));

  // Formatar duração
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para o início
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-neutral-900 mb-2">{subject.title}</h1>
              <p className="text-neutral-600">{subject.description}</p>
            </div>

            {/* Overall Progress */}
            <div className="bg-neutral-100 rounded-lg px-6 py-4 min-w-[200px]">
              <p className="text-sm text-neutral-600 mb-2">Progresso Geral</p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-semibold text-neutral-900">{overallProgress}%</span>
                <span className="text-sm text-neutral-600">
                  {totalCompleted}/{allLessons.length}
                </span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Topics */}
        <div className="space-y-8">
          {subject.topics.map((topic) => {
            const topicLessonIds = topic.lessons.map((l) => l.id);
            const topicProgress = calculateProgress(topicLessonIds);
            const topicCompleted = countCompleted(topicLessonIds);
            const isExpanded = expandedTopics[topic.id];

            return (
              <section key={topic.id} className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                {/* Topic Header */}
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full text-left bg-neutral-50/50 hover:bg-neutral-50 transition-colors"
                >
                  <div className={`flex items-center justify-between p-6 ${isExpanded ? 'border-b border-neutral-200' : ''}`}>
                    <div className="flex items-center gap-4">
                      <div className="bg-neutral-100 p-2 rounded-lg text-neutral-600">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-neutral-900 mb-1">{topic.title}</h2>
                        <p className="text-sm text-neutral-600">
                          {topicCompleted} de {topic.lessons.length} aulas concluídas
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-neutral-900">{topicProgress}%</div>
                      <Progress value={topicProgress} className="h-2 w-32 mt-2" />
                    </div>
                  </div>
                </button>

                {/* Lessons List - Collapsible */}
                {isExpanded && (
                  <div className="p-6 pt-2 space-y-3 bg-white">
                    {topic.lessons.map((lesson, index) => {
                      const lessonProgress = getLessonProgress(lesson.id);
                      const isCompleted = lessonProgress.completed;

                      return (
                        <Link
                          key={lesson.id}
                          to={`/subject/${subject.id}/topic/${topic.id}/lesson/${lesson.id}`}
                          className="flex items-center gap-4 p-4 rounded-lg hover:bg-neutral-50 transition-colors group border border-transparent hover:border-neutral-200"
                        >
                          {/* Status Icon */}
                          <div className="flex-shrink-0">
                            {isCompleted ? (
                              <CheckCircle
                                className="w-6 h-6 text-green-500"
                                style={{ fill: 'currentColor' }}
                              />
                            ) : (
                              <Circle className="w-6 h-6 text-neutral-300 group-hover:text-neutral-400" />
                            )}
                          </div>

                          {/* Lesson Number */}
                          <div className="flex-shrink-0 w-8 text-center">
                            <span className="text-sm font-medium text-neutral-500">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>

                          {/* Lesson Info */}
                          <div className="flex-1 min-w-0">
                            <h3
                              className={`font-medium ${isCompleted ? 'text-neutral-600' : 'text-neutral-900'
                                } group-hover:text-neutral-700 transition-colors`}
                            >
                              {lesson.title}
                            </h3>
                            {lessonProgress.watchedTime > 0 && !isCompleted && (
                              <p className="text-xs text-neutral-500 mt-1">
                                Assistido: {formatDuration(lessonProgress.watchedTime)}
                              </p>
                            )}
                          </div>

                          {/* Duration */}
                          <div className="flex items-center gap-2 text-sm text-neutral-500">
                            <Clock className="w-4 h-4" />
                            <span>{formatDuration(lesson.duration)}</span>
                          </div>

                          {/* Play Button */}
                          <div className="flex-shrink-0">
                            <PlayCircle className="w-8 h-8 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
