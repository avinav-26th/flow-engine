// components\builder\step-list.tsx

"use client";

import { useState } from "react";
import { Step, Workflow } from "@prisma/client";
import { StepItem } from "./step-item";
import { Button } from "@/components/ui/button";
import { Plus, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { updateWorkflow } from "@/app/actions/workflows";
import { useRouter } from "next/navigation";

interface StepListProps {
  initialWorkflow: Workflow & { steps: Step[] };
}

export function StepList({ initialWorkflow }: StepListProps) {
  const [steps, setSteps] = useState<Step[]>(initialWorkflow.steps);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // 1. Add a new empty step
  const addStep = () => {
    const newStep: Step = {
      id: crypto.randomUUID(), // Temporary ID until saved
      workflowId: initialWorkflow.id,
      type: "CUSTOM",
      prompt: "",
      order: steps.length,
    } as Step;
    
    setSteps([...steps, newStep]);
  };

  // 2. Remove a step
  const removeStep = (id: string) => {
    setSteps(steps.filter((s) => s.id !== id));
  };

  // 3. Update a specific field of a step
  const updateStep = (id: string, field: keyof Step, value: any) => {
    setSteps(steps.map((s) => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  // 4. Reorder steps (Simple Array Move)
  const moveStep = (index: number, direction: "up" | "down") => {
    const newSteps = [...steps];
    if (direction === "up" && index > 0) {
      [newSteps[index], newSteps[index - 1]] = [newSteps[index - 1], newSteps[index]];
    } else if (direction === "down" && index < newSteps.length - 1) {
      [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
    }
    setSteps(newSteps);
  };

  // 5. Save changes to Database
  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Re-assign order numbers before saving to ensure consistency
      const orderedSteps = steps.map((s, idx) => ({
        ...s,
        order: idx,
      }));

      const result = await updateWorkflow(initialWorkflow.id, {
        name: initialWorkflow.name,
        description: initialWorkflow.description || "",
        steps: orderedSteps,
      });

      if (result.success) {
        toast.success("Workflow saved successfully");
        router.refresh();
      } else {
        toast.error("Failed to save workflow");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-4">
        {steps.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed rounded-lg text-muted-foreground">
            No steps defined. Click "Add Step" to start.
          </div>
        ) : (
          steps.map((step, index) => (
            <StepItem
              key={step.id}
              index={index}
              step={step}
              totalSteps={steps.length}
              onUpdate={updateStep}
              onRemove={removeStep}
              onMove={moveStep}
            />
          ))
        )}
      </div>

      <div className="flex justify-center">
        <Button variant="outline" onClick={addStep} className="gap-2">
          <Plus className="h-4 w-4" /> Add Step
        </Button>
      </div>

      {/* Floating Save Button */}
      <div className="fixed bottom-6 right-6">
        <Button size="lg" onClick={handleSave} disabled={isSaving} className="shadow-lg">
          {isSaving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Save Workflow
        </Button>
      </div>
    </div>
  );
}