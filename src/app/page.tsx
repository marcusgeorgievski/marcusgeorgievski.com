import HomePageContent from "./page-content";

export const dynamic = "force-static";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Marcus Georgievski",
  url: "https://marcusgeorgievski.com",
  jobTitle: "Software Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Guelph",
  },
  sameAs: [
    "https://github.com/marcusgeorgievski",
    "https://www.linkedin.com/in/marcusgeorgievski",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HomePageContent />
    </>
  );
}
