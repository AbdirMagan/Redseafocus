import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in the Secrets panel." },
        { status: 500 }
      );
    }

    const { action, prompt, title, content } = await req.json();

    let fullPrompt = "";
    if (action === "outline") {
      fullPrompt = `You are a professional editor-in-chief of 'Red Sea Focus', a news and research journal covering marine biology, logistics, ecology, tourism, and regional stories surrounding the Red Sea.
Create a incredibly structured, comprehensive, and engaging outline for a blog post titled "${prompt}".
Divide it into:
1. Recommended Title & Subtitle.
2. Introduction (Brief hook guidance).
3. 3-4 Major core sections with bullet details of points to cover.
4. Key ecological/regional context specifically related to the Red Sea.
5. Critical Takeaways checklist.

Produce elegant Markdown.`;
    } else if (action === "proofread") {
      fullPrompt = `You are an elite copyeditor for 'Red Sea Focus'. Carefully review, polish, and optimize the following blog draft.
Correct any grammatical errors, enhance paragraph flow, and transition the language to have more sophisticated, informative, and neutral-yet-engaging phrasing. Make sure not to change the core scientific or historical facts. Mark your major enhancements visually in Markdown.

Title of Article: "${title}"
Draft Content:
"""
${content}
"""`;
    } else if (action === "tag_generator") {
      fullPrompt = `You are an SEO analyst for 'Red Sea Focus'. Analyze this article and provide exactly 4 to 6 highly relevant single-word or short-dashed tags that fit its subject matter.
Return ONLY a valid JSON array of strings. Do not include markdown code block syntax or anything else outside the JSON.
Example format:
["Marine-Life", "Coral-Reofs", "Conservation"]

Title: "${title}"
Content:
"""
${content}
"""`;
    } else if (action === "ai_draft") {
      fullPrompt = `You are an investigative journalist and expert researcher for 'Red Sea Focus'. Write a stunning, fully-fleshed out, publication-ready article on the following topic or prompt: "${prompt}".
The article should be around 500-800 words and employ beautiful markdown styling including bold titles, section headers, bullet lists, and deep analytical text. Use real geographical terms, Red Sea history, and marine ecology contexts. Choose a highly professional tone.`;
    } else {
      fullPrompt = prompt;
    }

    if (action === "tag_generator") {
      // Return JSON array
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: fullPrompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      return NextResponse.json({ result: response.text });
    } else {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: fullPrompt,
      });
      return NextResponse.json({ result: response.text });
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to contact Gemini AI. Please try again." },
      { status: 500 }
    );
  }
}
