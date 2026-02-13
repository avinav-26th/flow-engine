// app\api\run-workflow\route.ts
import { db } from "@/lib/db";
import { aiModel } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { workflowId, input } = await req.json();

    if (!workflowId || !input) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Fetch the workflow and its steps
    const workflow = await db.workflow.findUnique({
      where: { id: workflowId },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    if (!workflow) {
      return NextResponse.json({ error: "Workflow not found" }, { status: 404 });
    }

    // 2. Create a "Pending" Run record in the database
    // This allows us to see the run in history even if it fails halfway
    const run = await db.run.create({
      data: {
        workflowId,
        input,
        status: "PENDING",
        output: {}, // Empty for now
      },
    });

    // 3. Execute the chain
    let currentData = input;
    const outputs: Record<string, string> = {};

    for (const step of workflow.steps) {
      try {
        // Construct the prompt for Gemini
        // We tell it exactly what to do with the data from the previous step
        const prompt = `
          You are a text processing agent.
          
          YOUR INSTRUCTION: ${step.prompt}
          
          THE DATA TO PROCESS:
          ${currentData}
          
          Return ONLY the processed result. Do not add conversational filler.
        `;

        const result = await aiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Store result
        outputs[step.id] = text;
        
        // Update currentData so the next step uses this result
        currentData = text;

      } catch (stepError) {
        console.error(`Step ${step.id} failed:`, stepError);
        
        // Update DB with failure state
        await db.run.update({
          where: { id: run.id },
          data: { status: "FAILED", output: outputs },
        });

        return NextResponse.json(
          { error: `Step failed: ${step.type}`, outputs }, 
          { status: 500 }
        );
      }
    }

    // 4. Success! Update the run record
    await db.run.update({
      where: { id: run.id },
      data: {
        status: "COMPLETED",
        output: outputs,
      },
    });

    return NextResponse.json({ success: true, runId: run.id, outputs });

  } catch (error) {
    console.error("Workflow execution error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}