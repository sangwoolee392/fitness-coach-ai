'use client';

import { useEffect } from 'react';
import { useChatStore } from '@/stores/chatStore';
import ChatInterface from '@/components/chat/ChatInterface';
import ProgressPanel from '@/components/gamification/ProgressPanel';
import AchievementToast from '@/components/gamification/AchievementToast';
import { Dumbbell } from 'lucide-react';

export default function Home() {
  const { initialize, initialized } = useChatStore();

  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialize, initialized]);

  if (!initialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Dumbbell className="w-16 h-16 mx-auto mb-4 text-primary animate-bounce" />
          <p className="text-gray-600">Loading FitCoach AI...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">FitCoach AI</h1>
              <p className="text-sm text-gray-600">Your Personal Fitness & Nutrition Coach</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area - 70% width */}
        <div className="flex-1 lg:w-[70%] bg-white">
          <ChatInterface />
        </div>

        {/* Progress Panel - 30% width */}
        <div className="hidden lg:block lg:w-[30%] border-l border-gray-200">
          <ProgressPanel />
        </div>
      </div>

      {/* Achievement Notifications */}
      <AchievementToast />
    </main>
  );
}
