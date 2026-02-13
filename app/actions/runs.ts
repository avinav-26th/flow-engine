// app\actions\runs.ts

"use server";

import { db } from "@/lib/db";

export async function createRun(workflowId: string, input: string) {
  try {
    const run = await db.run.create({
      data: {
        workflowId,
        input,
        status: "PENDING",
        output: {}, // Initialize as empty JSON
      },
    });
    return { success: true, id: run.id };
  } catch (error) {
    console.error("Failed to create run:", error);
    return { success: false, error: "Failed to initialize run" };
  }
}

export async function updateRunStatus(
  runId: string, 
  status: "COMPLETED" | "FAILED", 
  output: any
) {
  try {
    await db.run.update({
      where: { id: runId },
      data: {
        status,
        output, // Save the full result chain
      },
    });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

export async function getRunHistory(workflowId: string) {
  try {
    return await db.run.findMany({
      where: { workflowId },
      orderBy: { createdAt: "desc" },
      take: 10, // Limit to last 10 runs
    });
  } catch (error) {
    return [];
  }
}