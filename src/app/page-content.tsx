import Link from "next/link";
import {
  LinkedInEducation,
  LinkedInExperience,
} from "@/components/linkedin-experience";

const links = [
  { label: "GitHub", href: "https://github.com/marcusgeorgievski" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marcusgeorgievski" },
];

export default function HomePageContent() {
  return (
    <article className="flex flex-col gap-14 text-sm">
      <header>
        <h1 className="text-[17px] font-medium tracking-tight text-foreground">
          Marcus Georgievski
        </h1>
        <p className="text-muted-foreground">Software Engineer</p>
        <nav className="mt-2 flex gap-4 font-mono text-xs">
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
      </header>

      <CardSection label="Experience">
        <LinkedInExperience />
      </CardSection>

      <CardSection label="Education">
        <LinkedInEducation />
      </CardSection>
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
