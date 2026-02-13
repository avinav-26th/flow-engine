// components\runner\run-input.tsx

"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Play, Loader2 } from "lucide-react";

interface RunInputProps {
  value: string;
  onChange: (val: string) => void;
  onRun: () => void;
  isRunning: boolean;
}

export function RunInput({ value, onChange, onRun, isRunning }: RunInputProps) {
  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="space-y-2 flex-1 flex flex-col">
        <Label className="text-lg font-medium">Input Content</Label>
        <p className="text-sm text-muted-foreground">
          Paste the text you want to process here.
        </p>
        <Textarea
          placeholder="Paste your blog post, email, or raw text here..."
          className="flex-1 min-h-75 resize-none font-mono text-sm leading-relaxed p-4"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={isRunning}
        />
      </div>

      <Button 
        size="lg" 
        className="w-full md:w-auto self-end" 
        onClick={onRun} 
        disabled={isRunning || !value.trim()}
      >
        {isRunning ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Running Workflow...
          </>
        ) : (
          <>
            <Play className="mr-2 h-4 w-4" />
            Run Workflow
          </>
        )}
      </Button>
    </div>
  );
}