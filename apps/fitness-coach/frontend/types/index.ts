export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface UserStats {
  messageCount: number;
  level: number;
  currentLevelProgress: number;
  nextLevelAt: number;
  streak: number;
  workoutCount: number;
  nutritionCount: number;
  lastActivity: string;
  earnedBadges: string[];
}

export interface Level {
  level: number;
  title: string;
  messagesRequired: number;
  emoji: string;
}

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  earned: boolean;
}

export interface Achievement {
  type: 'level-up' | 'badge' | 'streak';
  title: string;
  description: string;
  emoji: string;
}

export interface ChatResponse {
  success: boolean;
  response: string;
  timestamp?: string;
  error?: string;
}
