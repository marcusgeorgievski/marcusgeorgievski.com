"use client";
import Link from "next/link";
import { experiences } from "@/data/experience";

const links = [
  { label: "GitHub", href: "https://github.com/marcusgeorgievski" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marcusgeorgievski" },
];

export default function HomePageContent() {
  return (
    <article className="flex flex-col gap-14 text-sm">
      <header>
        <h1 className="text-[15px] font-medium tracking-tight text-foreground">
          Marcus Georgievski
        </h1>
        <p className="text-muted-foreground">Software Engineer</p>
      </header>

      <CardSection label="Experience">
        <ul className="space-y-4">
          {experiences.map((e) => (
            <li key={e.company} className="group">
              <div className="flex items-baseline gap-3">
                <Link
                  href={e.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-medium text-foreground underline-offset-4 decoration-border hover:underline"
                >
                  {e.company}
                </Link>
                <span className="h-px flex-1 translate-y-[-3px] bg-border" />
                <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                  {e.endDate ? (
                    `${e.startDate} – ${e.endDate}`
                  ) : (
                    <span className="text-[#c2380f]">{e.startDate}</span>
                  )}
                </span>
              </div>
              <p className="text-muted-foreground">
                {e.role}
                <span className="text-muted-foreground/60">
                  {" "}
                  · {e.highlight.replace(/\.$/, "")}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </CardSection>

      <CardSection label="Education">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="shrink-0 font-medium text-foreground">
              University of Guelph
            </span>
            <span className="h-px flex-1 translate-y-[-3px] bg-border" />
            <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
              Apr 2027
            </span>
          </div>
          <p className="text-muted-foreground">Computer Science</p>
        </div>
      </CardSection>

      <footer className="border-t pt-5 font-mono text-xs text-muted-foreground">
        <nav className="flex gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </footer>
    </article>
  );
}

function CardSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/80">
        {label}
      </h2>
      {children}
    </section>
  );
}
