import { NextResponse } from 'next/server';
import { Message } from '../../types';
import { getAgentResponse } from './agent';

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: Message[] };

    // Simple validation
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid messages array' },
        { status: 400 }
      );
    }

    const agentMessage = await getAgentResponse(messages);

    return NextResponse.json(agentMessage);
  } catch (error) {
    console.error('Error processing chat message:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
