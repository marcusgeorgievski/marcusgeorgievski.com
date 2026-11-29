export interface LinkedInRole {
  title: string;
  company: string;
  type?: string;
  dates: string;
  location: string;
  note?: string;
  logo?: string;
  incoming?: boolean;
  logoScale?: number;
}

export const linkedInExperience: LinkedInRole[] = [
  {
    title: "Software Engineer",
    company: "Mastercard",
    type: "Permanent Full-time",
    dates: "Starting Aug 2027",
    location: "Vancouver, British Columbia, Canada",
    note: "Financial Crime Detection",
    logo: "/mastercard.jpg",
    incoming: true,
  },
  {
    title: "Software Engineer",
    company: "Enedym Inc.",
    note: "Knowledge Base Management Platform",
    type: "Internship",
    dates: "May 2026 - Aug 2026 · 4 mos",
    location: "Hamilton, Ontario, Canada",
    logo: "/enedym.jpg",
  },
  {
    title: "Software Engineer",
    company: "Dayforce",
    note: "Developer Experience Engineering",
    type: "Internship",
    dates: "Jan 2025 - Aug 2025 · 8 mos",
    location: "Toronto, Ontario, Canada",
    logo: "/dayforce.jpg",
  },
  {
    title: "Software Engineer",
    company: "KORE Solutions",
    note: "Internal Shareholders Platform",
    type: "Internship",
    dates: "Sep 2024 - Dec 2024 · 4 mos",
    location: "Toronto, Ontario, Canada",
    logo: "/kore.png",
  },
  {
    title: "Full-stack Developer",
    company: "Seneca Polytechnic",
    note: "Research Software",
    type: "Internship",
    dates: "Jun 2024 - Aug 2024 · 3 mos",
    location: "Toronto, Ontario, Canada",
    logo: "/seneca.png",
  },
];
