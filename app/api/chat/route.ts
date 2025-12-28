import { chatAgent } from "@/app/lib/chatAgent";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
  const { message } = await req.json();

  if (!message) {
    return NextResponse.json(
      { error: "Message is required" },
      { status: 400 }
    );
  }

  const answer = await chatAgent(message);

  return NextResponse.json({ answer });
}
