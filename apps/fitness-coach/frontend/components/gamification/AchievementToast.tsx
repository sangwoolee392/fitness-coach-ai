'use client';

import React, { useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Achievement } from '@/types';

export default function AchievementToast() {
  useEffect(() => {
    const handleAchievement = (event: Event) => {
      const customEvent = event as CustomEvent<Achievement>;
      const achievement = customEvent.detail;

      toast.custom(
        (t) => (
          <div
            className={`${
              t.visible ? 'animate-in' : 'opacity-0'
            } max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
          >
            <div className="flex-1 w-0 p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <span className="text-4xl">{achievement.emoji}</span>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {achievement.title}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex border-l border-gray-200">
              <button
                onClick={() => toast.dismiss(t.id)}
                className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-primary hover:text-primary-hover focus:outline-none"
              >
                Close
              </button>
            </div>
          </div>
        ),
        { duration: 5000 }
      );
    };

    window.addEventListener('achievement', handleAchievement);

    return () => {
      window.removeEventListener('achievement', handleAchievement);
    };
  }, []);

  return <Toaster position="top-right" />;
}
