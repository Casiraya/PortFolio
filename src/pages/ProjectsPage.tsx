import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Plus, RotateCcw, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  PREVIEW_GRADIENTS,
  safeUrl,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Full-Stack Web" },
  { id: "mobile", label: "Native Mobile" },
  { id: "ai", label: "AI / ML" },
];

const INPUT_CLS =
  "w-full rounded-xl border border-violet-200/80 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#1B1330] placeholder-[#6E648A] transition-all duration-200 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-400/20";

export function ProjectsPage() {
  const { isAdmin } = useAuth();
  const { projects, addOrUpdateProject, deleteProject, resetProjects } =
    usePortfolio();

  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProjectItem | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [mockup, setMockup] = useState("");
  const [badge, setBadge] = useState("Full-Stack Web");
  const [url, setUrl] = useState("https://github.com/Casiraya");
  const [categories, setCategories] = useState<ProjectCategory[]>(["web"]);
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  useEffect(() => {
    document.title = "Projects — Kevin Casiraya";
  }, []);

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        activeFilter === "all" || p.categories.includes(activeFilter);
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.badge} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeFilter, searchQuery]);

  const openCreateModal = () => {
    setEditing(null);
    setTitle("");
    setMockup("");
    setBadge("Full-Stack Web");
    setUrl("https://github.com/Casiraya");
    setCategories(["web"]);
    setDescription("");
    setTagsInput("");
    setModalOpen(true);
  };

  const openEditModal = (project: ProjectItem) => {
    setEditing(project);
    setTitle(project.title);
    setMockup(project.mockup);
    setBadge(project.badge);
    setUrl(project.url);
    setCategories(project.categories.length ? project.categories : ["web"]);
    setDescription(project.description);
    setTagsInput(project.tags.join(", "));
    setModalOpen(true);
  };

  const toggleCategory = (cat: ProjectCategory) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ProjectItem = {
      id: editing?.id || `proj-${Date.now()}`,
      title: cleanTitle,
      mockup: mockup.trim() || `${cleanTitle.slice(0, 5)}.`,
      badge: badge.trim() || "Project",
      categories: categories.length ? categories : ["web"],
      variant: editing?.variant ?? projects.length % PREVIEW_GRADIENTS.length,
      description: description.trim(),
      tags: parsedTags.length ? parsedTags : ["Web"],
      url: safeUrl(url),
    };

    addOrUpdateProject(payload, Boolean(editing));
    setModalOpen(false);
  };

  const handleDelete = (project: ProjectItem) => {
    if (!window.confirm(`Delete project "${project.title}"?`)) return;
    deleteProject(project.id);
  };

  const handleReset = () => {
    if (
      !window.confirm(
        "Restore default projects list? Any custom changes will be reset."
      )
    )
      return;
    resetProjects();
    setActiveFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="animate-card-in mx-auto max-w-3xl py-8 text-center sm:py-12">
        <Badge className="px-3.5 py-1">// Deployed Logic</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
          Selected{" "}
          <span className="font-serif font-normal italic text-violet-600">
            projects
          </span>{" "}
          &amp; builds.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5B5275] sm:text-lg">
          Explore full-stack web systems, native Android applications, and
          machine learning tools with open source repositories.
        </p>
      </section>

      {/* Filter & Search Toolbar */}
      <SpotlightCard
        variant="subtle"
        spotlightSize={440}
        className="animate-card-in mb-9 flex flex-col gap-4 bg-white/85 p-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={
                  isActive
                    ? "rounded-full border border-violet-600 bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 sm:text-sm"
                    : "rounded-full border border-violet-200/80 bg-white px-4 py-2 text-xs font-semibold text-[#5B5275] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-700 sm:text-sm"
                }
              >
                {f.label}
              </button>
            );
          })}
          <Badge className="ml-1 normal-case tracking-normal">
            {visibleProjects.length}{" "}
            {visibleProjects.length === 1 ? "build" : "builds"}
          </Badge>
        </div>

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
              aria-label="Search projects"
              placeholder="Search stack or title..."
              className="w-full rounded-full border border-violet-200/80 bg-[#FAF8FF] py-2 pl-9 pr-4 text-xs text-[#1B1330] placeholder-[#6E648A] transition-all focus:border-violet-500 focus:bg-white focus:outline-none sm:text-sm"
            />
          </div>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={handleReset}
                title="Restore default projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#5B5275] transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>

              <Button onClick={openCreateModal} className="px-5 py-2 text-xs sm:text-sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Project
              </Button>
            </>
          )}
        </div>
      </SpotlightCard>

      {/* Projects Grid */}
      {visibleProjects.length === 0 ? (
        <div className="animate-card-in mb-14 rounded-3xl border border-dashed border-violet-300 bg-white/85 px-8 py-14 text-center shadow-sm backdrop-blur-sm">
          <h2 className="text-xl font-extrabold text-[#1B1330]">
            No projects in this view
          </h2>
          <p className="mt-2 mb-6 text-sm text-[#5B5275]">
            {isAdmin
              ? "Add a new project, clear your search, or switch categories to browse your builds."
              : "Try clearing your search or switching categories to browse deployed builds."}
          </p>
          {isAdmin && (
            <Button onClick={openCreateModal}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Project
            </Button>
          )}
        </div>
      ) : (
        <section
          className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visibleProjects.map((project, idx) => {
            const grad =
              PREVIEW_GRADIENTS[
                (project.variant ?? idx) % PREVIEW_GRADIENTS.length
              ];
            const cleanUrl = safeUrl(project.url);

            return (
              <SpotlightCard
                as="article"
                key={project.id}
                style={{ animationDelay: `${Math.min(idx * 65, 320)}ms` }}
                className="animate-card-in group flex flex-col hover:-translate-y-1.5"
              >
                <div
                  className={`relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br ${grad} p-6`}
                >
                  <Badge variant="glass" className="self-start">
                    {project.badge || "Project"}
                  </Badge>
                  <div className="text-4xl font-extrabold tracking-tighter text-violet-900/20 transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:text-violet-900/35">
                    {project.mockup || project.title.slice(0, 6)}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <h2 className="text-xl font-extrabold tracking-tight text-[#1B1330]">
                      {project.title}
                    </h2>
                    <a
                      href={cleanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-200/70 bg-violet-50 text-violet-600 transition-all duration-300 group-hover:rotate-45 group-hover:border-violet-600 group-hover:bg-violet-600 group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-[#5B5275]">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-violet-100 pt-4">
                    <a
                      href={cleanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1B1330] transition-all duration-200 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-700"
                    >
                      Source Code
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {isAdmin && (
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => openEditModal(project)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(project)}
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </section>
      )}

      {/* Add / Edit Project Modal (Admin only) */}
      {isAdmin && (
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Project" : "Add New Project"}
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
              form="project-crud-form"
              size="sm"
              className="px-5 py-2 text-sm"
            >
              {editing ? "Save Changes" : "Create Project"}
            </Button>
          </>
        }
      >
        <form
          id="project-crud-form"
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-title" className="text-xs font-bold text-[#5B5275]">
                Project Title
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g. TaskFlow Pro"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-mockup" className="text-xs font-bold text-[#5B5275]">
                Preview Mark
              </label>
              <input
                id="proj-mockup"
                type="text"
                maxLength={10}
                value={mockup}
                onChange={(e) => setMockup(e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g. Task."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-badge" className="text-xs font-bold text-[#5B5275]">
                Category Badge
              </label>
              <input
                id="proj-badge"
                type="text"
                required
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g. Full-Stack Web"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="proj-url" className="text-xs font-bold text-[#5B5275]">
                Source Code URL
              </label>
              <input
                id="proj-url"
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={INPUT_CLS}
                placeholder="https://github.com/..."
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275] transition-colors hover:border-violet-400"
                >
                  <input
                    type="checkbox"
                    checked={categories.includes(cat.value)}
                    onChange={() => toggleCategory(cat.value)}
                    className="accent-violet-600"
                  />
                  {cat.label}
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="proj-desc" className="text-xs font-bold text-[#5B5275]">
              Description
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={INPUT_CLS}
              placeholder="Describe what the project does and its architecture..."
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="proj-tags" className="text-xs font-bold text-[#5B5275]">
              Tech Stack Tags (comma-separated)
            </label>
            <input
              id="proj-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className={INPUT_CLS}
              placeholder="PHP, MySQL, JavaScript"
            />
          </div>
        </form>
      </Modal>
      )}
    </div>
  );
}
