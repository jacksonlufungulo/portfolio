"use client";

import * as React from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { useContent } from "@/components/providers/content-provider";
import { useExistingLinks } from "@/components/hooks/use-existing-links";

export function Navbar() {
  const { navLinks: allNavLinks, siteConfig, sectionCopy } = useContent();
  const links = useExistingLinks(allNavLinks);
  const primaryLinks = links.filter(({ href }) =>
    ["#portfolio", "#about"].includes(href)
  );
  const [open, setOpen] = React.useState(false);
  const menuToggle = React.useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="editorial-header"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="editorial-container editorial-header-inner">
        <a className="editorial-wordmark" href="#home" onClick={() => setOpen(false)}>
          {siteConfig.shortName}<span aria-hidden="true">.</span>
        </a>
        <nav className="editorial-primary-nav" aria-label="Primary">
          {primaryLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.href === "#portfolio" && link.label === "Portfolio" ? "Work" : link.label}
            </a>
          ))}
        </nav>
        <div className="editorial-header-actions">
          <a className="editorial-header-contact" href="#contact" onClick={() => setOpen(false)}>
            {sectionCopy.contactAction} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="editorial-icon-button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button
            ref={menuToggle}
            type="button"
            className="editorial-icon-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="editorial-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="editorial-menu" className="editorial-menu" aria-label="All sections" hidden={!open}>
        <ul className="editorial-container">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
