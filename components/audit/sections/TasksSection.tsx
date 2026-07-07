"use client";

import { GithubTask } from "@/types/audit";
import { getPriorityBadge } from "@/lib/utils";
import { Clock, Link, Github } from "lucide-react";
import { cn } from "@/lib/utils";

interface TasksSectionProps {
  data: GithubTask[];
}

export function TasksSection({ data }: TasksSectionProps) {
  const sorted = [...data].sort((a, b) => {
    const order = { High: 0, Medium: 1, Low: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {data.length} tasks · {data.reduce((s, t) => s + t.estimatedHours, 0)}h estimated
        </p>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Github className="w-3.5 h-3.5" />
          Ready to paste into GitHub Issues
        </div>
      </div>

      <div className="space-y-2">
        {sorted.map((task, i) => (
          <div
            key={i}
            className="rounded-lg border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors p-4 space-y-2"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2 flex-1 min-w-0">
                <span className="text-muted-foreground/40 text-xs font-mono shrink-0 mt-0.5">#{i + 1}</span>
                <h4 className="text-sm font-semibold text-foreground">{task.title}</h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={cn("px-2 py-0.5 rounded-full border text-[10px] font-bold", getPriorityBadge(task.priority))}>
                  {task.priority}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {task.estimatedHours}h
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">{task.description}</p>

            {task.dependencies && task.dependencies.length > 0 && (
              <div className="flex items-center gap-2">
                <Link className="w-3 h-3 text-muted-foreground/50 shrink-0" />
                <div className="flex flex-wrap gap-1">
                  {task.dependencies.map((dep, di) => (
                    <span key={di} className="px-1.5 py-0.5 rounded bg-secondary text-[10px] text-muted-foreground border border-border">
                      {dep}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
