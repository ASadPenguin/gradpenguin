import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { fields, field, degreeType, count = 3 } = await req.json();

    let areasList: string;
    if (Array.isArray(fields) && fields.length > 0) {
      areasList = fields.map((f: unknown) => String(f).trim()).filter(Boolean).join(", ");
    } else if (typeof field === "string" && field.trim()) {
      areasList = field.trim();
    } else {
      return NextResponse.json(
        { error: "At least one field is required." },
        { status: 400 }
      );
    }

    // STEP 1: Search the web for programs (plain text)
    console.log("Searching for", areasList, degreeType, "programs...");
    const searchMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
        },
      ],
      system: "Search for graduate programs. Do 1-3 web searches max. Summarize what you find as plain text.",
      messages: [
        {
          role: "user",
          content: `Find the top ${count} ${degreeType} programs in the US for ${areasList}. For each program find: university name, program name, application deadline, GRE policy, funding/stipend info, 2-3 faculty members with their research areas, and the admissions page URL. Summarize as plain text.`,
        },
      ],
    });

    const searchText = searchMessage.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    console.log("Search done.", searchText.length, "chars.");

    // STEP 2: Convert research to JSON (no web search)
    console.log("Converting to JSON...");
    const jsonMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 8000,
      messages: [
        {
          role: "user",
          content: `Convert this graduate program research into JSON.
Return ONLY valid JSON starting with { — no other text, no markdown.

Research:
${searchText}

Format:
{
  "programs": [
    {
      "rank": 1,
      "university_name": "Name",
      "program_name": "Full Program Name",
      "ranking_source": "Source",
      "program_url": "https://...",
      "deadline": "December 15, 2026",
      "gre_required": false,
      "gre_note": "Note",
      "funding_info": "Funding details",
      "application_fee": 75,
      "fee_waiver_available": true,
      "faculty_highlights": [
        {"name": "Dr. Name", "research_area": "Area", "notable_work": "Brief"}
      ],
      "field_strengths": "Why strong in this area",
      "why_consider": "What makes it special",
      "first_gen_tip": "Tip for first-gen students"
    }
  ],
  "search_date": "${new Date().toISOString().slice(0, 10)}",
  "disclaimer": "Verify on official program websites."
}`,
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
        { error: "Could not format results. Please try again." },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(jsonMatch[0]);
    console.log("Done!", Array.isArray(parsed.programs) ? parsed.programs.length : 0, "programs");
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Discovery error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
