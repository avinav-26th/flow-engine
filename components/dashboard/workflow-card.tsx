// components\dashboard\workflow-card.tsx

"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Edit, Trash2, Plus, Loader2 } from "lucide-react";
import Link from "next/link";
import { WorkflowWithSteps } from "@/types/workflow";
import { createWorkflow, deleteWorkflow } from "@/app/actions/workflows";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface WorkflowCardProps {
  workflow: WorkflowWithSteps;
}

export function WorkflowCard({ workflow }: WorkflowCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this workflow?")) return;
    
    setIsDeleting(true);
    try {
      await deleteWorkflow(workflow.id);
      toast.success("Workflow deleted");
      router.refresh();
    } catch (error) {
      toast.error("Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle className="text-lg">{workflow.name}</CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2 min-h-10">
              {workflow.description || "No description provided."}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {workflow.steps.length} Steps
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        {/* Placeholder for future stats (e.g., last run time) */}
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4 bg-slate-50/50">
        <Button variant="ghost" size="icon" onClick={handleDelete} disabled={isDeleting}>
          <Trash2 className="h-4 w-4 text-muted-foreground hover:text-red-500" />
        </Button>
        <div className="flex gap-2">
          <Link href={`/builder/${workflow.id}`}>
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-3 w-3" /> Edit
            </Button>
          </Link>
          <Link href={`/runner/${workflow.id}`}>
            <Button size="sm">
              <Play className="mr-2 h-3 w-3" /> Run
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

export function CreateWorkflowCard() {
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  const handleCreate = async () => {
    setIsCreating(true);
    try {
      const result = await createWorkflow({
        name: "Untitled Workflow",
        description: "Describe what this workflow does...",
        steps: [],
      });

      if (result.success && result.id) {
        toast.success("Workflow created");
        router.push(`/builder/${result.id}`);
      }
    } catch (error) {
      toast.error("Failed to create");
      setIsCreating(false);
    }
  };

  return (
    <Button
      variant="ghost"
      className="h-full min-h-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-slate-50 transition-all"
      onClick={handleCreate}
      disabled={isCreating}
    >
      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center">
        {isCreating ? (
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        ) : (
          <Plus className="h-6 w-6 text-slate-400" />
        )}
      </div>
      <div className="text-center">
        <h3 className="font-medium text-lg">Create New Workflow</h3>
        <p className="text-sm text-muted-foreground">Start from scratch</p>
      </div>
    </Button>
  );
}