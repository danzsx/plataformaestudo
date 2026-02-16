import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Clock, TrendingUp, Target, Flame } from 'lucide-react';

interface StudyStatsProps {
  todayTime: number;
  weekTime: number;
  weeklyData: Array<{ date: string; time: number; label: string }>;
}

export function StudyStats({ todayTime, weekTime, weeklyData }: StudyStatsProps) {
  // Formatar tempo em horas e minutos
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes}min`;
  };

  // Calcular média diária
  const avgDailyTime = Math.floor(weekTime / 7);

  // Formatar dados para o gráfico (converter para minutos)
  const chartData = weeklyData.map(day => ({
    name: day.label,
    minutos: Math.floor(day.time / 60),
    tempo: formatTime(day.time),
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 shadow-lg">
          <p className="text-white text-sm font-medium">{payload[0].payload.name}</p>
          <p className="text-neutral-300 text-sm">{payload[0].payload.tempo}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <h2 className="text-xl font-semibold text-neutral-900 mb-6 flex items-center gap-2">
        <TrendingUp className="w-5 h-5" />
        Suas Estatísticas
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Today */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-2 text-blue-700 mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Hoje</span>
          </div>
          <p className="text-3xl font-bold text-blue-900 mb-1">{formatTime(todayTime)}</p>
          <p className="text-xs text-blue-600">de estudo realizado</p>
        </div>

        {/* Week */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center gap-2 text-purple-700 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-sm font-medium">Esta Semana</span>
          </div>
          <p className="text-3xl font-bold text-purple-900 mb-1">{formatTime(weekTime)}</p>
          <p className="text-xs text-purple-600">últimos 7 dias</p>
        </div>

        {/* Average */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
          <div className="flex items-center gap-2 text-amber-700 mb-2">
            <Flame className="w-4 h-4" />
            <span className="text-sm font-medium">Média Diária</span>
          </div>
          <p className="text-3xl font-bold text-amber-900 mb-1">{formatTime(avgDailyTime)}</p>
          <p className="text-xs text-amber-600">por dia esta semana</p>
        </div>
      </div>

      {/* Weekly Chart */}
      {weekTime > 0 ? (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-neutral-700 mb-4">Últimos 7 dias</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#737373', fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: '#e5e5e5' }}
                />
                <YAxis 
                  tick={{ fill: '#737373', fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: '#e5e5e5' }}
                  label={{ value: 'Minutos', angle: -90, position: 'insideLeft', style: { fill: '#737373', fontSize: 12 } }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f5f5f5' }} />
                <Bar 
                  dataKey="minutos" 
                  fill="#6366f1" 
                  radius={[6, 6, 0, 0]}
                  maxBarSize={50}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-neutral-200 rounded-lg mt-6">
          <Clock className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-700 font-medium mb-1">Nenhuma estatística ainda</p>
          <p className="text-neutral-500 text-sm">
            Comece a assistir aulas para ver seu progresso
          </p>
        </div>
      )}
    </div>
  );
}