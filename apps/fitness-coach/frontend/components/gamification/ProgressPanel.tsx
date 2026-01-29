'use client';

import React from 'react';
import { useChatStore } from '@/stores/chatStore';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import { getLevelProgress, getBadges } from '@/lib/gamification';
import { Flame, MessageCircle, Dumbbell, Apple, Award } from 'lucide-react';

export default function ProgressPanel() {
  const { stats } = useChatStore();
  const levelInfo = getLevelProgress(stats.messageCount);
  const badges = getBadges(stats.earnedBadges);

  return (
    <div className="w-full h-full overflow-y-auto p-6 bg-gray-50 scrollbar-hide">
      <div className="space-y-6">
        {/* Level Card */}
        <Card>
          <div className="text-center mb-4">
            <div className="text-5xl mb-2">{levelInfo.current.emoji}</div>
            <h3 className="text-xl font-bold text-gray-900">
              Level {levelInfo.current.level}
            </h3>
            <p className="text-lg text-gray-600">{levelInfo.current.title}</p>
          </div>

          {levelInfo.next && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress to {levelInfo.next.title}</span>
                <span className="font-medium">
                  {stats.messageCount}/{levelInfo.next.messagesRequired}
                </span>
              </div>
              <ProgressBar progress={levelInfo.progressPercentage} />
              <p className="text-xs text-gray-500 text-center">
                {levelInfo.next.messagesRequired - stats.messageCount} messages to go!
              </p>
            </div>
          )}

          {!levelInfo.next && (
            <div className="text-center py-4">
              <p className="text-sm text-secondary font-medium">🎉 Max Level Reached!</p>
            </div>
          )}
        </Card>

        {/* Stats Card */}
        <Card>
          <h4 className="text-lg font-bold text-gray-900 mb-4">Your Stats</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="text-gray-700">Streak</span>
              </div>
              <span className="font-bold text-gray-900">{stats.streak} days</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                <span className="text-gray-700">Total Chats</span>
              </div>
              <span className="font-bold text-gray-900">{stats.messageCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">Workouts</span>
              </div>
              <span className="font-bold text-gray-900">{stats.workoutCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Apple className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Meals</span>
              </div>
              <span className="font-bold text-gray-900">{stats.nutritionCount}</span>
            </div>
          </div>
        </Card>

        {/* Badges Card */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-accent" />
            <h4 className="text-lg font-bold text-gray-900">Badges</h4>
            <span className="ml-auto text-sm text-gray-600">
              {badges.filter(b => b.earned).length}/{badges.length}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`
                  flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all
                  ${
                    badge.earned
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 bg-gray-50 opacity-50'
                  }
                `}
                title={badge.description}
              >
                <span className="text-3xl mb-1">{badge.emoji}</span>
                <span className="text-xs text-center font-medium text-gray-700">
                  {badge.name}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
