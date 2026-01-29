import { Level, Badge, UserStats, Achievement } from '@/types';

export const LEVELS: Level[] = [
  { level: 1, title: "Newcomer", messagesRequired: 0, emoji: "🔰" },
  { level: 2, title: "Starter", messagesRequired: 5, emoji: "💪" },
  { level: 3, title: "Athlete", messagesRequired: 15, emoji: "⭐" },
  { level: 4, title: "Champion", messagesRequired: 30, emoji: "🏆" },
  { level: 5, title: "Legend", messagesRequired: 50, emoji: "👑" },
  { level: 6, title: "Iron Will", messagesRequired: 75, emoji: "💎" },
  { level: 7, title: "Unstoppable", messagesRequired: 100, emoji: "🔥" },
];

export const BADGE_DEFINITIONS = [
  { id: "first-chat", name: "First Step", emoji: "🎯", description: "Sent your first message" },
  { id: "consistent", name: "Consistent", emoji: "📅", description: "3-day streak" },
  { id: "workout-fan", name: "Workout Fan", emoji: "🏋️", description: "5 workout conversations" },
  { id: "nutrition-pro", name: "Nutrition Pro", emoji: "🥗", description: "5 nutrition conversations" },
  { id: "week-warrior", name: "Week Warrior", emoji: "⚡", description: "7-day streak" },
  { id: "dedicated", name: "Dedicated", emoji: "💎", description: "50 total messages" },
  { id: "legend", name: "Living Legend", emoji: "👑", description: "Reached level 7" },
];

export function getCurrentLevel(messageCount: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (messageCount >= LEVELS[i].messagesRequired) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getNextLevel(currentLevel: number): Level | null {
  return LEVELS.find(l => l.level === currentLevel + 1) || null;
}

export function getLevelProgress(messageCount: number): {
  current: Level;
  next: Level | null;
  progress: number;
  progressPercentage: number;
} {
  const current = getCurrentLevel(messageCount);
  const next = getNextLevel(current.level);

  if (!next) {
    return {
      current,
      next: null,
      progress: messageCount,
      progressPercentage: 100,
    };
  }

  const progressInLevel = messageCount - current.messagesRequired;
  const levelRange = next.messagesRequired - current.messagesRequired;
  const progressPercentage = Math.min(100, (progressInLevel / levelRange) * 100);

  return {
    current,
    next,
    progress: messageCount,
    progressPercentage,
  };
}

export function checkNewBadges(stats: UserStats): Badge[] {
  const newBadges: Badge[] = [];

  BADGE_DEFINITIONS.forEach(badge => {
    if (stats.earnedBadges.includes(badge.id)) return;

    let shouldEarn = false;

    switch (badge.id) {
      case "first-chat":
        shouldEarn = stats.messageCount >= 1;
        break;
      case "consistent":
        shouldEarn = stats.streak >= 3;
        break;
      case "workout-fan":
        shouldEarn = stats.workoutCount >= 5;
        break;
      case "nutrition-pro":
        shouldEarn = stats.nutritionCount >= 5;
        break;
      case "week-warrior":
        shouldEarn = stats.streak >= 7;
        break;
      case "dedicated":
        shouldEarn = stats.messageCount >= 50;
        break;
      case "legend":
        shouldEarn = stats.level >= 7;
        break;
    }

    if (shouldEarn) {
      newBadges.push({ ...badge, earned: true });
    }
  });

  return newBadges;
}

export function getBadges(earnedBadgeIds: string[]): Badge[] {
  return BADGE_DEFINITIONS.map(badge => ({
    ...badge,
    earned: earnedBadgeIds.includes(badge.id),
  }));
}

export function checkLevelUp(oldMessageCount: number, newMessageCount: number): Achievement | null {
  const oldLevel = getCurrentLevel(oldMessageCount);
  const newLevel = getCurrentLevel(newMessageCount);

  if (newLevel.level > oldLevel.level) {
    return {
      type: 'level-up',
      title: `Level Up! You're now a ${newLevel.title}!`,
      description: `You've reached level ${newLevel.level}`,
      emoji: newLevel.emoji,
    };
  }

  return null;
}

export function calculateStreak(lastActivity: string): number {
  if (!lastActivity) return 0;

  const now = new Date();
  const last = new Date(lastActivity);
  const hoursDiff = (now.getTime() - last.getTime()) / (1000 * 60 * 60);

  // If more than 48 hours, reset streak
  if (hoursDiff > 48) return 0;

  // If less than 24 hours, maintain streak
  // If between 24-48 hours, it's a new day, increment would happen elsewhere
  return hoursDiff < 24 ? 1 : 1;
}

export function detectMessageType(message: string): 'workout' | 'nutrition' | 'general' {
  const workoutKeywords = ['workout', 'exercise', 'training', 'gym', 'lift', 'cardio', 'strength', 'muscle', 'fitness plan'];
  const nutritionKeywords = ['nutrition', 'diet', 'meal', 'food', 'calorie', 'protein', 'carb', 'fat', 'eat'];

  const lowerMessage = message.toLowerCase();

  const hasWorkout = workoutKeywords.some(keyword => lowerMessage.includes(keyword));
  const hasNutrition = nutritionKeywords.some(keyword => lowerMessage.includes(keyword));

  if (hasWorkout && !hasNutrition) return 'workout';
  if (hasNutrition && !hasWorkout) return 'nutrition';
  if (hasWorkout && hasNutrition) return 'workout'; // Default to workout if both

  return 'general';
}
