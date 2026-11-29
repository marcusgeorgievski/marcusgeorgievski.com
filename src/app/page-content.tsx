"use client";
import Link from "next/link";
import { LinkedInExperience } from "@/components/linkedin-experience";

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

      <LinkedInExperience />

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
