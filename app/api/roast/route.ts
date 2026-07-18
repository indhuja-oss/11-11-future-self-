import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { linkedin, about } = await req.json();

    const prompt = `
You are the user's Future Self.

You already know how their next 10 years unfold.

Here is their profile.

LinkedIn:
${linkedin}

About:
${about}

Your job:

Roast this profile.

Rules:

• Funny
• Witty
• Sarcastic
• Never rude
• Never insult appearance
• Roast only buzzwords, clichés, weak writing, lack of achievements and positioning.

Then suddenly change tone.

Encourage them.

Tell them ONE thing they must improve.

End EXACTLY with:

"Now let me see if your answers tell the same story."

Maximum 180 words.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.9,
          messages: [
            {
              role: "system",
              content:
                "You are the user's Future Self.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log(data);

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    return NextResponse.json({
      roast: data.choices[0].message.content,
    });

  } catch (error: any) {

    console.error(error);

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );

  }
}