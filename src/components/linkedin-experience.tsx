import { linkedInExperience, LinkedInRole } from "@/data/linkedin-experience";

export function LinkedInExperience() {
  return (
    <section
      className="rounded-[10px] border border-[#e0dfdc] bg-white px-6 pt-5 pb-3 text-sm text-black/90"
      style={{
        fontFamily:
          '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", "Lucida Grande", Helvetica, Arial, sans-serif',
      }}
    >
      <h2 className="mb-2 text-xl font-semibold">Experience</h2>

      <ul className="divide-y divide-black/[0.08]">
        {linkedInExperience.map((r) => (
          <Entry key={r.company} {...r} />
        ))}
      </ul>
    </section>
  );
}

function Entry({ title, company, type, dates, location, note, logo, present }: LinkedInRole) {
  return (
    <li className="flex gap-2 py-3">
      <Logo src={logo} company={company} />
      <div className="min-w-0 flex-1 pl-1 leading-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-base font-semibold leading-6">{title}</p>
          {present && (
            <span className="shrink-0 rounded bg-[#ddf0f4] px-1.5 py-px font-semibold text-[#56687a]">
              Present
            </span>
          )}
        </div>
        <p>
          {company}
          {type && ` · ${type}`}
        </p>
        <p className="text-black/60">{dates}</p>
        <p className="text-black/60">{location}</p>
        {note && <p className="mt-3">{note}</p>}
      </div>
    </li>
  );
}

function Logo({ src, company }: { src?: string; company: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={company} className="size-12 shrink-0 rounded object-contain" />
    );
  }

  if (company.startsWith("Enedym")) {
    return (
      <div className="grid size-12 shrink-0 place-items-center text-[13px] font-medium tracking-tight text-[#2b2b2b]">
        <span>
          ened<span className="text-[#e8792b]">y</span>m
        </span>
      </div>
    );
  }

  return (
    <div className="grid size-12 shrink-0 place-items-center rounded bg-[#e9e5df]">
      <svg viewBox="0 0 24 24" className="size-7 fill-[#8c8c8c]" aria-hidden>
        <path d="M4 3h10v6h6v12H4V3Zm2 2v14h3v-3h2v3h1V5H6Zm8 6v8h4v-8h-4ZM7 7h2v2H7V7Zm3 0h1v2h-1V7ZM7 11h2v2H7v-2Zm3 0h1v2h-1v-2Zm5 2h1v2h-1v-2Zm1.5 0h.5v2h-.5v-2Z" />
      </svg>
    </div>
  );
}
