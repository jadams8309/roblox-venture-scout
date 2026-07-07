"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AuditReport } from "@/types/audit";
import { useAuditStore } from "@/store/useAuditStore";
import { LOADING_STEPS } from "@/prompts/analysis";

interface AnalyzePayload {
  gameIdea: string;
}

interface AnalyzeResponse {
  report: AuditReport;
}

export function useAudit() {
  const { setStatus, setError, setLoadingStep, saveReport, setCurrentReport } =
    useAuditStore();

  const mutation = useMutation<AnalyzeResponse, Error, AnalyzePayload>({
    mutationFn: async ({ gameIdea }) => {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameIdea }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      return data;
    },
    onMutate: () => {
      setStatus("loading");
      setError(null);
      setLoadingStep(LOADING_STEPS[0]);
    },
    onSuccess: (data) => {
      setStatus("success");
      setCurrentReport(data.report);
      saveReport(data.report);
    },
    onError: (error) => {
      setStatus("error");
      setError(error.message);
    },
  });

  return {
    analyze: mutation.mutate,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    isSuccess: mutation.isSuccess,
    error: mutation.error,
    report: mutation.data?.report ?? null,
  };
}
