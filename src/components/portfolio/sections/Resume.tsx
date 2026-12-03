import { certificates, experience, profile, qualifications, skillGroups } from "../data";

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-primary">Professional profile</p>
          <h2 id="resume-title" className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Resume</h2>
          <p className="mt-2 text-sm text-muted-foreground">A concise, factual overview of education, experience and skills.</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="resume-print-button rounded-full bg-[image:var(--gradient-neon)] px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
        >
          Save resume as PDF
        </button>
      </div>

      <article className="resume-sheet glass tone cap rounded-3xl p-6 sm:p-9">
        <header className="resume-header border-b border-border pb-5">
          <h3 className="font-display text-3xl font-extrabold">{profile.name}</h3>
          <p className="mt-1 text-base font-semibold">{profile.role}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <a className="break-all underline" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="underline" href={profile.socialLinks[0]!.url} target="_blank" rel="noreferrer">GitHub profile</a>
          </div>
        </header>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Professional Summary</h4>
          <p className="mt-2 text-sm leading-relaxed">{profile.summary}</p>
        </section>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Work Experience</h4>
          {experience.map((job) => (
            <div key={job.id} className="mt-3">
              <div className="flex flex-wrap justify-between gap-2">
                <h5 className="font-bold">{job.role}</h5>
                <span className="text-sm text-muted-foreground">Previous role</span>
              </div>
              <p className="text-sm text-muted-foreground">{job.company}</p>
              <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm sm:grid-cols-2">
                {job.duties.map((duty) => <li key={duty}>{duty}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Education & Training</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {qualifications.map((item) => (
              <div key={item.id} className="resume-entry">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.course}</p>
                <p className="text-xs text-muted-foreground">{[item.status, item.year].filter(Boolean).join(" · ") || item.type}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Technical Skills</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="resume-entry">
                <h5 className="font-semibold">{group.title}</h5>
                <ul className="mt-1 list-disc pl-5 text-sm">
                  {group.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Certificates</h4>
          <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
            {certificates.map((item) => <li key={item.id}>{item.title} — {item.issuer}</li>)}
          </ul>
        </section>

        <section className="resume-block mt-6">
          <h4 className="resume-heading">Additional Information</h4>
          <p className="mt-2 text-sm">Languages: {profile.languages.join(", ")}</p>
          <p className="mt-1 text-sm">Interests: {profile.interests.join(", ")}</p>
        </section>
      </article>
      <p className="mt-3 text-xs text-muted-foreground">Tap “Save resume as PDF”, then choose “Save as PDF” in your browser’s print options. Dates and details are shown only where verified.</p>
    </section>
  );
}
