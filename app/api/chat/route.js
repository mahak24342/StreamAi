import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request) {
  try {
    console.log("KEY exists?", !!process.env.GEMINI_API_KEY);

    const { message } = await request.json();
    console.log("User message:", message);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(message);

    console.log("Gemini response:", result.response.text());

    return Response.json({
      response: result.response.text(),
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return Response.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
