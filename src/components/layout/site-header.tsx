"use client";
import { ActionLink } from "@/components/ui/action";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { services } from "@/data/services";
import { brand } from "@/lib/brand";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Properties", "/properties"],
  ["Team", "/team"],
  ["News Room", "/blog"],
] as const;

export function SiteHeader({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileLinks = [...links, ["Contact", "/contact"]] as const;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [
          toggleRef.current,
          ...Array.from(
            navRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const index = items.indexOf(document.activeElement as HTMLElement);
        if (event.shiftKey && index === 0) {
          event.preventDefault();
          items.at(-1)?.focus();
        } else if (!event.shiftKey && index === items.length - 1) {
          event.preventDefault();
          items[0]?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      className={`site-header ${light ? "site-header--light" : ""} ${open ? "site-header--menu-open" : ""}`}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-header__inner">
        <Link href="/" aria-label="XAG Properties home" className="site-logo">
          <BrandLogo light={open || !light} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.slice(1).map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href ||
                (href !== "/" && pathname.startsWith(href + "/"))
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          <ActionLink href="/contact" onDark={!light}>
            Let’s talk
          </ActionLink>
          <button
            ref={toggleRef}
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav
        ref={navRef}
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
        data-open={open}
      >
        <div className="mobile-nav__columns">
          <div className="mobile-nav__company">
            <span className="mobile-nav__eyebrow">Company</span>
            {mobileLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === href ||
                  (href !== "/" && pathname.startsWith(href + "/"))
                    ? "page"
                    : undefined
                }
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mobile-nav__services">
            <span className="mobile-nav__eyebrow">Services</span>
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === `/services/${service.id}` ? "page" : undefined
                }
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="mobile-nav__details">
          <div>
            <h2>Contact</h2>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={brand.phoneHref}>{brand.phone}</a>
          </div>
          <div>
            <h2>Office</h2>
            <a
              href={brand.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {brand.address.street}
              <br />
              {brand.address.locality}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
