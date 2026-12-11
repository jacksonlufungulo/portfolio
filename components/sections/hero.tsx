"use client";

import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { useContent } from "@/components/providers/content-provider";
import { imageSource } from "@/lib/utils";

export function Hero() {
  const { siteConfig } = useContent();
  const image = imageSource(siteConfig.heroImage);
  const [firstName, ...rest] = siteConfig.name.trim().split(/\s+/);

  return (
    <section id="home" className="editorial-hero" aria-labelledby="home-title">
      <div className="editorial-container editorial-hero-grid">
        <div className="editorial-hero-copy">
          <p className="editorial-kicker">{siteConfig.location}</p>
          <h1 id="home-title">
            {firstName}
            {rest.length > 0 && <span>{rest.join(" ")}</span>}
          </h1>
          <p className="editorial-hero-role">{siteConfig.role}</p>
          <p className="editorial-hero-intro">{siteConfig.description}</p>
          <div className="editorial-hero-actions">
            <a className="editorial-action" href="#portfolio">
              See my work <ArrowDown size={18} aria-hidden="true" />
            </a>
            {siteConfig.cvUrl && (
              <a className="editorial-text-link" href={siteConfig.cvUrl} download>
                Download CV <Download size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {image && <figure className="editorial-portrait">
          <div className="editorial-portrait-image">
            <Image
              src={image}
              alt={siteConfig.name}
              fill
              priority
              sizes="(max-width: 700px) 85vw, 36vw"
              className="object-cover"
            />
          </div>
          {siteConfig.available && (
            <figcaption className="editorial-portrait-caption">
              <span aria-hidden="true" />
              Available for freelance work
            </figcaption>
          )}
        </figure>}
      </div>
    </section>
  );
}
