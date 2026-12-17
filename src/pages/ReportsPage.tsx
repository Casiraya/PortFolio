import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Plus, RotateCcw, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import { estimateReadTime, type ReportItem } from "@/data/portfolioData";

const INPUT_CLS =
  "w-full rounded-xl border border-violet-200/80 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#1B1330] placeholder-[#6E648A] transition-all duration-200 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-400/20";

function renderInlineTokens(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((segment, idx) => {
    if (segment.startsWith("`") && segment.endsWith("`") && segment.length > 2) {
      return <code key={idx}>{segment.slice(1, -1)}</code>;
    }
    if (
      segment.startsWith("**") &&
      segment.endsWith("**") &&
      segment.length > 4
    ) {
      return <strong key={idx}>{segment.slice(2, -2)}</strong>;
    }
    return segment;
  });
}

function ReportBody({ raw }: { raw: string }) {
  const blocks = useMemo(() => {
    const lines = String(raw || "").split(/\r?\n/);
    const out: (
      | { type: "heading"; text: string }
      | { type: "paragraph"; text: string }
      | { type: "list"; items: string[] }
    )[] = [];
    let paragraphBuf: string[] = [];

    const flushParagraph = () => {
      if (!paragraphBuf.length) return;
      out.push({ type: "paragraph", text: paragraphBuf.join(" ") });
      paragraphBuf = [];
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        flushParagraph();
      } else if (trimmed.startsWith("//")) {
        flushParagraph();
        out.push({ type: "heading", text: trimmed });
      } else if (trimmed.startsWith("- ")) {
        flushParagraph();
        const item = trimmed.slice(2).trim();
        const prev = out[out.length - 1];
        if (prev && prev.type === "list") {
          prev.items.push(item);
        } else {
          out.push({ type: "list", items: [item] });
        }
      } else {
        paragraphBuf.push(trimmed);
      }
    }
    flushParagraph();
    return out;
  }, [raw]);

  return (
    <div className="report-prose">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return <h3 key={idx}>{block.text}</h3>;
        }
        if (block.type === "list") {
          return (
            <ul key={idx}>
              {block.items.map((item, liIdx) => (
                <li key={liIdx}>{renderInlineTokens(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInlineTokens(block.text)}</p>;
      })}
    </div>
  );
}

export function ReportsPage() {
  const { isAdmin } = useAuth();
  const { reports, addOrUpdateReport, deleteReport, resetReports } =
    usePortfolio();

  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ReportItem | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    document.title = "Reports — Kevin Casiraya";
  }, []);

  const todayLabel = useMemo(
    () =>
      new Date()
        .toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
        .toUpperCase(),
    []
  );

  const visibleReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter((r) =>
      `${r.title} ${r.date} ${r.tags.join(" ")} ${r.body}`
        .toLowerCase()
        .includes(q)
    );
  }, [reports, searchQuery]);

  const openCreateModal = () => {
    setEditing(null);
    setTitle("");
    setDate(todayLabel);
    setTagsInput("");
    setBody("");
    setModalOpen(true);
  };

  const openEditModal = (report: ReportItem) => {
    setEditing(report);
    setTitle(report.title);
    setDate(report.date);
    setTagsInput(report.tags.join(", "));
    setBody(report.body);
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ReportItem = {
      id: editing?.id || `rep-${Date.now()}`,
      title: cleanTitle,
      date: date.trim().toUpperCase() || todayLabel,
      tags: parsedTags.length ? parsedTags : ["Devlog"],
      body: body.trim(),
    };

    addOrUpdateReport(payload, Boolean(editing));
    setModalOpen(false);
  };

  const handleDelete = (report: ReportItem) => {
    if (!window.confirm(`Delete report "${report.title}"?`)) return;
    deleteReport(report.id);
  };

  const handleReset = () => {
    if (
      !window.confirm(
        "Restore default engineering reports? Any custom changes will be reset."
      )
    )
      return;
    resetReports();
    setSearchQuery("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="animate-card-in mx-auto max-w-3xl py-8 text-center sm:py-12">
        <Badge className="px-3.5 py-1">// Weekly Devlogs</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
          Engineering{" "}
          <span className="font-serif font-normal italic text-violet-600">
            reports
          </span>{" "}
          &amp; milestones.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5B5275] sm:text-lg">
          Documenting system architecture, bugs squashed, and production
          deployments week by week.
        </p>
      </section>

      {/* Devlog Manager Toolbar */}
      <SpotlightCard
        variant="subtle"
        spotlightSize={440}
        className="animate-card-in mx-auto mb-8 flex max-w-4xl flex-col gap-3 bg-white/85 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <Badge variant="outline" className="w-max px-3.5 py-1.5">
          {isAdmin ? "Devlog Manager" : "Engineering Logs"}
        </Badge>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-56 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E648A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search reports"
              placeholder="Search devlogs..."
              className="w-full rounded-full border border-violet-200/80 bg-[#FAF8FF] py-2 pl-9 pr-4 text-xs text-[#1B1330] placeholder-[#6E648A] transition-all focus:border-violet-500 focus:bg-white focus:outline-none sm:text-sm"
            />
          </div>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={handleReset}
                title="Restore default reports"
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#5B5275] transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>

              <Button onClick={openCreateModal} className="px-5 py-2 text-xs sm:text-sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
                New Report
              </Button>
            </>
          )}
        </div>
      </SpotlightCard>

      {/* Reports Feed */}
      {visibleReports.length === 0 ? (
        <div className="animate-card-in mx-auto mb-16 max-w-4xl rounded-3xl border border-dashed border-violet-300 bg-white/85 px-8 py-14 text-center shadow-sm backdrop-blur-sm">
          <h2 className="text-xl font-extrabold text-[#1B1330]">
            {searchQuery.trim()
              ? "No matching reports"
              : "No engineering reports yet"}
          </h2>
          <p className="mt-2 mb-6 text-sm text-[#5B5275]">
            {searchQuery.trim()
              ? "Try clearing your search filter."
              : isAdmin
                ? "Create your first weekly devlog to document architecture and milestones."
                : "Check back soon for new weekly engineering updates."}
          </p>
          {isAdmin && (
            <Button onClick={openCreateModal}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              New Report
            </Button>
          )}
        </div>
      ) : (
        <section
          className="mx-auto mb-16 flex max-w-4xl flex-col gap-7"
          aria-live="polite"
        >
          {visibleReports.map((report, idx) => (
            <SpotlightCard
              as="article"
              key={report.id}
              spotlightSize={520}
              style={{ animationDelay: `${Math.min(idx * 80, 300)}ms` }}
              className="animate-card-in p-7 hover:-translate-y-1 sm:p-10"
            >
              <header>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-violet-200/80 bg-violet-50 px-3.5 py-1 font-mono text-xs font-semibold text-violet-600">
                      // {report.date}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#6E648A]">
                      {estimateReadTime(report.body)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {report.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-[#1B1330] sm:text-3xl">
                  {report.title}
                </h2>
              </header>

              <ReportBody raw={report.body} />

              <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-violet-100 pt-5">
                <span className="font-mono text-xs text-[#6E648A]">
                  Weekly Engineering Log
                </span>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => openEditModal(report)}
                    >
                      Edit Report
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(report)}
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </footer>
            </SpotlightCard>
          ))}
        </section>
      )}

      {/* Add / Edit Report Modal (Admin only) */}
      {isAdmin && (
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Report" : "Create New Report"}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="px-4 py-2 text-sm"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="report-crud-form"
              size="sm"
              className="px-5 py-2 text-sm"
            >
              {editing ? "Save Changes" : "Publish Report"}
            </Button>
          </>
        }
      >
        <form
          id="report-crud-form"
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="rep-title" className="text-xs font-bold text-[#5B5275]">
              Report Title
            </label>
            <input
              id="rep-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={INPUT_CLS}
              placeholder="e.g. Week 3: Security Audit & Forgot Password Flow"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="rep-date" className="text-xs font-bold text-[#5B5275]">
                Date Label
              </label>
              <input
                id="rep-date"
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={INPUT_CLS}
                placeholder="MAY 11, 2026"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="rep-tags" className="text-xs font-bold text-[#5B5275]">
                Tags (comma-separated)
              </label>
              <input
                id="rep-tags"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className={INPUT_CLS}
                placeholder="PHP, MySQL, Security"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="rep-body" className="text-xs font-bold text-[#5B5275]">
              Report Content
            </label>
            <textarea
              id="rep-body"
              rows={8}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className={INPUT_CLS}
              placeholder={`// System Overview\nWrite your update here...`}
            />
            <span className="text-xs text-[#6E648A]">
              Tip: Start a line with{" "}
              <code className="rounded bg-violet-100 px-1 font-mono text-violet-700">
                // Heading
              </code>{" "}
              for sections,{" "}
              <code className="rounded bg-violet-100 px-1 font-mono text-violet-700">
                - item
              </code>{" "}
              for lists,{" "}
              <code className="rounded bg-violet-100 px-1 font-mono text-violet-700">
                `code`
              </code>{" "}
              for inline code, and{" "}
              <code className="rounded bg-violet-100 px-1 font-mono text-violet-700">
                **bold**
              </code>{" "}
              for emphasis.
            </span>
          </div>
        </form>
      </Modal>
      )}
    </div>
  );
}
