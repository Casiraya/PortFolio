import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_PROJECTS,
  DEFAULT_REPORTS,
  PROJECTS_STORAGE_KEY,
  REPORTS_STORAGE_KEY,
  type ProjectItem,
  type ReportItem,
} from "@/data/portfolioData";

interface PortfolioContextValue {
  projects: ProjectItem[];
  reports: ReportItem[];
  addOrUpdateProject: (project: ProjectItem, isEdit: boolean) => void;
  deleteProject: (id: string) => void;
  resetProjects: () => void;
  addOrUpdateReport: (report: ReportItem, isEdit: boolean) => void;
  deleteReport: (id: string) => void;
  resetReports: () => void;
  showToast: (message: string) => void;
  copyEmail: (email?: string) => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback.map((item) => ({ ...item }));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback.map((item) => ({ ...item }));
  } catch {
    return fallback.map((item) => ({ ...item }));
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadFromStorage(PROJECTS_STORAGE_KEY, DEFAULT_PROJECTS)
  );
  const [reports, setReports] = useState<ReportItem[]>(() =>
    loadFromStorage(REPORTS_STORAGE_KEY, DEFAULT_REPORTS)
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      showToast("Could not save projects to browser storage.");
    }
  }, [projects, showToast]);

  useEffect(() => {
    try {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    } catch {
      showToast("Could not save reports to browser storage.");
    }
  }, [reports, showToast]);

  const addOrUpdateProject = useCallback(
    (project: ProjectItem, isEdit: boolean) => {
      setProjects((prev) =>
        isEdit ? prev.map((p) => (p.id === project.id ? project : p)) : [project, ...prev]
      );
      showToast(isEdit ? "Project updated!" : "Project added!");
    },
    [showToast]
  );

  const deleteProject = useCallback(
    (id: string) => {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("Project deleted.");
    },
    [showToast]
  );

  const resetProjects = useCallback(() => {
    setProjects(DEFAULT_PROJECTS.map((item) => ({ ...item })));
    showToast("Default projects restored.");
  }, [showToast]);

  const addOrUpdateReport = useCallback(
    (report: ReportItem, isEdit: boolean) => {
      setReports((prev) =>
        isEdit ? prev.map((r) => (r.id === report.id ? report : r)) : [report, ...prev]
      );
      showToast(isEdit ? "Report updated!" : "Report published!");
    },
    [showToast]
  );

  const deleteReport = useCallback(
    (id: string) => {
      setReports((prev) => prev.filter((r) => r.id !== id));
      showToast("Report deleted.");
    },
    [showToast]
  );

  const resetReports = useCallback(() => {
    setReports(DEFAULT_REPORTS.map((item) => ({ ...item })));
    showToast("Default reports restored.");
  }, [showToast]);

  const copyEmail = useCallback(
    async (email = "ralph123kevin@gmail.com") => {
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(`Email: ${email}`);
      }
    },
    [showToast]
  );

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        reports,
        addOrUpdateProject,
        deleteProject,
        resetProjects,
        addOrUpdateReport,
        deleteReport,
        resetReports,
        showToast,
        copyEmail,
      }}
    >
      {children}

      {/* Floating Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-7 left-1/2 z-[1200] -translate-x-1/2 rounded-full bg-[#1B1330] px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-violet-950/25 transition-all duration-300 ${
          toastVisible && toastMessage
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        {toastMessage}
      </div>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return ctx;
}
