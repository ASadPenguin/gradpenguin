import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { university, program, degreeType, deadline } =
      await req.json();

    console.log("Generating checklist for", university, program);
    const searchMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
        },
      ],
      system: "Search for this program's application requirements. Do 1-2 web searches max. Summarize as plain text.",
      messages: [
        {
          role: "user",
          content: `What are the application requirements for ${program} at ${university} (${degreeType})? Deadline: ${deadline}. Find: required documents, GRE policy, number of recommendation letters, fees, and any special requirements.`,
        },
      ],
    });

    const searchText = searchMessage.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    console.log("Search done. Converting to checklist...");
    const jsonMessage = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: `Convert this program requirements research into a JSON checklist.
Explain all jargon in plain language for first-generation students.
Return ONLY valid JSON starting with { — no other text.

Research:
${searchText}

Deadline: ${deadline}

Format:
{
  "checklist": [
    {
      "title": "Item name",
      "description": "What this is and tips for first-gen students",
      "category": "document|test|fee|letter|writing",
      "is_optional": false,
      "suggested_start_offset_days": 56,
      "sort_order": 1
    }
  ],
  "tips": ["Helpful tip for this program"],
  "gre_required": false,
  "fee_waiver_likely": true,
  "program_url": "URL if found",
  "confidence": "high|medium|low",
  "confidence_note": "What to verify"
}

suggested_start_offset_days = days BEFORE deadline to start.
56 means start 8 weeks before.`,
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
        { error: "Could not generate checklist" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(jsonMatch[0]);
    console.log("Checklist done!", Array.isArray(parsed.checklist) ? parsed.checklist.length : 0, "items");
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Checklist error:", error);
    return NextResponse.json(
      { error: "Failed to generate checklist" },
      { status: 500 }
    );
  }
}
