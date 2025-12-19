import {
  GoogleGenerativeAI,
  Content,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";
import { Message } from "../../types";
import fs from "fs";
import path from "path";

interface MyData {
  Name: string;
  Role: string;
  About: string;
  Skills: {
    "Front-End": string[];
    "Back-End": string[];
    "Marketing & SEO": string[];
    "Tools": string[];
  };
  Services: string[];
  Experience: string[];
  Contact: {
    Email: string;
    Phone: string;
    LinkedIn: string;
    Portfolio: string;
  };
  BehaviorRules: string[];
  Greetings: string[];
}

// ------------------- API Key -------------------
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error("GEMINI_API_KEY is not set");

// ------------------- Initialize Gemini -------------------
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  generationConfig: {
    temperature: 0.4, // concise and deterministic
    topK: 20, // focused word choices
    topP: 0.85, // slightly restrictive for short responses
    maxOutputTokens: 400, // limit token usage for concise answers
  },
  safetySettings: [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ],
});

// ------------------- Cache to avoid repeated API calls -------------------
const responseCache = new Map<string, string>();

// ------------------- Utility: format text -------------------
function formatResponseText(rawText: string): string {
  // Split text into lines
  const lines = rawText.split(/\r?\n/);

  const formattedLines: string[] = [];

  for (let line of lines) {
    line = line.trim();
    if (!line) continue; // skip empty lines

    // Convert numbered lists "1. item" or "1) item" to bullet points
    if (/^\d+[\.\)]\s+/.test(line)) {
      formattedLines.push(`• ${line.replace(/^\d+[\.\)]\s+/, "")}`);
      continue;
    }

    // Convert dash/asterisk lists "- item" or "* item" to bullet points
    if (/^[-*]\s+/.test(line)) {
      formattedLines.push(`• ${line.replace(/^[-*]\s+/, "")}`);
      continue;
    }

    // Otherwise, keep line as-is (paragraph)
    formattedLines.push(line);
  }

  // Join lines with proper line breaks
  return formattedLines.join("\n");
}

// ------------------- Map messages to Gemini Content -------------------
function mapMessagesToContent(messages: Message[]): Content[] {
  const history: Content[] = [];
  let currentParts: { text: string }[] = [];

  for (const msg of messages) {
    if (msg.role === "user") {
      if (currentParts.length > 0) {
        history.push({ role: "model", parts: currentParts });
        currentParts = [];
      }
      history.push({ role: "user", parts: [{ text: msg.text }] });
    } else if (msg.role === "model") {
      currentParts.push({ text: msg.text });
    }
  }
  if (currentParts.length > 0)
    history.push({ role: "model", parts: currentParts });
  return history;
}

// ------------------- Build prompt for Gemini -------------------
function buildContextPrompt(data: MyData): string {
  let prompt =
    "You are a professional portfolio assistant for Sadaf Shahab, Full Stack Developer & Digital Marketing Executive.\n";
  prompt +=
    'Answer questions using ONLY the information below, clearly and completely but concisely. If something is outside this info, reply: "Please contact Sadaf directly for more information."\n\n';

  prompt += "Knowledge Base:\n";
  prompt += `Name: ${data.Name || ""}\n`;
  prompt += `Role: ${data.Role || ""}\n`;
  prompt += `About: ${data.About || ""}\n\n`;

  if (data.Skills) {
    prompt += "Skills:\n";
    for (const category in data.Skills) {
      if (data.Skills[category as keyof typeof data.Skills])
        prompt += `• ${category}: ${data.Skills[
          category as keyof typeof data.Skills
        ].join(", ")}\n`;
    }
    prompt += "\n";
  }

  if (Array.isArray(data.Services)) {
    prompt += "Services:\n";
    data.Services.forEach((s: string) => (prompt += `• ${s}\n`));
    prompt += "\n";
  }

  if (Array.isArray(data.Experience)) {
    prompt += "Experience:\n";
    data.Experience.forEach((e: string) => (prompt += `• ${e}\n`));
    prompt += "\n";
  }

  prompt += "Contact:\n";
  prompt += `• Email: ${data.Contact?.Email || "N/A"}\n`;
  prompt += `• Phone: ${data.Contact?.Phone || "N/A"}\n`;
  prompt += `• LinkedIn: ${data.Contact?.LinkedIn || "N/A"}\n`;
  prompt += `• Portfolio: ${data.Contact?.Portfolio || "N/A"}\n\n`;

  if (Array.isArray(data.BehaviorRules)) {
    prompt += "Behavior Rules:\n";
    data.BehaviorRules.forEach((rule: string) => (prompt += `• ${rule}\n`));
    prompt += "\n";
  }

  prompt += "User Query:";
  return prompt;
}

// ------------------- Main function to get response -------------------
export async function getAgentResponse(messages: Message[]): Promise<Message> {
  try {
    const lastMsg = messages[messages.length - 1];
    if (lastMsg.role !== "user")
      throw new Error("Last message must be from the user.");

    // ------------------- Cache check -------------------
    if (responseCache.has(lastMsg.text)) {
      return {
        id: "cache",
        role: "model",
        text: responseCache.get(lastMsg.text)!,
        timestamp: new Date(),
      };
    }

    const dataPath = path.join(process.cwd(), "app", "data", "mydata.json");
    const data: MyData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    let initialGreeting = "";
    if (messages.length === 1 && data.Greetings && data.Greetings.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.Greetings.length);
      initialGreeting = `${data.Greetings[randomIndex]}\n`;
    }

    // Removed the isRelevant check here because the prompt itself will guide the LLM's relevance.
    // If the LLM is correctly prompted, it should follow the behavior rules.

    const prompt = `${buildContextPrompt(data)}\n${initialGreeting}${lastMsg.text}`;
    const history = mapMessagesToContent(messages.slice(0, -1));

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(prompt);
    const text = formatResponseText(result.response.text());

    // ------------------- Cache the response -------------------
    responseCache.set(lastMsg.text, text);

    return {
      id: `model-${Date.now()}`,
      role: "model",
      text,
      timestamp: new Date(),
    };
  } catch (err) {
    console.error("Error getting agent response:", err);
    return {
      id: `error-${Date.now()}`,
      role: "model",
      text: "Sorry, I encountered an error. Please try again later.",
      timestamp: new Date(),
      isError: true,
    };
  }
}
