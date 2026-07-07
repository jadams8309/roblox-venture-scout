"use client";

interface ExecutiveSummaryProps {
  summary: string;
}

export function ExecutiveSummary({ summary }: ExecutiveSummaryProps) {
  return (
    <div className="prose prose-invert max-w-none">
      <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>
    </div>
  );
}
