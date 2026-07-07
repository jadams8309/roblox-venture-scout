import { NextRequest, NextResponse } from "next/server";
import { getOpenAIClient, DEFAULT_MODEL } from "@/lib/openai";
import {
  ANALYSIS_SYSTEM_PROMPT,
  buildAnalysisPrompt,
} from "@/prompts/analysis";
import { AuditReport } from "@/types/audit";
import { generateId } from "@/lib/utils";

export const maxDuration = 120;

export async function POST(req: NextRequest) {
  try {
    const { gameIdea } = await req.json();

    if (!gameIdea || typeof gameIdea !== "string" || gameIdea.trim().length < 10) {
      return NextResponse.json(
        { error: "Please provide a game idea with at least 10 characters." },
        { status: 400 }
      );
    }

    const openai = getOpenAIClient();

    const response = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [
        {
          role: "system",
          content: ANALYSIS_SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: buildAnalysisPrompt(gameIdea.trim()),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 16000,
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error("No response from AI model");
    }

    let parsedReport: Omit<AuditReport, "id" | "gameIdea" | "createdAt" | "tags" | "pinned" | "favorited" | "archived">;
    try {
      parsedReport = JSON.parse(content);
    } catch {
      throw new Error("Failed to parse AI response as JSON");
    }

    const fullReport: AuditReport = {
      id: generateId(),
      gameIdea: gameIdea.trim(),
      createdAt: new Date().toISOString(),
      tags: [],
      pinned: false,
      favorited: false,
      archived: false,
      ...parsedReport,
    };

    return NextResponse.json({ report: fullReport });
  } catch (error: unknown) {
    console.error("Analysis error:", error);

    if (error instanceof Error) {
      if (error.message.includes("OPENAI_API_KEY")) {
        return NextResponse.json(
          {
            error:
              "OpenAI API key is not configured. Please add OPENAI_API_KEY to your .env.local file.",
          },
          { status: 500 }
        );
      }
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
