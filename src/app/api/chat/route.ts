import { groq } from "@ai-sdk/groq";
import { streamText, convertToModelMessages } from "ai";

export async function POST(req: Request) {
  const { messages } = await req.json();
  console.log(
    "GROQ API KEY:",
    process.env.GROQ_API_KEY ? "FOUND" : "NOT FOUND",
  );
  const result = streamText({
    model: groq("openai/gpt-oss-120b"),
    system:
      "تو یک دستیار هوشمند فارسی زبان هستی. پاسخ‌هایت کوتاه و مفید باشند.",

    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
