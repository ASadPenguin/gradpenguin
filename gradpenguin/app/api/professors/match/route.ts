import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { researchInterests, targetUniversities, degreeType } =
      await req.json();

    const interests = Array.isArray(researchInterests)
      ? researchInterests.join(", ")
      : String(researchInterests);

    const unis = Array.isArray(targetUniversities) && targetUniversities.length > 0
      ? `Focus on: ${targetUniversities.join(", ")}`
      : "Search across top US research universities";

    console.log("Finding professors for:", interests);
    const searchMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 3000,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
        },
      ],
      system: "Find professors whose research matches these interests. Do 1-3 web searches max. Summarize as plain text.",
      messages: [
        {
          role: "user",
          content: `Find 6-8 professors in the US whose research aligns with: ${interests}. ${unis}. For each professor find: full name, title, university, department, research summary, 2-3 recent publications, and their faculty page URL.`,
        },
      ],
    });

    const searchText = searchMessage.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    console.log("Search done. Converting to JSON...");
    const jsonMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 6000,
      messages: [
        {
          role: "user",
          content: `Convert this professor research into JSON.
The student's interests are: ${interests}
Return ONLY valid JSON starting with { — no other text.

Research:
${searchText}

Format:
{
  "professors": [
    {
      "name": "Dr. Full Name",
      "title": "Associate Professor",
      "university": "University Name",
      "department": "Department",
      "research_summary": "1-2 sentence summary",
      "research_keywords": ["keyword1", "keyword2"],
      "matched_keywords": ["keywords overlapping with student interests"],
      "match_score": 85,
      "recent_publications": [
        {"title": "Paper Title", "year": 2025}
      ],
      "faculty_url": "https://...",
      "why_match": "Why this professor matches the student"
    }
  ],
  "search_note": "What sources were checked"
}

Score 90-100 for strong overlap, 75-89 for good, 60-74 for partial.
Sort by match_score descending. Only include 60+.`,
        },
      ],
    });

    const jsonText = jsonMessage.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("No JSON found:", jsonText.slice(0, 200));
      return NextResponse.json(
        { error: "Could not find professors" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(jsonMatch[0]);
    console.log("Done!", Array.isArray(parsed.professors) ? parsed.professors.length : 0, "professors");
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Professor match error:", error);
    return NextResponse.json(
      { error: "Failed to find professors" },
      { status: 500 }
    );
  }
}
