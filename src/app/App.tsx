import { useState } from "react";
import { ReadinessDashboard } from "@/app/components/ReadinessDashboard";
import { ActiveWorkout } from "@/app/components/ActiveWorkout";
import { PostSessionSummary } from "@/app/components/PostSessionSummary";
import { CoachPortal } from "@/app/components/CoachPortal";

type Screen = 'dashboard' | 'workout' | 'summary' | 'coach';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  return (
    <div className="min-h-screen bg-zinc-50">
      {currentScreen === 'dashboard' && (
        <ReadinessDashboard onStartWorkout={() => setCurrentScreen('workout')} />
      )}
      {currentScreen === 'workout' && (
        <ActiveWorkout onCompleteWorkout={() => setCurrentScreen('summary')} />
      )}
      {currentScreen === 'summary' && (
        <PostSessionSummary onViewCoachPortal={() => setCurrentScreen('coach')} />
      )}
      {currentScreen === 'coach' && (
        <CoachPortal onBack={() => setCurrentScreen('dashboard')} />
      )}
    </div>
  );
}
