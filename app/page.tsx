// app\page.tsx

import { getWorkflows } from "@/app/actions/workflows";
import { WorkflowCard, CreateWorkflowCard } from "@/components/dashboard/workflow-card";
import { StatusBadge } from "@/components/dashboard/status-badge";

export const dynamic = "force-dynamic"; // Ensure fresh data on every load

export default async function DashboardPage() {
  const workflows = await getWorkflows();

  return (
    <div className="container mx-auto py-10 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your AI automation pipelines.
          </p>
        </div>
        
        {/* System Status Chips */}
        <StatusBadge />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* "Create New" is always the first card */}
        <CreateWorkflowCard />

        {/* Existing Workflows */}
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </div>
    </div>
  );
}