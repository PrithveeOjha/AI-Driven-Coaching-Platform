import { TrendingUp, Activity, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

interface PostSessionSummaryProps {
  onViewCoachPortal: () => void;
}

export function PostSessionSummary({ onViewCoachPortal }: PostSessionSummaryProps) {
  const sessionData = [
    { set: 'Set 1', quality: 95, color: '#059669' },
    { set: 'Set 2', quality: 92, color: '#059669' },
    { set: 'Set 3', quality: 78, color: '#f59e0b' },
    { set: 'Set 4', quality: 85, color: '#059669' },
    { set: 'Set 5', quality: 88, color: '#059669' },
  ];

  const aiInsights = [
    {
      type: 'success',
      title: 'Excellent Hip Extension',
      description: 'Improved 12% from last session',
      icon: CheckCircle,
      color: 'emerald'
    },
    {
      type: 'warning',
      title: 'Bar Path Variance in Set 3',
      description: 'Drifted forward during catch phase',
      icon: AlertTriangle,
      color: 'amber'
    },
    {
      type: 'info',
      title: 'Consistent Velocity',
      description: 'Maintained speed across all sets',
      icon: TrendingUp,
      color: 'blue'
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-4 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-zinc-900">Session Complete</h1>
        <p className="text-zinc-600 text-sm font-semibold">Power Clean • 5 sets • 32 min</p>
      </div>

      {/* Overall Score */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-0 p-6 mb-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-50 text-sm mb-1 font-semibold">AI Performance Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-white">87</span>
              <span className="text-white text-lg font-semibold">/100</span>
            </div>
            <p className="text-white text-sm mt-2 font-medium">
              Strong session. Form quality maintained above target.
            </p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <Activity className="w-8 h-8 text-white" />
          </div>
        </div>
      </Card>

      {/* Set Quality Chart */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3 text-zinc-900">Form Quality by Set</h2>
        <Card className="bg-white border-zinc-200 p-4 shadow">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={sessionData}>
              <XAxis 
                dataKey="set" 
                tick={{ fill: '#52525b', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: '#d4d4d8' }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fill: '#52525b', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: '#d4d4d8' }}
              />
              <Bar dataKey="quality" radius={[8, 8, 0, 0]}>
                {sessionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 pt-3 border-t border-zinc-200">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600 font-semibold">Average Quality</span>
              <span className="text-zinc-900 font-bold">87.6%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Insights */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3 text-zinc-900">AI Analysis</h2>
        <div className="space-y-3">
          {aiInsights.map((insight, index) => {
            const Icon = insight.icon;
            const colorMap = {
              emerald: 'bg-emerald-50 border-emerald-200',
              amber: 'bg-amber-50 border-amber-200',
              blue: 'bg-blue-50 border-blue-200'
            };
            const iconColorMap = {
              emerald: 'text-emerald-600',
              amber: 'text-amber-600',
              blue: 'text-blue-600'
            };
            
            return (
              <Card 
                key={index}
                className={`${colorMap[insight.color as keyof typeof colorMap]} border p-4 shadow`}
              >
                <div className="flex gap-3">
                  <Icon className={`w-5 h-5 ${iconColorMap[insight.color as keyof typeof iconColorMap]} flex-shrink-0 mt-0.5`} />
                  <div>
                    <h3 className="font-bold mb-1 text-zinc-900">{insight.title}</h3>
                    <p className="text-sm text-zinc-700 font-medium">{insight.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Intensity Breakdown */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3 text-zinc-900">Intensity Breakdown</h2>
        <Card className="bg-white border-zinc-200 p-4 space-y-4 shadow">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-600 font-semibold">Average Heart Rate</span>
              <span className="text-zinc-900 font-bold">156 bpm</span>
            </div>
            <Progress value={78} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-600 font-semibold">Peak Velocity</span>
              <span className="text-zinc-900 font-bold">2.4 m/s</span>
            </div>
            <Progress value={92} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-600 font-semibold">Time Under Tension</span>
              <span className="text-zinc-900 font-bold">18 min</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 font-bold shadow"
        >
          Share with Coach
        </Button>
        <Button 
          onClick={onViewCoachPortal}
          variant="outline"
          className="w-full border-zinc-300 text-zinc-700 bg-white h-12 font-bold shadow"
        >
          View Coach Portal
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
