import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Download,
  FileText,
  FolderKanban,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  PREVIEW_GRADIENTS,
  estimateReadTime,
  safeUrl,
  type ProjectCategory,
  type ProjectItem,
  type ReportItem,
} from "@/data/portfolioData";

type AdminTab = "projects" | "reports" | "security";

const INPUT_CLS =
  "w-full rounded-xl border border-violet-200/80 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#1B1330] placeholder-[#6E648A] transition-all duration-200 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-400/20";

export function AdminPage() {
  const { isAdmin, isReady, adminUser, logout, changePassword } = useAuth();
  const {
    projects,
    reports,
    addOrUpdateProject,
    deleteProject,
    resetProjects,
    addOrUpdateReport,
    deleteReport,
    resetReports,
    showToast,
  } = usePortfolio();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>("projects");

  // Project Modal State
  const [projModalOpen, setProjModalOpen] = useState(false);
  const [editingProj, setEditingProj] = useState<ProjectItem | null>(null);
  const [projTitle, setProjTitle] = useState("");
  const [projMockup, setProjMockup] = useState("");
  const [projBadge, setProjBadge] = useState("Full-Stack Web");
  const [projUrl, setProjUrl] = useState("https://github.com/Casiraya");
  const [projCats, setProjCats] = useState<ProjectCategory[]>(["web"]);
  const [projDesc, setProjDesc] = useState("");
  const [projTags, setProjTags] = useState("");

  // Report Modal State
  const [repModalOpen, setRepModalOpen] = useState(false);
  const [editingRep, setEditingRep] = useState<ReportItem | null>(null);
  const [repTitle, setRepTitle] = useState("");
  const [repDate, setRepDate] = useState("");
  const [repTags, setRepTags] = useState("");
  const [repBody, setRepBody] = useState("");

  // Password Form State
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    document.title = "Admin Console — Kevin Casiraya";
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

  if (!isReady) {
    return (
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-24 text-sm font-semibold text-[#5B5275]">
        Checking admin session...
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleSignOut = () => {
    logout();
    showToast("Signed out of Admin Console.");
    navigate("/", { replace: true });
  };

  /* --- Project CRUD Handlers --- */
  const openCreateProject = () => {
    setEditingProj(null);
    setProjTitle("");
    setProjMockup("");
    setProjBadge("Full-Stack Web");
    setProjUrl("https://github.com/Casiraya");
    setProjCats(["web"]);
    setProjDesc("");
    setProjTags("");
    setProjModalOpen(true);
  };

  const openEditProject = (project: ProjectItem) => {
    setEditingProj(project);
    setProjTitle(project.title);
    setProjMockup(project.mockup);
    setProjBadge(project.badge);
    setProjUrl(project.url);
    setProjCats(project.categories.length ? project.categories : ["web"]);
    setProjDesc(project.description);
    setProjTags(project.tags.join(", "));
    setProjModalOpen(true);
  };

  const toggleProjCat = (cat: ProjectCategory) => {
    setProjCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleProjectSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = projTitle.trim();
    if (!cleanTitle) return;

    const parsedTags = projTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ProjectItem = {
      id: editingProj?.id || `proj-${Date.now()}`,
      title: cleanTitle,
      mockup: projMockup.trim() || `${cleanTitle.slice(0, 5)}.`,
      badge: projBadge.trim() || "Project",
      categories: projCats.length ? projCats : ["web"],
      variant:
        editingProj?.variant ?? projects.length % PREVIEW_GRADIENTS.length,
      description: projDesc.trim(),
      tags: parsedTags.length ? parsedTags : ["Web"],
      url: safeUrl(projUrl),
    };

    addOrUpdateProject(payload, Boolean(editingProj));
    setProjModalOpen(false);
  };

  /* --- Report CRUD Handlers --- */
  const openCreateReport = () => {
    setEditingRep(null);
    setRepTitle("");
    setRepDate(todayLabel);
    setRepTags("");
    setRepBody("");
    setRepModalOpen(true);
  };

  const openEditReport = (report: ReportItem) => {
    setEditingRep(report);
    setRepTitle(report.title);
    setRepDate(report.date);
    setRepTags(report.tags.join(", "));
    setRepBody(report.body);
    setRepModalOpen(true);
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = repTitle.trim();
    if (!cleanTitle) return;

    const parsedTags = repTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ReportItem = {
      id: editingRep?.id || `rep-${Date.now()}`,
      title: cleanTitle,
      date: repDate.trim().toUpperCase() || todayLabel,
      tags: parsedTags.length ? parsedTags : ["Devlog"],
      body: repBody.trim(),
    };

    addOrUpdateReport(payload, Boolean(editingRep));
    setRepModalOpen(false);
  };

  /* --- Security & Export Handlers --- */
  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setPwError(null);
    if (newPw !== confirmPw) {
      setPwError("New passwords do not match.");
      return;
    }
    setPwSaving(true);
    const res = await changePassword(currentPw, newPw);
    setPwSaving(false);

    if (!res.ok) {
      setPwError(res.error || "Could not update password.");
      return;
    }

    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
    showToast("Admin password updated.");
  };

  const handleExportBackup = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      projects,
      reports,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kevin-portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Portfolio backup exported.");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      {/* Admin Header */}
      <section className="animate-card-in flex flex-wrap items-end justify-between gap-4 py-8 sm:py-10">
        <div>
          <Badge className="px-3.5 py-1">// Admin Console</Badge>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
            Portfolio{" "}
            <span className="font-serif font-normal italic text-violet-600">
              Control Center
            </span>
          </h1>
          <p className="mt-2 text-sm text-[#5B5275]">
            Signed in as{" "}
            <span className="font-mono font-semibold text-violet-700">
              {adminUser?.email}
            </span>
            . CRUD controls are unlocked here and on public pages while your
            session is active.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-bold text-[#1B1330] shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
          >
            Live Projects
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-bold text-[#1B1330] shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
          >
            Live Reports
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Button variant="dark" size="sm" onClick={handleSignOut} className="px-4 py-2">
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </section>

      {/* Summary KPI Cards */}
      <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <SpotlightCard variant="subtle" className="p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
              Projects
            </span>
            <FolderKanban className="h-5 w-5 text-violet-600" aria-hidden="true" />
          </div>
          <strong className="mt-3 block text-3xl font-extrabold text-[#1B1330]">
            {projects.length}
          </strong>
          <span className="text-xs text-[#6E648A]">
            Synced with Home &amp; Projects pages
          </span>
        </SpotlightCard>

        <SpotlightCard variant="subtle" className="p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
              Weekly Reports
            </span>
            <FileText className="h-5 w-5 text-violet-600" aria-hidden="true" />
          </div>
          <strong className="mt-3 block text-3xl font-extrabold text-[#1B1330]">
            {reports.length}
          </strong>
          <span className="text-xs text-[#6E648A]">
            Published engineering devlogs
          </span>
        </SpotlightCard>

        <SpotlightCard variant="subtle" className="p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Session Status
            </span>
            <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          </div>
          <strong className="mt-3 block text-xl font-extrabold text-[#1B1330]">
            Owner Verified
          </strong>
          <span className="text-xs text-[#6E648A]">
            CRUD hidden from public viewers
          </span>
        </SpotlightCard>
      </section>

      {/* Tab Navigation */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Admin sections"
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-violet-200/80 bg-white/85 p-1.5 shadow-sm backdrop-blur-md"
        >
          {(
            [
              { id: "projects", label: "Projects Manager", icon: FolderKanban },
              { id: "reports", label: "Reports Manager", icon: FileText },
              { id: "security", label: "Security & Backup", icon: KeyRound },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={
                  active
                    ? "inline-flex items-center gap-2 rounded-full bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-500/25 transition-all sm:text-sm"
                    : "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#5B5275] transition-all hover:bg-violet-50 hover:text-violet-700 sm:text-sm"
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "projects" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Restore default projects list?")) {
                  resetProjects();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#5B5275] transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Defaults
            </button>
            <Button onClick={openCreateProject} className="px-5 py-2 text-xs sm:text-sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Project
            </Button>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Restore default engineering reports?")) {
                  resetReports();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#5B5275] transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Defaults
            </button>
            <Button onClick={openCreateReport} className="px-5 py-2 text-xs sm:text-sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              New Report
            </Button>
          </div>
        )}
      </div>

      {/* TAB 1: PROJECTS MANAGER */}
      {activeTab === "projects" && (
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <SpotlightCard
              key={project.id}
              variant="subtle"
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-extrabold text-[#1B1330]">
                    {project.title}
                  </h2>
                  <Badge variant="outline">{project.badge}</Badge>
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#5B5275]">
                  {project.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => openEditProject(project)}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(`Delete project "${project.title}"?`)) {
                      deleteProject(project.id);
                    }
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </Button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}

      {/* TAB 2: REPORTS MANAGER */}
      {activeTab === "reports" && (
        <div className="flex flex-col gap-4">
          {reports.map((report) => (
            <SpotlightCard
              key={report.id}
              variant="subtle"
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-violet-200/80 bg-violet-50 px-3 py-0.5 font-mono text-xs font-semibold text-violet-600">
                    // {report.date}
                  </span>
                  <span className="font-mono text-xs text-[#6E648A]">
                    {estimateReadTime(report.body)}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-extrabold text-[#1B1330]">
                  {report.title}
                </h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {report.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => openEditReport(report)}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(`Delete report "${report.title}"?`)) {
                      deleteReport(report.id);
                    }
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </Button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}

      {/* TAB 3: SECURITY & BACKUP */}
      {activeTab === "security" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SpotlightCard className="p-7">
            <Badge>// Change Password</Badge>
            <h2 className="mt-3 text-xl font-extrabold text-[#1B1330]">
              Update Admin Credentials
            </h2>
            <p className="mt-1 text-sm text-[#5B5275]">
              Updates the SHA-256 hashed password for{" "}
              <span className="font-mono text-violet-700">
                {adminUser?.email}
              </span>
              .
            </p>

            {pwError && (
              <div
                role="alert"
                className="mt-4 rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs font-semibold text-red-700"
              >
                {pwError}
              </div>
            )}

            <form
              onSubmit={handlePasswordChange}
              className="mt-5 flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="current-pw"
                  className="text-xs font-bold text-[#5B5275]"
                >
                  Current Password
                </label>
                <input
                  id="current-pw"
                  type="password"
                  required
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  className={INPUT_CLS}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="new-pw"
                  className="text-xs font-bold text-[#5B5275]"
                >
                  New Password (min 8 characters)
                </label>
                <input
                  id="new-pw"
                  type="password"
                  required
                  minLength={8}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  className={INPUT_CLS}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="confirm-pw"
                  className="text-xs font-bold text-[#5B5275]"
                >
                  Confirm New Password
                </label>
                <input
                  id="confirm-pw"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  className={INPUT_CLS}
                />
              </div>

              <Button type="submit" disabled={pwSaving} className="mt-2 w-max">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                {pwSaving ? "Saving..." : "Update Password"}
              </Button>
            </form>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-7">
            <div>
              <Badge>// Data Portability</Badge>
              <h2 className="mt-3 text-xl font-extrabold text-[#1B1330]">
                Export Portfolio Backup
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5275]">
                Download a JSON snapshot of all your current projects and weekly
                engineering reports stored in this browser.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-violet-100 pt-5">
              <Button type="button" variant="outline" onClick={handleExportBackup}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download JSON Backup
              </Button>
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* Project Modal */}
      <Modal
        open={projModalOpen}
        onClose={() => setProjModalOpen(false)}
        title={editingProj ? "Edit Project" : "Add New Project"}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="px-4 py-2 text-sm"
              onClick={() => setProjModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="admin-project-form"
              size="sm"
              className="px-5 py-2 text-sm"
            >
              {editingProj ? "Save Changes" : "Create Project"}
            </Button>
          </>
        }
      >
        <form
          id="admin-project-form"
          onSubmit={handleProjectSubmit}
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-proj-title" className="text-xs font-bold text-[#5B5275]">
                Project Title
              </label>
              <input
                id="adm-proj-title"
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g. TaskFlow Pro"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-proj-mockup" className="text-xs font-bold text-[#5B5275]">
                Preview Mark
              </label>
              <input
                id="adm-proj-mockup"
                type="text"
                maxLength={10}
                value={projMockup}
                onChange={(e) => setProjMockup(e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g. Task."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-proj-badge" className="text-xs font-bold text-[#5B5275]">
                Category Badge
              </label>
              <input
                id="adm-proj-badge"
                type="text"
                required
                value={projBadge}
                onChange={(e) => setProjBadge(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-proj-url" className="text-xs font-bold text-[#5B5275]">
                Source Code URL
              </label>
              <input
                id="adm-proj-url"
                type="url"
                required
                value={projUrl}
                onChange={(e) => setProjUrl(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-[#5B5275]">
              Filter Categories
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { value: "web", label: "Full-Stack Web" },
                  { value: "mobile", label: "Native Mobile" },
                  { value: "ai", label: "AI / ML" },
                ] as const
              ).map((cat) => (
                <label
                  key={cat.value}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275]"
                >
                  <input
                    type="checkbox"
                    checked={projCats.includes(cat.value)}
                    onChange={() => toggleProjCat(cat.value)}
                    className="accent-violet-600"
                  />
                  {cat.label}
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="adm-proj-desc" className="text-xs font-bold text-[#5B5275]">
              Description
            </label>
            <textarea
              id="adm-proj-desc"
              rows={3}
              required
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              className={INPUT_CLS}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="adm-proj-tags" className="text-xs font-bold text-[#5B5275]">
              Tech Stack Tags (comma-separated)
            </label>
            <input
              id="adm-proj-tags"
              type="text"
              value={projTags}
              onChange={(e) => setProjTags(e.target.value)}
              className={INPUT_CLS}
            />
          </div>
        </form>
      </Modal>

      {/* Report Modal */}
      <Modal
        open={repModalOpen}
        onClose={() => setRepModalOpen(false)}
        title={editingRep ? "Edit Report" : "Create New Report"}
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="px-4 py-2 text-sm"
              onClick={() => setRepModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="admin-report-form"
              size="sm"
              className="px-5 py-2 text-sm"
            >
              {editingRep ? "Save Changes" : "Publish Report"}
            </Button>
          </>
        }
      >
        <form
          id="admin-report-form"
          onSubmit={handleReportSubmit}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="adm-rep-title" className="text-xs font-bold text-[#5B5275]">
              Report Title
            </label>
            <input
              id="adm-rep-title"
              type="text"
              required
              value={repTitle}
              onChange={(e) => setRepTitle(e.target.value)}
              className={INPUT_CLS}
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-rep-date" className="text-xs font-bold text-[#5B5275]">
                Date Label
              </label>
              <input
                id="adm-rep-date"
                type="text"
                required
                value={repDate}
                onChange={(e) => setRepDate(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-rep-tags" className="text-xs font-bold text-[#5B5275]">
                Tags (comma-separated)
              </label>
              <input
                id="adm-rep-tags"
                type="text"
                value={repTags}
                onChange={(e) => setRepTags(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="adm-rep-body" className="text-xs font-bold text-[#5B5275]">
              Report Content
            </label>
            <textarea
              id="adm-rep-body"
              rows={8}
              required
              value={repBody}
              onChange={(e) => setRepBody(e.target.value)}
              className={INPUT_CLS}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
