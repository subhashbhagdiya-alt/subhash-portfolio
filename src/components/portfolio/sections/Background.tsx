import {
  aboutIntro,
  aboutTopics,
  certificates,
  experience,
  journey,
  qualifications,
} from "../data";
import { Bullets, ExpandableCard, Facts, Section } from "../ui";

export function About() {
  return (
    <Section
      id="about"
      icon="about"
      title="A student building with curiosity."
      intro="What I enjoy, what I’m making and where I want to go."
    >
      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{aboutIntro}</p>
      <div className="grid gap-5 md:grid-cols-3">
        {aboutTopics.map((topic, i) => (
          <ExpandableCard
            key={topic.title}
            icon={(["heart", "rocket", "spark"] as const)[i % 3]}
            title={topic.title}
            subtitle={topic.hint}
          >
            <Bullets items={topic.points} />
          </ExpandableCard>
        ))}
      </div>
    </Section>
  );
}

export function Qualifications() {
  return (
    <Section
      id="qualification"
      icon="cap"
      title="Education and training."
      intro="School, college, vocational training and time on the job."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {qualifications.map((q) => (
          <ExpandableCard
            key={q.id}
            icon={q.type.startsWith("Vocational") ? "tool" : q.type === "Degree" ? "cap" : "book"}
            kicker={q.status ? `${q.type}, ${q.status.toLowerCase()}` : q.type}
            title={q.title}
            subtitle={q.course}
          >
            <Facts
              items={[
                ["Institute", q.institute],
                ["Course", q.course],
                ["Type", q.type],
                ["Status", q.status],
                ["Year", q.year],
              ]}
            />
            {q.details && (
              <div className="mt-4">
                <Bullets items={q.details} />
              </div>
            )}
          </ExpandableCard>
        ))}
      </div>
      <h3 className="mb-5 mt-12 font-display text-2xl font-bold">Work experience</h3>
      <div className="grid gap-5 md:grid-cols-2">
        {experience.map((job) => (
          <ExpandableCard
            key={job.id}
            icon="tool"
            kicker={job.duration}
            title={job.role}
            subtitle={job.company}
          >
            <Bullets items={job.duties} />
          </ExpandableCard>
        ))}
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-h" className="mx-auto max-w-6xl px-5 py-8">
      <h2 id="journey-h" className="mb-6 font-display text-2xl font-bold">
        My journey so far
      </h2>
      <ol className="relative space-y-6 border-l border-border pl-8">
        {journey.map((step) => (
          <li key={step.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[41px] top-1.5 size-4 rounded-full border-2 border-primary bg-background shadow-[var(--shadow-neon)]"
            />
            <p className="text-sm text-primary">{step.stage}</p>
            <h3 className="font-display text-lg font-bold">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Certificates() {
  return (
    <Section
      id="certificates"
      icon="badge"
      title="Certificates."
      intro="Online courses I have certificates for."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((c) => (
          <ExpandableCard key={c.id} icon="badge" kicker={c.issuer} title={c.title}>
            <Facts
              items={[
                ["Issued through", c.issuer],
                ["Course", c.title],
                ["Completed on", c.completedOn],
                ["Certificate ID", c.certificateId],
              ]}
            />
            {c.verifyUrl && (
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-primary underline"
              >
                Verify certificate
              </a>
            )}
          </ExpandableCard>
        ))}
      </div>
    </Section>
  );
}
