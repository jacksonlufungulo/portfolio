"use client";

import Image from "next/image";
import { useContent } from "@/components/providers/content-provider";
import { imageSource } from "@/lib/utils";

export function About() {
  const { bio, siteConfig, stats, heroTitles, sectionCopy } = useContent();
  const image = imageSource(siteConfig.aboutImage);

  return (
    <section id="about" className="editorial-about" aria-labelledby="about-title">
      <div className="editorial-container">
        <div className="editorial-about-grid">
          <div className="editorial-about-copy">
            <h2 id="about-title" className="editorial-display-heading">{sectionCopy.aboutTitle}</h2>
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {heroTitles.length > 0 && (
              <ul className="editorial-tech" aria-label="Areas of work">
                {heroTitles.map((title) => <li key={title}>{title}</li>)}
              </ul>
            )}
            {stats.length > 0 && (
              <dl className="editorial-stats">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}{stat.suffix}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {image && <div className="editorial-about-image">
            <Image
              src={image}
              alt={siteConfig.name}
              fill
              sizes="(max-width: 760px) 86vw, 37vw"
              className="object-cover"
            />
          </div>}
        </div>
      </div>
    </section>
  );
}
