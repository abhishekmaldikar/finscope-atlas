import OpenAI from "openai";

export async function POST(req) {
  let requestData;

  try {
    requestData = await req.json();
    const { data } = requestData;

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `
Analyze this financial trend data and give 2-3 short insights:

${JSON.stringify(data)}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: prompt }
      ],
    });

    return Response.json({
      insight: response.choices[0].message.content,
    });

  } catch (error) {
    console.error("AI ERROR:", error.message);

    const data = requestData?.data || [];

    if (!data.length) {
      return Response.json({
        insight: "No data available for analysis",
      });
    }

    const trend =
      data[data.length - 1]?.value > data[0]?.value
        ? "upward 📈"
        : "downward 📉";

    return Response.json({
      insight: `The trend is ${trend}. Values moved from ${data[0]?.value} to ${data[data.length - 1]?.value}.`,
    });
  }
}