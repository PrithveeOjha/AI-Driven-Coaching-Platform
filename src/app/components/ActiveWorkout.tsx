import { useState, useEffect } from "react";
import { AlertCircle, Check, Camera, Heart } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";

interface ActiveWorkoutProps {
  onCompleteWorkout: () => void;
}

export function ActiveWorkout({ onCompleteWorkout }: ActiveWorkoutProps) {
  const [currentSet, setCurrentSet] = useState(1);
  const [currentRep, setCurrentRep] = useState(0);
  const [heartRate, setHeartRate] = useState(142);
  const [isRecording, setIsRecording] = useState(false);
  const [formFeedback, setFormFeedback] = useState<string[]>([]);
  const [repQuality, setRepQuality] = useState<'good' | 'warning' | null>(null);

  const totalSets = 5;
  const repsPerSet = 3;

  // Simulate real-time form analysis
  useEffect(() => {
    if (isRecording && currentRep > 0) {
      const feedbackOptions = [
        { message: "Knees tracking over toes ✓", quality: 'good' as const },
        { message: "Chest up, good posture ✓", quality: 'good' as const },
        { message: "Bar path needs correction", quality: 'warning' as const },
        { message: "Drive through heels ✓", quality: 'good' as const },
        { message: "Hip extension incomplete", quality: 'warning' as const },
      ];
      
      const feedback = feedbackOptions[Math.floor(Math.random() * feedbackOptions.length)];
      setFormFeedback(prev => [...prev.slice(-2), feedback.message]);
      setRepQuality(feedback.quality);

      // Simulate heart rate changes
      setHeartRate(prev => Math.min(180, prev + Math.floor(Math.random() * 8 - 2)));
    }
  }, [currentRep, isRecording]);

  const handleStartRep = () => {
    setIsRecording(true);
    setCurrentRep(prev => prev + 1);
    setFormFeedback([]);
    setRepQuality(null);
  };

  const handleCompleteRep = () => {
    setIsRecording(false);
    if (currentRep >= repsPerSet) {
      if (currentSet < totalSets) {
        setCurrentSet(prev => prev + 1);
        setCurrentRep(0);
      } else {
        // Workout complete
        setTimeout(onCompleteWorkout, 1000);
      }
    }
  };

  const handleNextSet = () => {
    if (currentSet < totalSets) {
      setCurrentSet(prev => prev + 1);
      setCurrentRep(0);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-zinc-200 p-4 shadow">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-xl font-bold text-zinc-900">Power Clean</h1>
          <div className="flex items-center gap-2 bg-red-100 px-3 py-1 rounded-full">
            <Heart className="w-4 h-4 text-red-600" />
            <span className="text-red-700 font-bold">{heartRate}</span>
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <span className="text-zinc-600 font-semibold">Set {currentSet}/{totalSets}</span>
          <span className="text-zinc-400">•</span>
          <span className="text-zinc-600 font-semibold">Target: 225 lbs</span>
        </div>
      </div>

      {/* Camera View with Skeletal Overlay */}
      <div className="flex-1 relative bg-zinc-100">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Simulated Camera Feed */}
          <div className="w-full h-full bg-gradient-to-b from-zinc-200 to-zinc-300 relative overflow-hidden">
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-30">
              <div className="grid grid-cols-3 grid-rows-3 w-full h-full border border-emerald-600">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="border border-emerald-600" />
                ))}
              </div>
            </div>

            {/* Skeletal tracking points */}
            {isRecording && (
              <svg className="absolute inset-0 w-full h-full">
                {/* Simulated skeleton */}
                <circle cx="50%" cy="20%" r="12" fill="#059669" opacity="0.9" />
                <circle cx="50%" cy="35%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="40%" cy="35%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="60%" cy="35%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="50%" cy="55%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="45%" cy="75%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="55%" cy="75%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="45%" cy="92%" r="8" fill="#059669" opacity="0.9" />
                <circle cx="55%" cy="92%" r="8" fill="#059669" opacity="0.9" />
                
                {/* Skeleton lines */}
                <line x1="50%" y1="20%" x2="50%" y2="35%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="50%" y1="35%" x2="40%" y2="35%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="50%" y1="35%" x2="60%" y2="35%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="50%" y1="35%" x2="50%" y2="55%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="50%" y1="55%" x2="45%" y2="75%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="50%" y1="55%" x2="55%" y2="75%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="45%" y1="75%" x2="45%" y2="92%" stroke="#059669" strokeWidth="3" opacity="0.8" />
                <line x1="55%" y1="75%" x2="55%" y2="92%" stroke="#059669" strokeWidth="3" opacity="0.8" />
              </svg>
            )}

            {/* Camera indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 px-3 py-2 rounded-full shadow-lg border border-zinc-200">
              <Camera className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700 text-sm font-bold">
                {isRecording ? 'TRACKING' : 'READY'}
              </span>
            </div>
          </div>
        </div>

        {/* Form Feedback Overlay */}
        <div className="absolute bottom-32 left-4 right-4 space-y-2">
          {formFeedback.map((feedback, index) => (
            <Card 
              key={index} 
              className={`p-3 border-0 shadow-lg ${
                feedback.includes('✓') 
                  ? 'bg-emerald-600' 
                  : 'bg-amber-500'
              } animate-in slide-in-from-bottom`}
            >
              <div className="flex items-center gap-2">
                {feedback.includes('✓') ? (
                  <Check className="w-5 h-5 text-white" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-white" />
                )}
                <p className="text-white font-bold">{feedback}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Control Panel */}
      <div className="bg-white border-t border-zinc-200 p-4 shadow-lg">
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-zinc-600 font-semibold">Rep Progress</span>
            <span className="text-zinc-900 font-bold">{currentRep}/{repsPerSet}</span>
          </div>
          <Progress value={(currentRep / repsPerSet) * 100} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {!isRecording && currentRep < repsPerSet ? (
            <Button 
              onClick={handleStartRep}
              className="bg-emerald-600 hover:bg-emerald-700 text-white h-14 text-lg font-bold col-span-2 shadow"
            >
              Start Rep {currentRep + 1}
            </Button>
          ) : null}

          {isRecording ? (
            <Button 
              onClick={handleCompleteRep}
              className="bg-blue-600 hover:bg-blue-700 text-white h-14 text-lg font-bold col-span-2 shadow"
            >
              Complete Rep
            </Button>
          ) : null}

          {!isRecording && currentRep >= repsPerSet && currentSet < totalSets ? (
            <>
              <Button 
                variant="outline"
                className="h-14 text-lg font-bold border-zinc-300 text-zinc-700 bg-white shadow"
              >
                Rest (1:30)
              </Button>
              <Button 
                onClick={handleNextSet}
                className="bg-emerald-600 hover:bg-emerald-700 text-white h-14 text-lg font-bold shadow"
              >
                Next Set
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
