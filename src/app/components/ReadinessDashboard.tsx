import { Activity, Moon, Heart, TrendingUp, Zap } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { Button } from "@/app/components/ui/button";

interface ReadinessDashboardProps {
  onStartWorkout: () => void;
}

export function ReadinessDashboard({ onStartWorkout }: ReadinessDashboardProps) {
  const readinessScore = 87;
  const sleepHours = 7.5;
  const restingHR = 52;
  const hrVariability = 68;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-4 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1 text-zinc-900">Good Morning, Alex</h1>
        <p className="text-zinc-600 text-sm font-medium">Tuesday, February 3, 2026</p>
      </div>

      {/* Readiness Score Card */}
      <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 border-0 p-6 mb-4 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-emerald-50 text-sm mb-1 font-semibold">AI Readiness Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-white">{readinessScore}</span>
              <span className="text-white text-lg font-semibold">/100</span>
            </div>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <Zap className="w-8 h-8 text-white" />
          </div>
        </div>
        <p className="text-white text-sm font-medium">
          Excellent recovery detected. You're cleared for high-intensity training today.
        </p>
      </Card>

      {/* Biometric Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="bg-white border-zinc-200 p-4 shadow">
          <Moon className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-2xl font-bold mb-1 text-zinc-900">{sleepHours}h</p>
          <p className="text-zinc-600 text-xs font-semibold">Sleep</p>
        </Card>
        <Card className="bg-white border-zinc-200 p-4 shadow">
          <Heart className="w-5 h-5 text-red-600 mb-2" />
          <p className="text-2xl font-bold mb-1 text-zinc-900">{restingHR}</p>
          <p className="text-zinc-600 text-xs font-semibold">Resting HR</p>
        </Card>
        <Card className="bg-white border-zinc-200 p-4 shadow">
          <Activity className="w-5 h-5 text-purple-600 mb-2" />
          <p className="text-2xl font-bold mb-1 text-zinc-900">{hrVariability}</p>
          <p className="text-zinc-600 text-xs font-semibold">HRV</p>
        </Card>
      </div>

      {/* AI-Adjusted Plan */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-zinc-900">Today's AI-Adjusted Plan</h2>
        </div>
        
        <Card className="bg-white border-zinc-200 p-4 mb-3 shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-zinc-900 mb-1">Power Clean 5x3</h3>
              <p className="text-zinc-600 text-sm font-medium">Target: 225 lbs</p>
            </div>
            <div className="bg-emerald-100 px-2 py-1 rounded text-emerald-700 text-xs font-bold">
              +10 lbs
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600 font-medium">Volume adjusted</span>
              <span className="text-zinc-900 font-semibold">Based on recovery</span>
            </div>
            <Progress value={75} className="h-1.5" />
          </div>
        </Card>

        <Card className="bg-white border-zinc-200 p-4 mb-3 shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-zinc-900 mb-1">Front Squat 4x6</h3>
              <p className="text-zinc-600 text-sm font-medium">Target: 185 lbs</p>
            </div>
            <div className="bg-zinc-200 px-2 py-1 rounded text-zinc-800 text-xs font-bold">
              Same
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600 font-medium">Optimal load</span>
              <span className="text-zinc-900 font-semibold">Maintain technique focus</span>
            </div>
            <Progress value={50} className="h-1.5" />
          </div>
        </Card>

        <Card className="bg-white border-zinc-200 p-4 shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-zinc-900 mb-1">Accessory Work</h3>
              <p className="text-zinc-600 text-sm font-medium">Pull-ups, Core, Mobility</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600 font-medium">Recovery emphasis</span>
              <span className="text-zinc-900 font-semibold">15-20 min</span>
            </div>
            <Progress value={25} className="h-1.5" />
          </div>
        </Card>
      </div>

      {/* Start Workout Button */}
      <Button 
        onClick={onStartWorkout}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-14 text-lg font-bold shadow-lg"
      >
        Start Workout Session
      </Button>
    </div>
  );
}
