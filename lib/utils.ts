import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function getVerdictColor(verdict: "BUILD" | "REWORK" | "BURN"): string {
  const colors = {
    BUILD: "text-green-400",
    REWORK: "text-yellow-400",
    BURN: "text-red-400",
  };
  return colors[verdict];
}

export function getVerdictBg(verdict: "BUILD" | "REWORK" | "BURN"): string {
  const colors = {
    BUILD: "bg-green-500/10 border-green-500/30",
    REWORK: "bg-yellow-500/10 border-yellow-500/30",
    BURN: "bg-red-500/10 border-red-500/30",
  };
  return colors[verdict];
}

export function getScoreColor(score: number): string {
  if (score >= 70) return "text-green-400";
  if (score >= 40) return "text-yellow-400";
  return "text-red-400";
}

export function getScoreBg(score: number): string {
  if (score >= 70) return "#22c55e";
  if (score >= 40) return "#f59e0b";
  return "#ef4444";
}

export function getSaturationColor(level: "Low" | "Medium" | "High"): string {
  const colors = {
    Low: "text-green-400",
    Medium: "text-yellow-400",
    High: "text-red-400",
  };
  return colors[level];
}

export function getSaturationBadge(
  level: "Low" | "Medium" | "High"
): string {
  const colors = {
    Low: "bg-green-500/10 text-green-400 border-green-500/30",
    Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    High: "bg-red-500/10 text-red-400 border-red-500/30",
  };
  return colors[level];
}

export function getMonetizationColor(
  strength: "Weak" | "Moderate" | "Strong"
): string {
  const colors = {
    Weak: "text-red-400",
    Moderate: "text-yellow-400",
    Strong: "text-green-400",
  };
  return colors[strength];
}

export function getPriorityColor(
  priority: "High" | "Medium" | "Low"
): string {
  const colors = {
    High: "text-red-400",
    Medium: "text-yellow-400",
    Low: "text-blue-400",
  };
  return colors[priority];
}

export function getPriorityBadge(
  priority: "High" | "Medium" | "Low"
): string {
  const colors = {
    High: "bg-red-500/10 text-red-400 border-red-500/30",
    Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    Low: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  };
  return colors[priority];
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const words = text.split(" ").length;
  return Math.ceil(words / wordsPerMinute);
}
