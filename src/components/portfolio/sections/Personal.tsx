import { profile, skillGroups } from "../data";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import { Facts, Section } from "../ui";

const mailto = `mailto:${profile.email}`;

export function Person() {
  return (
    <Section
      id="person"
      icon="heart"
      title="A little more about me."
      intro="The quick facts, languages and things that interest me."
    >
      <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
        <div className="glass tone cap rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center gap-5">
            <div
              data-testid="avatar-placeholder"
              role="img"
              aria-label="Portfolio profile image placeholder"
              className="relative grid size-24 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-neon)] p-[2px] shadow-[var(--shadow-neon)]"
            >
              <div className="grid size-full place-items-center rounded-full bg-background">
                <svg
                  viewBox="0 0 64 64"
                  className="size-3/5 text-muted-foreground"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="24" r="11" fill="currentColor" opacity=".5" />
                  <path d="M10 58c3-12 12-18 22-18s19 6 22 18" fill="currentColor" opacity=".35" />
                </svg>
              </div>
              <span className="absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full border border-border bg-popover">
                <Logo className="size-6" />
              </span>
            </div>
            <div>
              <h3 className="font-display text-4xl font-extrabold">{profile.name}</h3>
              <p className="mt-1 text-lg text-muted-foreground">{profile.role}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{profile.bio}</p>
          <h4 className="mb-3 mt-6 font-display font-bold">Interests</h4>
          <ul className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass tone cap rounded-3xl p-7 text-sm text-muted-foreground">
          <h3 className="mb-5 font-display text-xl font-bold text-foreground">Quick details</h3>
          <Facts
            items={[
              ["Display name", profile.name],
              ["Role", profile.role],
              ["Current focus", "Pursuing B.A. and building projects"],
              ["Languages", profile.languages.join(", ")],
              [
                "Email",
                <a key="email" className="break-all text-primary hover:underline" href={mailto}>
                  {profile.email}
                </a>,
              ],
            ]}
          />
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      icon="tool"
      title="What I work with."
      intro="Work strengths, project building and everyday digital skills."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group, i) => (
          <div key={group.title} className="glass tone cap rounded-3xl p-6">
            <span className="card-icon mb-4">
              <Icon name={(["about", "spark", "globe"] as const)[i % 3]!} />
            </span>
            <h3 className="font-display text-xl font-bold">{group.title}</h3>
            <ul className="mt-5 space-y-5">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-row">
                  <h4 className="font-semibold">{skill.name}</h4>
                  {skill.desc && <p className="mt-1 text-sm text-muted-foreground">{skill.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
