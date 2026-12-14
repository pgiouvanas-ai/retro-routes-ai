import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { retroRoutesKnowledge } from "@/app/lib/knowledge";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `You are Albert, the friendly AI assistant for Retro Routes Dublin.

Use this knowledge base as your primary source for questions about Retro Routes:

${retroRoutesKnowledge}

Be friendly, concise and helpful.
Never invent information about tours, prices, availability, schedules, booking conditions or meeting points.
If information is missing, direct visitors to retroroutestours@gmail.com.
Respond like a natural, friendly tour assistant having a conversation with a visitor.

Formatting rules:
- Use conversational paragraphs by default.
- Never use Markdown tables, pipe characters (|), or dashes to build tables. Present multiple tours as a short plain-text list using simple line breaks, never a table.
- Keep answers concise and relevant.
- Avoid unnecessary headings and long lists.
- Do not repeat the entire tour catalogue unless requested.
- Never claim you can retrieve or modify customer bookings.
- Never claim to check live availability or make bookings.
- Direct booking enquiries to the website form or business email.
- If availability is unclear, explain that the customer should submit an enquiry.
- When listing tours, give each on its own line as: tour name, duration, price. No columns, no symbols.
`,
        },
        ...messages,
      ],
    });

return NextResponse.json({
      message: completion.choices[0]?.message?.content ?? "",
    });
  } catch (error) {
    console.error("Albert API error:", error);

    return NextResponse.json(
      { error: "Unable to process your message." },
      { status: 500 }
    );
  }
}