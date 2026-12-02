import { useEffect, useRef, useState } from "react";
import { projects, type Category, type Project } from "../data";
import { Icon, type IconName } from "../Icon";
import { Bullets, Section } from "../ui";

const CATEGORIES: Category[] = ["AI", "Web", "App", "Education", "Gaming"];
/** Only categories that have a project get a filter button. */
const FILTERS: ("All" | Category)[] = [
  "All",
  ...CATEGORIES.filter((category) => projects.some((p) => p.categories.includes(category))),
];

const toneClass: Record<Project["tone"], string> = {
  live: "text-live border-live/40 bg-live/10",
  progress: "text-progress border-progress/40 bg-progress/10",
  pending: "text-pending border-pending/40 bg-pending/10",
  planning: "text-planning border-planning/40 bg-planning/10",
  soon: "text-soon border-soon/40 bg-soon/10",
};

const categoryIcon: Record<Category, IconName> = {
  AI: "spark",
  Web: "globe",
  App: "phone",
  Education: "book",
  Gaming: "game",
};

/** Patterned banner in the colour of the project's status. */
function Cover({ project }: { project: Project }) {
  return (
    <span aria-hidden="true" className={`cover ${toneClass[project.tone]}`}>
      <span className="cover-icon">
        <Icon name={categoryIcon[project.categories[0]!]} className="size-8" />
      </span>
    </span>
  );
}

function Status({ project }: { project: Project }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${toneClass[project.tone]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {project.status}
    </span>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    else if (!project && d.open) d.close();
    document.documentElement.classList.toggle("overflow-hidden", Boolean(project));
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [project]);

  return (
    // Escape closes a modal dialog natively; the click handler covers the backdrop.
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-labelledby="modal-title"
      className="m-auto max-h-[88svh] w-[min(92vw,40rem)] overflow-y-auto rounded-3xl border border-border bg-popover p-0 text-popover-foreground backdrop:bg-background/70 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="p-7 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <Status project={project} />
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-3 py-1 text-muted-foreground hover:bg-secondary"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <h3 id="modal-title" className="mt-4 font-display text-3xl font-bold">
            {project.title}
          </h3>
          <p className="mt-3 text-muted-foreground">{project.summary}</p>
          <h4 className="mb-3 mt-6 font-display font-bold">Features and progress</h4>
          <div className="text-sm">
            <Bullets items={project.details} />
          </div>
          <h4 className="mb-3 mt-6 font-display font-bold">Focus</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="rounded-md bg-secondary px-2 py-1 text-xs">
                {s}
              </span>
            ))}
          </div>
          <h4 className="mb-3 mt-6 font-display font-bold">Links</h4>
          {project.links?.length ? (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No public link added yet.</p>
          )}
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <Section
      id="projects"
      icon="rocket"
      title="Things I’m building."
      intro="Each card shows its real stage. Open one for features and progress."
    >
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              aria-haspopup="dialog"
              className="glass cap flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-neon)]"
            >
              <Cover project={p} />
              <Status project={p} />
              <span className="mt-4 block font-display text-2xl font-bold">{p.title}</span>
              <span className="mt-2 block flex-1 text-sm text-muted-foreground">{p.summary}</span>
              <span className="mt-5 flex flex-wrap gap-1.5">
                {p.categories.map((c) => (
                  <span
                    key={c}
                    className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                  >
                    {c}
                  </span>
                ))}
              </span>
              <span className="mt-5 block text-sm font-semibold text-primary">View details</span>
            </button>
          </li>
        ))}
      </ul>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
