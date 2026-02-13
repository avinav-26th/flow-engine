// components\dashboard\status-badge.tsx

"use client";

import { useStatusCheck } from "@/hooks/use-status-check";
import { Badge } from "@/components/ui/badge";
import { Loader2, Database, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatusBadge() {
  const { status, isLoading, isError, refetch } = useStatusCheck();

  if (isLoading) {
    return (
      <Badge variant="outline" className="gap-2 text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin" />
        Checking Systems...
      </Badge>
    );
  }

  if (isError || !status) {
    return (
      <Badge variant="destructive" className="gap-2 cursor-pointer" onClick={refetch}>
        System Error (Retry)
      </Badge>
    );
  }

  return (
    <div className="flex gap-2 animate-in fade-in duration-500">
      <Badge 
        variant="outline" 
        className={cn(
          "gap-1.5 transition-colors",
          status.database ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
        )}
      >
        <Database className="h-3 w-3" />
        DB: {status.database ? "Online" : "Offline"}
      </Badge>

      <Badge 
        variant="outline" 
        className={cn(
          "gap-1.5 transition-colors",
          status.ai ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
        )}
      >
        <Bot className="h-3 w-3" />
        AI: {status.ai ? "Ready" : "Offline"}
      </Badge>
    </div>
  );
}