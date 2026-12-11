import { Navbar } from "@/components/global/navbar";
import { Footer } from "@/components/global/footer";
import "./editorial.css";

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Portfolio } from "@/components/sections/portfolio";
import { Experience } from "@/components/sections/experience";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { Blog } from "@/components/sections/blog";

import { ContentProvider } from "@/components/providers/content-provider";
import { getContent, publicContent } from "@/lib/content-store";

// Read content at request time so admin edits show up without a rebuild.
export const dynamic = "force-dynamic";

export default async function Home() {
  const content = publicContent(await getContent());
  const { siteConfig } = content;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    address: { "@type": "PostalAddress", addressLocality: siteConfig.location },
  };

  return (
    <ContentProvider initial={content}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="editorial">
        <a className="editorial-skip" href="#main-content">Skip to content</a>
        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Portfolio />
          <About />
          <Services />
          <Skills />
          <Experience />
          <Testimonials />
          <Blog />
          <Contact />
        </main>

        <Footer />
      </div>
    </ContentProvider>
  );
}
