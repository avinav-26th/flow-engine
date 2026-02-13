"use client";

import { Step } from "@prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Circle, Clock } from "lucide-react";

interface RunOutputProps {
  steps: Step[];
  outputs: Record<string, string> | null;
  isRunning: boolean;
}

export function RunOutput({ steps, outputs, isRunning }: RunOutputProps) {
  if (!outputs && !isRunning) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
        <div className="p-4 bg-slate-100 rounded-full">
          <Play className="h-8 w-8 text-slate-300" />
        </div>
        <p>Run the workflow to see results here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <h2 className="text-lg font-medium mb-4">Live Results</h2>
      
      {steps.map((step, index) => {
        const result = outputs ? outputs[step.id] : null;
        const isPending = isRunning && !result;

        return (
          <div key={step.id} className="relative">
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="absolute left-4 top-10 -bottom-8 w-0.5 bg-slate-200" />
            )}

            <Card className={`transition-all duration-300 ${isPending ? "opacity-70" : "opacity-100"}`}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 border text-xs font-bold text-slate-600">
                    {index + 1}
                  </div>
                  <CardTitle className="text-base font-medium">
                    {step.type}
                  </CardTitle>
                  {result ? (
                    <Badge variant="outline" className="ml-auto text-green-600 border-green-200 bg-green-50">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Done
                    </Badge>
                  ) : isPending ? (
                    <Badge variant="outline" className="ml-auto text-blue-600 border-blue-200 bg-blue-50">
                      <Clock className="w-3 h-3 mr-1 animate-pulse" /> Running
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="ml-auto">
                      <Circle className="w-3 h-3 mr-1" /> Waiting
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {result ? (
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-md text-sm font-mono whitespace-pre-wrap max-h-75 overflow-y-auto">
                    {result}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[80%]" />
                    <Skeleton className="h-4 w-[60%]" />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}

// Helper icon
function Play({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}