import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/portfolio/ContactSection";
import { Hero } from "@/components/portfolio/Hero";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { WorksSection } from "@/components/portfolio/WorksSection";
import { PROJECTS } from "@/data/projects";
import { LanguageProvider } from "@/hooks/use-language";

const title = "Rizqi Addy Wicaksono — Graphic & Social Media Designer";
const description =
  "Portfolio 2026 of Rizqi Addy Wicaksono: curated graphic and social media design work. Open to new roles and collaborations.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-ink">
        <SiteHeader />
        <main>
          <Hero />
          <WorksSection projects={PROJECTS} />
        </main>
        <ContactSection />
      </div>
    </LanguageProvider>
  );
}
