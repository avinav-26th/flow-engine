// app\api\health\route.ts

import { db } from "@/lib/db";
import { aiModel } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function GET() {
  const status = {
    database: false,
    ai: false,
    message: "System check initiated",
  };

  try {
    // 1. Check Database Connection
    // We try to fetch 1 record. Even if empty, if the query runs, DB is up.
    await db.workflow.findFirst();
    status.database = true;

    // 2. Check AI Connection
    // We send a tiny prompt to verify the API key works
    const prompt = "ping"; 
    const result = await aiModel.generateContent(prompt);
    const response = await result.response;
    
    if (response.text()) {
      status.ai = true;
    }

    return NextResponse.json({
      ...status,
      message: "All systems operational",
    });

  } catch (error: any) {
    console.error("Health Check Failed:", error);
    
    return NextResponse.json(
      {
        ...status,
        message: error.message || "System failure",
      },
      { status: 500 }
    );
  }
}