// app\actions\workflows.ts

"use server";

import { db } from "@/lib/db";
import { WorkflowFormData } from "@/types/workflow";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createWorkflow(data: WorkflowFormData) {
  try {
    const workflow = await db.workflow.create({
      data: {
        name: data.name,
        description: data.description || "",
        steps: {
          create: data.steps.map((step) => ({
            type: step.type,
            prompt: step.prompt,
            order: step.order,
          })),
        },
      },
    });

    revalidatePath("/");
    return { success: true, id: workflow.id };
  } catch (error) {
    console.error("Failed to create workflow:", error);
    return { success: false, error: "Failed to create workflow" };
  }
}

export async function getWorkflows() {
  try {
    return await db.workflow.findMany({
      orderBy: { updatedAt: "desc" },
      include: { steps: true },
    });
  } catch (error) {
    return [];
  }
}

export async function getWorkflowById(id: string) {
  try {
    const workflow = await db.workflow.findUnique({
      where: { id },
      include: {
        steps: {
          orderBy: { order: "asc" }, // Ensure steps are in correct order
        },
      },
    });
    return workflow;
  } catch (error) {
    return null;
  }
}

export async function updateWorkflow(id: string, data: WorkflowFormData) {
  try {
    // Transaction ensures we delete old steps and add new ones cleanly
    await db.$transaction(async (tx) => {
      // 1. Update basic info
      await tx.workflow.update({
        where: { id },
        data: {
          name: data.name,
          description: data.description,
        },
      });

      // 2. Delete existing steps (simplest way to handle reordering)
      await tx.step.deleteMany({
        where: { workflowId: id },
      });

      // 3. Create new steps
      if (data.steps.length > 0) {
        await tx.step.createMany({
          data: data.steps.map((step) => ({
            workflowId: id,
            type: step.type,
            prompt: step.prompt,
            order: step.order,
          })),
        });
      }
    });

    revalidatePath("/");
    revalidatePath(`/builder/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Failed to update workflow:", error);
    return { success: false, error: "Failed to update workflow" };
  }
}

export async function deleteWorkflow(id: string) {
  try {
    await db.workflow.delete({ where: { id } });
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete" };
  }
}