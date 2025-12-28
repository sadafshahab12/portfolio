import { buildPrompt } from "./buildPrompt";
import { geminiClient } from "./geminiClient";
import { loadMyData } from "./loadMyData";

export async function chatAgent(userMessage: string, msgIndex: number = 0) {
  const myData = loadMyData();

  // Build the prompt with greeting logic
  const prompt = buildPrompt(myData, userMessage, msgIndex);

  const response = await geminiClient.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.5,
    max_tokens: 1000,
  });

  // Get raw content
  const rawContent = response.choices[0].message.content;

  // Format the reply consistently
  const formattedContent = formatReply(rawContent || "");

  return formattedContent;
}

// Function to format response text
function formatReply(text: string) {
  // Normalize line breaks
  let formatted = text.replace(/\r\n/g, "\n").trim();

  // Ensure bullets start with "• "
  formatted = formatted.replace(/^[-*]\s+/gm, "• ");

  // Ensure single blank line between sections
  formatted = formatted.replace(/\n{2,}/g, "\n\n");

  // Indent description lines (lines not starting with bullet or heading)
  formatted = formatted
    .split("\n")
    .map((line) => {
      if (!line.startsWith("• ") && line.trim() !== "" && !line.match(/^===/)) {
        return "  " + line.trim();
      }
      return line;
    })
    .join("\n");

  return formatted;
}
