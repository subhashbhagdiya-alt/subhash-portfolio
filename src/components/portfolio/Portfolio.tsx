import { useEffect, useMemo, useRef, useState } from "react";
import { SeasonBackground } from "./SeasonBackground";
import { Mascot } from "./Mascot";
import { projects, skills, type Category, type Project } from "./data";
import { seasonForMonth, type Season, type SeasonChoice } from "@/lib/season";

const NAV = [["About", "about"], ["Qualification", "qualification"], ["Certificates", "certificates"], ["Projects", "projects"], ["Person", "person"], ["Skills", "skills"], ["Contact", "contact"]] as const;
const FILTERS: ("All" | Category)[] = ["All", "AI", "Web", "App", "Education", "Gaming"];
const SEASONS: { id: SeasonChoice; label: string; icon: string }[] = [
  { id: "auto", label: "Auto", icon: "◎" }, { id: "summer", label: "Summer", icon: "☀" },
  { id: "winter", label: "Winter", icon: "❄" }, { id: "rain", label: "Rain", icon: "☂" },
];
const toneClass: Record<Project["tone"], string> = {
  live: "text-live border-live/40 bg-live/10", progress: "text-progress border-progress/40 bg-progress/10",
  pending: "text-pending border-pending/40 bg-pending/10", planning: "text-planning border-planning/40 bg-planning/10",
  soon: "text-soon border-soon/40 bg-soon/10",
};

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient></defs>
      <path className="logo-stroke" d="M44 18c-3-3-7-4-12-4-7 0-12 4-12 9 0 12 24 6 24 19 0 5-5 8-12 8-5 0-9-1-12-4" fill="none" stroke="url(#lg)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Badge({ p }: { p: Project }) {
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${toneClass[p.tone]}`}><span className="size-1.5 rounded-full bg-current" />{p.status}</span>;
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="reveal mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      <h2 id={`${id}-h`} className="mb-10 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

export function Portfolio() {
  const [choice, setChoice] = useState<SeasonChoice>("auto");
  const [reduced, setReduced] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [menu, setMenu] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [autoSeason, setAutoSeason] = useState<Season>("winter");
  const [contactSending, setContactSending] = useState(false);
  const [contactStatus, setContactStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleContactSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") ?? "").trim()) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      setContactStatus({ type: "error", message: "Contact form is temporarily unavailable. Please email directly." });
      return;
    }

    setContactSending(true);
    setContactStatus(null);
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error("Contact submission failed");
      form.reset();
      setContactStatus({ type: "success", message: "Message sent successfully. Thank you for reaching out!" });
    } catch {
      setContactStatus({ type: "error", message: "Message could not be sent. Please try again or email directly." });
    } finally {
      setContactSending(false);
    }
  }

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setAutoSeason(seasonForMonth(new Date().getMonth()));
    const saved = localStorage.getItem("season");
    if (saved === "auto" || saved === "summer" || saved === "winter" || saved === "rain") setChoice(saved);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { mq.removeEventListener("change", onMq); window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    const d = dialog.current; if (!d) return;
    if (open && !d.open) d.showModal(); else if (!open && d.open) d.close();
  }, [open]);

  const season: Season = choice === "auto" ? autoSeason : choice;
  const pick = (c: SeasonChoice) => { setChoice(c); localStorage.setItem("season", c); };
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);

  const seasonPicker = (
    <div role="radiogroup" aria-label="Background season" className="glass flex rounded-full p-1">
      {SEASONS.map((s) => (
        <button key={s.id} role="radio" aria-checked={choice === s.id} onClick={() => pick(s.id)} title={s.id === "auto" ? `Auto (${autoSeason})` : s.label}
          className={`rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring ${choice === s.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
          <span aria-hidden="true">{s.icon}</span><span className="ml-1 hidden sm:inline">{s.label}</span><span className="sr-only sm:hidden">{s.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="relative min-h-screen text-foreground">
      <a href="#main" className="sr-only z-50 rounded bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <SeasonBackground season={season} reduced={reduced} />
      <Mascot reduced={reduced} season={season} />

      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <nav aria-label="Main" className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
          <a href="#top" className="flex shrink-0 items-center gap-2 font-display font-bold"><Logo className="size-8" /><span>Baby</span></a>
          <ul className="hidden gap-6 text-sm text-muted-foreground lg:flex">
            {NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} className="transition-colors hover:text-foreground">{l}</a></li>)}
          </ul>
          <div className="flex items-center gap-2">
            {seasonPicker}
            <button className="glass rounded-xl px-3 py-2 lg:hidden" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}>
              <span className="sr-only">Menu</span><span aria-hidden="true">{menu ? "✕" : "☰"}</span>
            </button>
          </div>
        </nav>
        {menu && (
          <ul id="mobile-nav" className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-2 lg:hidden">
            {NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setMenu(false)} className="block rounded-xl px-4 py-3 hover:bg-secondary">{l}</a></li>)}
          </ul>
        )}
      </header>

      <main id="main">
        <section id="top" className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-32">
          <div className="floaty mb-8 flex w-fit items-center gap-4">
            <div data-testid="avatar-placeholder" role="img" aria-label="Portfolio profile image placeholder" className="relative grid size-24 place-items-center rounded-full bg-[image:var(--gradient-neon)] p-[2px] shadow-[var(--shadow-neon)] sm:size-28">
              <div className="grid size-full place-items-center rounded-full bg-background">
                <svg viewBox="0 0 64 64" className="size-3/5 text-muted-foreground" aria-hidden="true"><circle cx="32" cy="24" r="11" fill="currentColor" opacity=".5" /><path d="M10 58c3-12 12-18 22-18s19 6 22 18" fill="currentColor" opacity=".35" /></svg>
              </div>
              <span className="glass absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full"><Logo className="size-6" /></span>
            </div>
          </div>
          <p className="rise mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">Hello, I’m Baby 👋</p>
          <h1 className="rise font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl" style={{ animationDelay: ".15s" }}>
            I turn ideas into <span className="text-neon">digital projects</span>.
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl" style={{ animationDelay: ".3s" }}>Building Ideas Into Digital Experiences — a student and aspiring creator exploring AI, web and app projects.</p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: ".45s" }}>
            <a href="#projects" className="rounded-full bg-[image:var(--gradient-neon)] px-7 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-105">View Projects</a>
            <a href="#about" className="glass rounded-full px-7 py-3.5 font-semibold transition-colors hover:bg-secondary">About Me</a>
          </div>
        </section>

        <Section id="about" eyebrow="About" title="A student building with curiosity.">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="glass rounded-3xl p-7 md:col-span-2">
              <p className="text-lg leading-relaxed text-muted-foreground">I'm a student and aspiring creator who enjoys turning ideas into websites, apps and AI-powered tools. I trained in <strong className="text-foreground">ITI MRAC</strong> (Mechanic Refrigeration & Air Conditioning), completed <strong className="text-foreground">Tata Strive TSEC</strong> training, and keep learning digital skills through LinkedIn Learning.</p>
            </div>
            <div className="glass rounded-3xl p-7">
              <h3 className="mb-4 font-display text-lg font-bold">LinkedIn Learning certificates</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2"><span className="text-primary">✦</span>Working with Computers and Devices</li>
                <li className="flex gap-2"><span className="text-primary">✦</span>Working and Collaborating Online</li>
              </ul>
            </div>
          </div>
        </Section>


        <Section id="qualification" eyebrow="Qualification" title="Education & professional training.">
          <div className="grid gap-5 md:grid-cols-2">
            <details className="glass group rounded-3xl p-6 open:shadow-[var(--shadow-neon)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <div><p className="text-xs uppercase tracking-widest text-primary">Vocational qualification</p><h3 className="mt-2 font-display text-2xl font-bold">ITI — MRAC</h3><p className="mt-1 text-sm text-muted-foreground">Mechanic Refrigeration & Air Conditioning</p></div>
                <span className="text-2xl text-primary transition-transform group-open:rotate-45">＋</span>
              </summary>
              <div className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                <p>Trade-focused technical education covering refrigeration and air-conditioning systems, their components, servicing concepts and practical fundamentals.</p>
                <p className="mt-3 text-xs">Completion year and institute details have not been provided yet.</p>
              </div>
            </details>
            <details className="glass group rounded-3xl p-6 open:shadow-[var(--shadow-neon)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <div><p className="text-xs uppercase tracking-widest text-primary">Skill development</p><h3 className="mt-2 font-display text-2xl font-bold">Tata Strive — TSEC</h3><p className="mt-1 text-sm text-muted-foreground">Skill Development Training</p></div>
                <span className="text-2xl text-primary transition-transform group-open:rotate-45">＋</span>
              </summary>
              <div className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                <p>Skill-development training through the Tata Strive TSEC programme.</p>
                <p className="mt-3 text-xs">Training dates and detailed module list have not been provided yet.</p>
              </div>
            </details>
          </div>
        </Section>

        <Section id="certificates" eyebrow="Certificates" title="Courses & learning records.">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["Working with Computers and Devices", "LinkedIn Learning", "Digital confidence, computer fundamentals and working effectively with devices."],
              ["Working and Collaborating Online", "LinkedIn Learning", "Online collaboration and productive ways of working with people and digital tools."],
            ].map(([name, issuer, description]) => (
              <details key={name} className="glass group rounded-3xl p-6 open:shadow-[var(--shadow-neon)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <div><p className="text-xs uppercase tracking-widest text-primary">{issuer}</p><h3 className="mt-2 font-display text-xl font-bold">{name}</h3><p className="mt-1 text-sm text-muted-foreground">Learning certificate</p></div>
                  <span className="text-2xl text-primary transition-transform group-open:rotate-45">＋</span>
                </summary>
                <div className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>{description}</p>
                  <p className="mt-3 text-xs">Certificate ID, issue date and public credential link are not on file yet.</p>
                </div>
              </details>
            ))}
          </div>
        </Section>

        <Section id="person" eyebrow="Personal profile" title="A little more about me.">
          <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
            <div className="glass rounded-3xl p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Profile</p>
              <h3 className="mt-3 font-display text-4xl font-extrabold">Baby</h3>
              <p className="mt-2 text-lg text-muted-foreground">Student · Aspiring digital creator</p>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">I enjoy learning new skills and turning practical ideas into useful digital experiences. My interests include AI-powered tools, websites, apps, education and creative technology.</p>
            </div>
            <div className="glass rounded-3xl p-7">
              <h3 className="font-display text-xl font-bold">Quick details</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div><dt className="text-muted-foreground">Name</dt><dd className="mt-1 font-semibold">Baby</dd></div>
                <div><dt className="text-muted-foreground">Current focus</dt><dd className="mt-1 font-semibold">Learning & building projects</dd></div>
                <div><dt className="text-muted-foreground">Email</dt><dd className="mt-1 break-all font-semibold"><a className="text-primary hover:underline" href="mailto:subhash14551221@gmail.com">subhash14551221@gmail.com</a></dd></div>
                <div><dt className="text-muted-foreground">Interests</dt><dd className="mt-1 font-semibold">AI · Web · Apps · Education</dd></div>
              </dl>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="What I work with.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <li key={s.name} className="glass group rounded-3xl p-6 transition-transform hover:-translate-y-1">
                <span className="font-display text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Things I'm building.">
          <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{f}</button>
            ))}
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.id}>
                <button onClick={() => setOpen(p)} className="glass group flex h-full w-full flex-col rounded-3xl p-6 text-left transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-neon)] focus-visible:outline-2 focus-visible:outline-ring">
                  <Badge p={p} />
                  <h3 className="mt-4 font-display text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">{p.categories.map((c) => <span key={c} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{c}</span>)}</div>
                  <span className="mt-5 text-sm font-semibold text-primary">View details →</span>
                </button>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="journey" eyebrow="Journey" title="Education & training.">
          <ol className="relative space-y-6 border-l border-border pl-8">
            {[
              ["Education", "Student", "Currently studying while building digital projects."],
              ["Vocational", "ITI — MRAC", "Mechanic Refrigeration & Air Conditioning trade training."],
              ["Training", "Tata Strive — TSEC", "Skill training through the Tata Strive TSEC programme."],
              ["Certificates", "LinkedIn Learning", "Working with Computers and Devices · Working and Collaborating Online."],
              ["Now", "Building projects", "AI, web, app and education projects at different stages."],
            ].map(([k, t, d]) => (
              <li key={t} className="relative">
                <span className="absolute -left-[41px] top-2 size-4 rounded-full border-2 border-primary bg-background shadow-[var(--shadow-neon)]" />
                <div className="glass rounded-2xl p-5"><p className="text-xs uppercase tracking-widest text-primary">{k}</p><h3 className="mt-1 font-display text-xl font-bold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's connect.">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <form onSubmit={handleContactSubmit} className="glass rounded-3xl p-7 sm:p-10">
              <p className="mb-6 max-w-xl text-lg text-muted-foreground">Have an idea, a question or a project to talk about? Send me a message.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">Your name
                  <input name="name" required minLength={2} maxLength={80} autoComplete="name" className="rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:border-primary" placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm font-medium">Email address
                  <input name="email" type="email" required maxLength={254} autoComplete="email" className="rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:border-primary" placeholder="you@example.com" />
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-medium">Message
                <textarea name="message" required minLength={10} maxLength={3000} rows={5} className="resize-y rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:border-primary" placeholder="Write your message..." />
              </label>
              <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] h-px w-px overflow-hidden">
                <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <button type="submit" disabled={contactSending} className="mt-5 rounded-full bg-[image:var(--gradient-neon)] px-7 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-neon)] disabled:cursor-not-allowed disabled:opacity-60">
                {contactSending ? "Sending..." : "Send message"}
              </button>
              {contactStatus && <p role="status" aria-live="polite" className={`mt-4 text-sm ${contactStatus.type === "success" ? "text-live" : "text-destructive"}`}>{contactStatus.message}</p>}
            </form>
            <div className="glass rounded-3xl p-7 sm:p-9">
              <h3 className="font-display text-xl font-bold">Other ways to connect</h3>
              <div className="mt-5 rounded-2xl border border-primary/40 bg-primary/5 p-5">
                <p className="text-sm font-semibold">Email</p>
                <a href="mailto:subhash14551221@gmail.com" className="mt-1 block break-all text-sm text-primary hover:underline">subhash14551221@gmail.com</a>
              </div>
              {["LinkedIn", "GitHub"].map((c) => (
                <div key={c} className="mt-4 rounded-2xl border border-dashed border-border p-5"><p className="text-sm font-semibold">{c}</p><p className="mt-1 text-sm text-muted-foreground">Coming soon</p></div>
              ))}
              <p className="mt-5 text-xs text-muted-foreground">Your message is stored securely and is not publicly readable.</p>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2"><Logo className="size-6" /><span>Baby | Digital Portfolio</span></div>
          <p>Building Ideas Into Digital Experiences · © {new Date().getFullYear()}</p>
        </div>
      </footer>

      <a href="#top" aria-label="Back to top" className={`glass fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full transition-all ${showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>↑</a>

      <dialog ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === dialog.current && setOpen(null)} aria-labelledby="modal-title"
        className="m-auto w-[min(92vw,40rem)] rounded-3xl border border-border bg-popover p-0 text-popover-foreground backdrop:bg-background/70 backdrop:backdrop-blur-sm">
        {open && (
          <div className="p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4"><Badge p={open} /><button onClick={() => setOpen(null)} className="rounded-full px-3 py-1 text-muted-foreground hover:bg-secondary" aria-label="Close">✕</button></div>
            <h3 id="modal-title" className="mt-4 font-display text-3xl font-bold">{open.title}</h3>
            <p className="mt-3 text-muted-foreground">{open.summary}</p>
            <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary">Details</h4>
            <ul className="mt-3 space-y-2 text-sm">{open.details.map((d) => <li key={d} className="flex gap-2"><span className="text-primary">▸</span>{d}</li>)}</ul>
            <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary">Focus</h4>
            <div className="mt-3 flex flex-wrap gap-1.5">{open.stack.map((s) => <span key={s} className="rounded-md bg-secondary px-2 py-1 text-xs">{s}</span>)}</div>
          </div>
        )}
      </dialog>
    </div>
  );
}