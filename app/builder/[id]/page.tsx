// app\builder\[id]\page.tsx

import { getWorkflowById } from "@/app/actions/workflows";
import { notFound } from "next/navigation";
import { StepList } from "@/components/builder/step-list";
interface BuilderPageProps {
  params: {
    id: string;
  };
}

export default async function BuilderPage({ params }: BuilderPageProps) {
  const workflow = await getWorkflowById(params.id);

  if (!workflow) {
    notFound(); // Shows the Next.js 404 page
  }

  return (
    <div className="container mx-auto max-w-4xl py-10 space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Workflow Builder</h1>
        <p className="text-muted-foreground">
          Define the steps for <strong>{workflow.name}</strong>. Data flows from top to bottom.
        </p>
      </div>

      <div className="grid gap-8">
        {/* We pass the initial data to our Client Component */}
        <StepList initialWorkflow={workflow} />
      </div>
    </div>
  );
}