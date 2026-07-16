"use client";

import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FooterLink {
  label: string;
  href: string;
  route?: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const quickLinks: FooterLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#services" },
  { label: "Schedule", href: "#schedule" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact", route: "/contact" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function AnimatedLink({ href, onClick, children }: { href: string; onClick: (e: React.MouseEvent) => void; children: React.ReactNode }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="footer-link relative inline-block cursor-pointer text-white/60 transition-colors duration-200 hover:text-white/90 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C14]"
    >
      {children}
      <span className="footer-underline absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300" />
    </a>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate({ pathname: "/", hash: href });
    }
  };

  return (
    <>
      {/* Hover underline animation styles — scoped via className convention */}
      <style>{`
        .footer-link:hover .footer-underline {
          width: 100%;
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-underline {
            transition: none;
          }
          .footer-link {
            transition: none;
          }
        }
      `}</style>

      <footer
        style={{ backgroundColor: "#0A0C14" }}
        className="w-full"
        aria-label="Site footer"
      >
        {/* ── Top brand row ─────────────────────────────────────────────── */}
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-10 lg:px-8">
          <div className="mb-10 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-2xl font-bold tracking-wide text-white">
              Enni Thuniga
            </span>
            <span
              className="text-sm font-semibold uppercase tracking-[0.25em]"
              style={{ color: "#C21818" }}
            >
              Dream · Dare · Do
            </span>
          </div>

          {/* ── 3-column grid ─────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">

            {/* Col 1 — Brand + contact */}
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-base font-bold text-white/90">
                  Enni Thuniga
                </p>
                <p
                  className="mt-0.5 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "#C21818" }}
                >
                  Dream · Dare · Do
                </p>
              </div>
              <p className="text-sm leading-relaxed text-white/60">
                Transforming lives through discipline, purpose, and fearless
                action — one breakthrough at a time.
              </p>
              <ul className="mt-2 flex flex-col gap-2 text-sm text-white/60">
                <li className="flex items-center gap-2">
                  {/* Phone icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-white/40"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a
                    href="tel:+919042909089"
                    className="hover:text-white/90 transition-colors duration-200 cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C14]"
                  >
                    +91 90429 09089
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  {/* Mail icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-white/40"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <a
                    href="mailto:williamjoshua@ennithuniga.com"
                    className="hover:text-white/90 transition-colors duration-200 cursor-pointer break-all rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C14]"
                  >
                    williamjoshua@ennithuniga.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 2 — Quick links */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                {quickLinks.map((link) =>
                  link.route ? (
                    <li key={link.href}>
                      <Link
                        to={link.route}
                        className="footer-link relative inline-block cursor-pointer text-white/60 transition-colors duration-200 hover:text-white/90 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C14]"
                      >
                        {link.label}
                        <span className="footer-underline absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300" />
                      </Link>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <AnimatedLink href={link.href} onClick={handleAnchorClick(link.href)}>{link.label}</AnimatedLink>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Col 3 — About APOP */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                About APOP
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                <span className="font-semibold text-white/90">
                  APOP — Achieve Purpose Over Pain
                </span>{" "}
                is our flagship 3-day immersive program designed to break mental
                barriers, ignite inner drive, and equip you with proven tools
                for lasting success.
              </p>
              <p className="text-sm leading-relaxed text-white/60">
                Three days of intense reflection, powerful frameworks, and
                community energy that will redefine how you see yourself and
                your potential.
              </p>
              <a
                href="#services"
                onClick={handleAnchorClick("#services")}
                className="footer-link relative mt-1 inline-block w-fit cursor-pointer text-sm font-medium text-white/90 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C14]"
                style={{ color: "#C21818" }}
              >
                Learn about APOP
                <span className="footer-underline absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>

        {/* ── Divider ───────────────────────────────────────────────────── */}
        <div
          className="mx-auto max-w-7xl px-6 lg:px-8"
          role="separator"
          aria-hidden="true"
        >
          <div className="h-px w-full bg-white/10" />
        </div>

        {/* ── Bottom bar ────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-white/60">
              &copy; 2026 Enni Thuniga. All rights reserved.
            </p>
            <p
              className="text-xs italic text-white/40 sm:text-right"
              lang="ta"
              title="Thirukkural — Kural 611: Effort and achievement"
            >
              &ldquo;ஆக்கம் அதர்வினாய்ச் செல்லும் அசைவிலா&rdquo;
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
