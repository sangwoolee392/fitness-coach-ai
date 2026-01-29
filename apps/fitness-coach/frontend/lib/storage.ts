import { Message, UserStats } from '@/types';

const STORAGE_KEY = 'fitcoach-user-data';
const MAX_MESSAGES = 100; // Keep last 100 messages to avoid quota issues

export interface StoredData {
  version: string;
  stats: UserStats;
  messages: Message[];
}

const defaultStats: UserStats = {
  messageCount: 0,
  level: 1,
  currentLevelProgress: 0,
  nextLevelAt: 5,
  streak: 0,
  workoutCount: 0,
  nutritionCount: 0,
  lastActivity: new Date().toISOString(),
  earnedBadges: [],
};

export function loadData(): StoredData {
  if (typeof window === 'undefined') {
    return {
      version: '1.0',
      stats: defaultStats,
      messages: [],
    };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const newData: StoredData = {
        version: '1.0',
        stats: defaultStats,
        messages: [],
      };
      saveData(newData);
      return newData;
    }

    const data: StoredData = JSON.parse(stored);
    return data;
  } catch (error) {
    console.error('Error loading data:', error);
    return {
      version: '1.0',
      stats: defaultStats,
      messages: [],
    };
  }
}

export function saveData(data: StoredData): void {
  if (typeof window === 'undefined') return;

  try {
    // Prune old messages if exceeding limit
    if (data.messages.length > MAX_MESSAGES) {
      data.messages = data.messages.slice(-MAX_MESSAGES);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);

    // If quota exceeded, try to save with fewer messages
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      try {
        data.messages = data.messages.slice(-50); // Keep only last 50
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.error('Failed to save even after pruning:', e);
      }
    }
  }
}

export function clearData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function exportData(): string {
  const data = loadData();
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString: string): boolean {
  try {
    const data: StoredData = JSON.parse(jsonString);

    // Validate data structure
    if (!data.version || !data.stats || !data.messages) {
      throw new Error('Invalid data format');
    }

    saveData(data);
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}
