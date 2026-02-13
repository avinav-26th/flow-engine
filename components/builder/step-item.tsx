// components\builder\step-item.tsx

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, ChevronUp, ChevronDown } from "lucide-react";
import { Step } from "@prisma/client";

interface StepItemProps {
  step: Step;
  index: number;
  totalSteps: number;
  onUpdate: (id: string, field: keyof Step, value: any) => void;
  onRemove: (id: string) => void;
  onMove: (index: number, direction: "up" | "down") => void;
}

export function StepItem({ step, index, totalSteps, onUpdate, onRemove, onMove }: StepItemProps) {
  return (
    <Card className="relative border-2">
      <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Step {index + 1}
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            disabled={index === 0}
            onClick={() => onMove(index, "up")}
          >
            <ChevronUp className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            disabled={index === totalSteps - 1}
            onClick={() => onMove(index, "down")}
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => onRemove(step.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label>Action Type</Label>
          <Select
            value={step.type}
            onValueChange={(val) => onUpdate(step.id, "type", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select action type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SUMMARY">Summarize</SelectItem>
              <SelectItem value="TRANSLATE">Translate</SelectItem>
              <SelectItem value="EXTRACT">Extract Data</SelectItem>
              <SelectItem value="CUSTOM">Custom Prompt</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Prompt Instruction</Label>
          <Textarea
            placeholder="e.g. 'Translate the text to Spanish'"
            value={step.prompt}
            onChange={(e) => onUpdate(step.id, "prompt", e.target.value)}
            className="min-h-25 font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">
            This step will receive the output from Step {index === 0 ? "Input" : index}.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}