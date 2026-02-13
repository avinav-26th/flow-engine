// app\runner\[id]\page.tsx

import { getWorkflowById } from "@/app/actions/workflows";
import { WorkflowRunner } from "@/components/runner/workflow-runner";
import { notFound } from "next/navigation";

interface RunnerPageProps {
  params: {
    id: string;
  };
}

export default async function RunnerPage({ params }: RunnerPageProps) {
  const workflow = await getWorkflowById(params.id);

  if (!workflow) {
    notFound();
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 p-4">
        <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          Running: <span className="text-primary">{workflow.name}</span>
        </h1>
      </div>
      
      {/* We pass the workflow to the Client Component to handle interaction */}
      <div className="flex-1 overflow-hidden">
        <WorkflowRunner workflow={workflow} />
      </div>
    </div>
  );
}