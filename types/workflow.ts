import { Workflow, Step, Run } from "@prisma/client";

// A Workflow that includes its Steps (needed for the Builder and Runner)
export type WorkflowWithSteps = Workflow & {
  steps: Step[];
};

// A Run that includes the Workflow details (needed for History view)
export type RunWithWorkflow = Run & {
  workflow: Workflow;
};

// The data shape for creating/updating a workflow from the UI
export type WorkflowFormData = {
  name: string;
  description?: string;
  steps: {
    type: string;     // e.g., "SUMMARY", "TRANSLATE"
    prompt: string;
    order: number;
  }[];
};

// Helper for our Step Types to ensure consistency
export const STEP_TYPES = {
  SUMMARY: "SUMMARY",
  TRANSLATE: "TRANSLATE",
  CUSTOM: "CUSTOM",
  EXTRACT: "EXTRACT",
} as const;