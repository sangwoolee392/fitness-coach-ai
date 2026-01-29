import { create } from 'zustand';
import { Message, UserStats, Achievement } from '@/types';
import { loadData, saveData, StoredData } from '@/lib/storage';
import { sendMessage } from '@/lib/api';
import {
  getCurrentLevel,
  getNextLevel,
  checkNewBadges,
  checkLevelUp,
  detectMessageType,
  calculateStreak,
} from '@/lib/gamification';

interface ChatState {
  messages: Message[];
  stats: UserStats;
  isLoading: boolean;
  error: string | null;
  initialized: boolean;

  // Actions
  initialize: () => void;
  sendUserMessage: (content: string) => Promise<void>;
  clearChat: () => void;
  updateStreak: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  stats: {
    messageCount: 0,
    level: 1,
    currentLevelProgress: 0,
    nextLevelAt: 5,
    streak: 0,
    workoutCount: 0,
    nutritionCount: 0,
    lastActivity: new Date().toISOString(),
    earnedBadges: [],
  },
  isLoading: false,
  error: null,
  initialized: false,

  initialize: () => {
    const data = loadData();
    const currentLevel = getCurrentLevel(data.stats.messageCount);
    const nextLevel = getNextLevel(currentLevel.level);

    set({
      messages: data.messages,
      stats: {
        ...data.stats,
        level: currentLevel.level,
        currentLevelProgress: data.stats.messageCount,
        nextLevelAt: nextLevel?.messagesRequired || data.stats.messageCount,
      },
      initialized: true,
    });
  },

  sendUserMessage: async (content: string) => {
    const state = get();
    if (state.isLoading) return;

    // Create user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    // Update UI immediately with user message
    set({
      messages: [...state.messages, userMessage],
      isLoading: true,
      error: null,
    });

    try {
      // Send to n8n webhook
      const response = await sendMessage(content, state.stats);

      if (!response.success) {
        throw new Error(response.error || 'Failed to get response');
      }

      // Create assistant message
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.response,
        timestamp: response.timestamp || new Date().toISOString(),
      };

      // Detect message type for tracking
      const messageType = detectMessageType(content);

      // Update stats
      const oldMessageCount = state.stats.messageCount;
      const newMessageCount = oldMessageCount + 1;

      // Check for achievements
      const levelUpAchievement = checkLevelUp(oldMessageCount, newMessageCount);

      const updatedStats: UserStats = {
        ...state.stats,
        messageCount: newMessageCount,
        workoutCount: state.stats.workoutCount + (messageType === 'workout' ? 1 : 0),
        nutritionCount: state.stats.nutritionCount + (messageType === 'nutrition' ? 1 : 0),
        lastActivity: new Date().toISOString(),
      };

      // Check for new badges
      const newBadges = checkNewBadges(updatedStats);
      if (newBadges.length > 0) {
        updatedStats.earnedBadges = [
          ...updatedStats.earnedBadges,
          ...newBadges.map(b => b.id),
        ];
      }

      // Update level info
      const currentLevel = getCurrentLevel(updatedStats.messageCount);
      const nextLevel = getNextLevel(currentLevel.level);
      updatedStats.level = currentLevel.level;
      updatedStats.currentLevelProgress = updatedStats.messageCount;
      updatedStats.nextLevelAt = nextLevel?.messagesRequired || updatedStats.messageCount;

      const newMessages = [...state.messages, userMessage, assistantMessage];

      // Save to localStorage
      const dataToSave: StoredData = {
        version: '1.0',
        stats: updatedStats,
        messages: newMessages,
      };
      saveData(dataToSave);

      // Update state
      set({
        messages: newMessages,
        stats: updatedStats,
        isLoading: false,
      });

      // Show achievement notifications (handled by UI components)
      if (levelUpAchievement) {
        // This will be picked up by the Achievement Toast component
        window.dispatchEvent(new CustomEvent('achievement', { detail: levelUpAchievement }));
      }

      if (newBadges.length > 0) {
        newBadges.forEach(badge => {
          window.dispatchEvent(
            new CustomEvent('achievement', {
              detail: {
                type: 'badge',
                title: `Badge Earned: ${badge.name}`,
                description: badge.description,
                emoji: badge.emoji,
              } as Achievement,
            })
          );
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      set({
        error: error instanceof Error ? error.message : 'Failed to send message',
        isLoading: false,
      });
    }
  },

  clearChat: () => {
    const data = loadData();
    const clearedData: StoredData = {
      ...data,
      messages: [],
    };
    saveData(clearedData);
    set({ messages: [] });
  },

  updateStreak: () => {
    const state = get();
    const now = new Date();
    const lastActivity = new Date(state.stats.lastActivity);
    const hoursDiff = (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60);

    // If last activity was more than 48 hours ago, reset streak
    if (hoursDiff > 48) {
      const updatedStats = { ...state.stats, streak: 0 };
      set({ stats: updatedStats });
      saveData({ version: '1.0', stats: updatedStats, messages: state.messages });
    }
    // If last activity was between 24-48 hours, it's a new day - this would increment streak
    // (handled when they actually send a message)
  },
}));
