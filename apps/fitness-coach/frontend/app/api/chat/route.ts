import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, userContext } = body;

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      console.error('N8N_WEBHOOK_URL not configured');
      return NextResponse.json(
        {
          success: false,
          error: 'Webhook not configured. Please set up your n8n workflow.',
        },
        { status: 500 }
      );
    }

    // Call n8n webhook
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        userContext,
      }),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned ${response.status}`);
    }

    const data = await response.json();

    // n8n이 배열로 응답할 수 있음
    const responseText = Array.isArray(data) 
      ? data[0]?.response 
      : data.response;

    // Return the response from n8n
    return NextResponse.json({
      success: true,
      response: responseText || data.message || 'Response received',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in chat API:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error',
        response: '',
      },
      { status: 500 }
    );
  }
}