import { ChatResponse, UserStats } from '@/types';

const API_ENDPOINT = '/api/chat';

export async function sendMessage(
  message: string,
  userStats: UserStats
): Promise<ChatResponse> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        userContext: {
          messageCount: userStats.messageCount,
          level: userStats.level,
          workoutCount: userStats.workoutCount,
          nutritionCount: userStats.nutritionCount,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ChatResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending message:', error);
    return {
      success: false,
      response: '',
      error: error instanceof Error ? error.message : 'Failed to send message',
    };
  }
}
