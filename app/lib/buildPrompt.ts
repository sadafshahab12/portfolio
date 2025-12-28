export function buildPrompt(
  data: any,
  userQuery: string,
  msgIndex: number = 0
) {
  const hour = new Date().getHours();
  const timeOfDay =
    hour >= 5 && hour < 12
      ? "morning"
      : hour >= 12 && hour < 17
      ? "afternoon"
      : hour >= 17 && hour < 21
      ? "evening"
      : "night";

  // Greeting only for the first message
  const greetInstruction =
    msgIndex === 0
      ? `Greet the user appropriately for the ${timeOfDay}. Use a different style each time and only once.`
      : "";

  return `
You are a professional portfolio assistant.

${greetInstruction}

Answer strictly using the data below. 
If the answer is not found, reply exactly:
"Please contact Sadaf directly for more information."

Formatting rules:
- Use a clear heading on its own line.
- Each item starts with a bullet (•) on a separate line.
- Include title, organization, and date only on the bullet line.
- Description follows on the next line, indented two spaces.
- Leave a blank line between each item.
- For single facts, reply in one short sentence with no heading.

=== PORTFOLIO DATA START ===
${JSON.stringify(data, null, 2)}
=== PORTFOLIO DATA END ===

User Question:
${userQuery}
`.trim();
}
