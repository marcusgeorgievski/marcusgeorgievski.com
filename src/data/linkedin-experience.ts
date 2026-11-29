export interface LinkedInRole {
  title: string;
  company: string;
  type?: string;
  dates: string;
  location: string;
  note?: string;
  logo?: string;
  present?: boolean;
}

export const linkedInExperience: LinkedInRole[] = [
  {
    title: "Software Engineer (Incoming 2027)",
    company: "Mastercard",
    type: "Permanent Full-time",
    dates: "2026 – Present",
    location: "Vancouver, British Columbia, Canada",
    note: "Financial Crime Detection",
    logo: "/mastercard.svg",
    present: true,
  },
  {
    title: "Software Engineer",
    company: "Enedym Inc.",
    type: "Internship",
    dates: "May 2026 - Aug 2026 · 4 mos",
    location: "Hamilton, Ontario, Canada",
  },
  {
    title: "Coach, Match Official",
    company: "Markham Soccer Club",
    dates: "Nov 2015 - Nov 2025 · 10 yrs 1 mo",
    location: "Markham, Ontario, Canada",
  },
  {
    title: "Software Engineer",
    company: "Dayforce",
    type: "Internship",
    dates: "Jan 2025 - Aug 2025 · 8 mos",
    location: "Toronto, Ontario, Canada",
    note: "DevX",
    logo: "/dayforce.jpg",
  },
  {
    title: "Software Engineer",
    company: "KORE Solutions",
    type: "Internship",
    dates: "Sep 2024 - Dec 2024 · 4 mos",
    location: "Toronto, Ontario, Canada",
    logo: "/kore.png",
  },
  {
    title: "Full-stack Developer",
    company: "Seneca Polytechnic",
    type: "Internship",
    dates: "Jun 2024 - Aug 2024 · 3 mos",
    location: "Toronto, Ontario, Canada",
    logo: "/seneca.svg",
  },
];
