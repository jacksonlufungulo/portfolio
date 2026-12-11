"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { type Project } from "@/lib/data";
import { useContent } from "@/components/providers/content-provider";
import { imageSource } from "@/lib/utils";

export function Portfolio() {
  const { projects, portfolioCategories, sectionCopy } = useContent();
  const categoriesInUse = new Set(projects.map(({ category }) => category));
  const categories = [...new Set([...portfolioCategories, ...categoriesInUse])]
    .filter((category) => category !== "All" && categoriesInUse.has(category));
  const [filter, setFilter] = React.useState("All");
  const [active, setActive] = React.useState<Project | null>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const currentFilter = categories.includes(filter) ? filter : "All";
  const filtered = currentFilter === "All"
    ? projects
    : projects.filter(({ category }) => category === currentFilter);
  const activeImage = active && imageSource(active.image);
  const activeLinks = active?.links?.filter(({ href }) => href.trim()) ?? [];

  React.useEffect(() => {
    if (active && !dialog.current?.open) {
      dialog.current?.showModal();
    }
  }, [active]);

  return (
    <section id="portfolio" className="editorial-portfolio" aria-labelledby="portfolio-title">
      <div className="editorial-container">
        <header className="editorial-work-heading">
          <h2 id="portfolio-title">{sectionCopy.portfolioTitle}</h2>
          {projects.length > 0 && (
            <p className="editorial-kicker">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>
          )}
        </header>

        {categories.length > 1 && (
          <div className="editorial-filters" role="group" aria-label="Filter projects">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={currentFilter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 && <p className="py-8 text-muted">Project write-ups are on the way.</p>}

        <div className="editorial-projects">
          {filtered.map((project) => {
            const image = imageSource(project.image);
            return (
            <article key={project.id} className="editorial-project">
              {image && <div className="editorial-project-media">
                <Image
                  src={image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 760px) 86vw, (max-width: 1250px) 57vw, 720px"
                  className="object-contain"
                />
              </div>}
              <div className="editorial-project-copy">
                <p className="editorial-kicker">
                  {[project.category, project.status].filter(Boolean).join(" · ")}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <button
                  type="button"
                  className="editorial-text-link"
                  aria-haspopup="dialog"
                  aria-label={`Read about ${project.title}`}
                  onClick={() => setActive(project)}
                >
                  Project details <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="editorial-dialog"
        aria-labelledby={active ? "project-dialog-title" : undefined}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {active && (
          <div className="editorial-dialog-content">
            <button
              type="button"
              className="editorial-icon-button editorial-dialog-close"
              aria-label="Close project details"
              onClick={() => dialog.current?.close()}
            >
              <X size={22} aria-hidden="true" />
            </button>
            <header>
              <p className="editorial-kicker">{[active.category, active.status].filter(Boolean).join(" · ")}</p>
              <h3 id="project-dialog-title">{active.title}</h3>
            </header>
            {activeImage && <div className="editorial-dialog-media">
              <Image
                src={activeImage}
                alt={`${active.title} project preview`}
                fill
                sizes="(max-width: 780px) 90vw, 740px"
                className="object-contain"
              />
            </div>}
            <p className="text-muted">{active.longDescription || active.description}</p>
            {active.tech.length > 0 && (
              <ul className="editorial-tech" aria-label="Technologies used">
                {active.tech.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {(active.demo || active.repo || activeLinks.length > 0) && (
              <div className="editorial-hero-actions">
                {active.demo && (
                  <a className="editorial-action" href={active.demo} target="_blank" rel="noopener noreferrer">
                    Live demo <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
                {active.repo && (
                  <a className="editorial-text-link" href={active.repo} target="_blank" rel="noopener noreferrer">
                    GitHub repository <Github size={16} aria-hidden="true" />
                  </a>
                )}
                {activeLinks.map(({ label, href }, i) => (
                  <a key={i} className="editorial-text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {label || "Project link"} <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
