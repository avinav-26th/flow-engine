"use client";

import { useState } from "react";
import { Workflow, Step } from "@prisma/client";
import { RunInput } from "./run-input";
import { RunOutput } from "./run-output";
import { toast } from "sonner";

interface WorkflowRunnerProps {
  workflow: Workflow & { steps: Step[] };
}

export function WorkflowRunner({ workflow }: WorkflowRunnerProps) {
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [outputs, setOutputs] = useState<Record<string, string> | null>(null);
  const [currentStepId, setCurrentStepId] = useState<string | null>(null);

  const handleRun = async () => {
    if (!input.trim()) {
      toast.error("Please enter some input text");
      return;
    }

    setIsRunning(true);
    setOutputs(null); // Clear previous runs
    
    // Optimistic UI: We simulate "Starting..." by highlighting the first step
    if (workflow.steps.length > 0) {
      setCurrentStepId(workflow.steps[0].id);
    }

    try {
      const response = await fetch("/api/run-workflow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workflowId: workflow.id,
          input: input,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Failed to run workflow");

      // Success!
      setOutputs(data.outputs);
      toast.success("Workflow completed!");
      
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setIsRunning(false);
      setCurrentStepId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-full divide-y md:divide-y-0 md:divide-x">
      {/* LEFT COLUMN: INPUT */}
      <div className="p-6 overflow-auto">
        <RunInput 
          value={input} 
          onChange={setInput} 
          onRun={handleRun} 
          isRunning={isRunning} 
        />
      </div>

      {/* RIGHT COLUMN: OUTPUT */}
      <div className="p-6 bg-slate-50/50 overflow-auto">
        <RunOutput 
          steps={workflow.steps} 
          outputs={outputs} 
          isRunning={isRunning}
        />
      </div>
    </div>
  );
}