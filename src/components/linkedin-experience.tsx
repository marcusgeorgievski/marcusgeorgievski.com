import { linkedInExperience } from "@/data/linkedin-experience";

export function LinkedInExperience() {
  return (
    <List>
      {linkedInExperience.map((r) => (
        <Entry
          key={r.company}
          logo={r.logo}
          logoScale={r.logoScale}
          title={r.title}
          subtitle={
            <>
              {r.company}
              {r.type && (
                <span className="text-muted-foreground"> · {r.type}</span>
              )}
            </>
          }
          meta={[r.dates]}
          note={r.note}
          incoming={r.incoming}
        />
      ))}
    </List>
  );
}

export function LinkedInEducation() {
  return (
    <List>
      <Entry
        logo="/guelph.png"
        title="University of Guelph"
        subtitle="Bachelor of Computing (Honours), Computer Science"
        meta={["Apr 2027"]}
      />
    </List>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return (
    <ul className="divide-y divide-border pt-2 text-sm text-foreground">
      {children}
    </ul>
  );
}

function Entry({
  logo,
  logoScale,
  title,
  subtitle,
  meta,
  note,
  incoming,
}: {
  logo?: string;
  logoScale?: number;
  title: string;
  subtitle: React.ReactNode;
  meta: string[];
  note?: string;
  incoming?: boolean;
}) {
  return (
    <li className="flex gap-2 py-3 first:pt-0">
      <Logo src={logo} scale={logoScale} />
      <div className="min-w-0 flex-1 pl-1 leading-5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-semibold">{title}</p>
          {incoming && (
            <span className="shrink-0 rounded bg-[#ddf0f4] px-1.5 py-px text-xs font-semibold text-[#56687a]">
              Incoming
            </span>
          )}
        </div>
        <p>{subtitle}</p>
        {meta.map((m) => (
          <p key={m} className="text-xs text-muted-foreground">
            {m}
          </p>
        ))}
        {note && <p className="mt-2">{note}</p>}
      </div>
    </li>
  );
}

// Logos are decorative: the company name is already in the entry text.
function Logo({ src, scale }: { src?: string; scale?: number }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        className="size-8 shrink-0 rounded object-contain"
        style={scale ? { transform: `scale(${scale})` } : undefined}
      />
    );
  }

  return (
    <div
      aria-hidden
      className="grid size-8 shrink-0 place-items-center rounded bg-[#e9e5df]"
    >
      <svg viewBox="0 0 24 24" className="size-4 fill-[#8c8c8c]">
        <path d="M4 3h10v6h6v12H4V3Zm2 2v14h3v-3h2v3h1V5H6Zm8 6v8h4v-8h-4ZM7 7h2v2H7V7Zm3 0h1v2h-1V7ZM7 11h2v2H7v-2Zm3 0h1v2h-1v-2Zm5 2h1v2h-1v-2Zm1.5 0h.5v2h-.5v-2Z" />
      </svg>
    </div>
  );
}
