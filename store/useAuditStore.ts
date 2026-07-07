import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuditReport } from "@/types/audit";

interface AuditStore {
  currentReport: AuditReport | null;
  reports: AuditReport[];
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  loadingStep: string;

  setCurrentReport: (report: AuditReport | null) => void;
  setStatus: (
    status: "idle" | "loading" | "success" | "error"
  ) => void;
  setError: (error: string | null) => void;
  setLoadingStep: (step: string) => void;
  saveReport: (report: AuditReport) => void;
  deleteReport: (id: string) => void;
  pinReport: (id: string) => void;
  favoriteReport: (id: string) => void;
  archiveReport: (id: string) => void;
  addTag: (id: string, tag: string) => void;
  removeTag: (id: string, tag: string) => void;
  reset: () => void;
}

export const useAuditStore = create<AuditStore>()(
  persist(
    (set) => ({
      currentReport: null,
      reports: [],
      status: "idle",
      error: null,
      loadingStep: "",

      setCurrentReport: (report) => set({ currentReport: report }),

      setStatus: (status) => set({ status }),

      setError: (error) => set({ error }),

      setLoadingStep: (loadingStep) => set({ loadingStep }),

      saveReport: (report) =>
        set((state) => {
          const exists = state.reports.find((r) => r.id === report.id);
          if (exists) {
            return {
              reports: state.reports.map((r) =>
                r.id === report.id ? report : r
              ),
            };
          }
          return { reports: [report, ...state.reports] };
        }),

      deleteReport: (id) =>
        set((state) => ({
          reports: state.reports.filter((r) => r.id !== id),
          currentReport:
            state.currentReport?.id === id ? null : state.currentReport,
        })),

      pinReport: (id) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, pinned: !r.pinned } : r
          ),
        })),

      favoriteReport: (id) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, favorited: !r.favorited } : r
          ),
        })),

      archiveReport: (id) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, archived: !r.archived } : r
          ),
        })),

      addTag: (id, tag) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id
              ? { ...r, tags: [...new Set([...r.tags, tag])] }
              : r
          ),
        })),

      removeTag: (id, tag) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id
              ? { ...r, tags: r.tags.filter((t) => t !== tag) }
              : r
          ),
        })),

      reset: () =>
        set({
          currentReport: null,
          status: "idle",
          error: null,
          loadingStep: "",
        }),
    }),
    {
      name: "venture-scout-storage",
      partialize: (state) => ({ reports: state.reports }),
    }
  )
);
