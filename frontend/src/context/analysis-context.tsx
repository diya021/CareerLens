import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { AnalysisResult } from "@/types/analysis";

const STORAGE_KEY = "careerlens:last-analysis";

interface AnalysisContextValue {
  /** The latest analysis returned by the API, or null before any analysis. */
  result: AnalysisResult | null;
  /** False until the saved analysis (if any) has been read in the browser. */
  ready: boolean;
  setResult: (result: AnalysisResult) => void;
  clear: () => void;
}

const AnalysisContext = createContext<AnalysisContextValue | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [result, setResultState] = useState<AnalysisResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) setResultState(JSON.parse(saved) as AnalysisResult);
    } catch {
      // Ignore unreadable storage; the dashboard shows its empty state.
    }
    setReady(true);
  }, []);

  const setResult = useCallback((next: AnalysisResult) => {
    setResultState(next);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage may be unavailable; the result still shows for this visit.
    }
  }, []);

  const clear = useCallback(() => {
    setResultState(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clean up.
    }
  }, []);

  const value = useMemo(() => ({ result, ready, setResult, clear }), [result, ready, setResult, clear]);
  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>;
}

export function useAnalysis(): AnalysisContextValue {
  const value = useContext(AnalysisContext);
  if (!value) throw new Error("useAnalysis must be used inside AnalysisProvider");
  return value;
}
