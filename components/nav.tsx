"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./logo";
import { Button } from "./button";
import { Pill } from "./ui";
import { DOCS_URL, GITHUB_URL, navLinks, productGroups } from "@/lib/links";

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-grey/10 bg-bg/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-16">
        <div className="flex items-center gap-7">
          <Link href="/" aria-label="Arcessa home" className="text-ink">
            <Logo className="text-[17px]" />
          </Link>

          <div className="hidden items-center gap-5 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button className="flex items-center gap-1 py-2 text-[15px] text-ink/90 hover:text-ink">
                Products
                <svg
                  viewBox="0 0 14 14"
                  className={`h-3.5 w-3.5 transition-transform ${productsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 5.5L7 9.5L11 5.5" />
                </svg>
              </button>

              {productsOpen && (
                <div className="absolute left-0 top-full w-[640px] pt-2">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-6 rounded-xl border border-grey/10 bg-bg-soft p-6 shadow-xl shadow-ink/5">
                    {productGroups.map((group) => (
                      <div key={group.title}>
                        <p className="mb-2 text-xs font-medium text-grey/70">
                          {group.title}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="-mx-2 flex items-center gap-2 rounded-md px-2 py-1.5 text-[15px] text-ink/90 hover:bg-ink/[0.04]"
                              >
                                {item.label}
                                {"badge" in item && item.badge ? (
                                  <Pill>{item.badge}</Pill>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-[15px] text-ink/90 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="secondary" href={DOCS_URL}>
            Docs
          </Button>
          <Button href={GITHUB_URL}>Star on GitHub</Button>
        </div>

        <button
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-5 rounded bg-grey transition-transform ${mobileOpen ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 rounded bg-grey transition-transform ${mobileOpen ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-grey/10 bg-bg lg:hidden">
          <div className="max-h-[calc(100vh-4rem)] space-y-6 overflow-auto px-5 py-6">
            {productGroups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-xs font-medium text-grey/70">
                  {group.title}
                </p>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 py-1.5 text-[15px] text-ink/90"
                      >
                        {item.label}
                        {"badge" in item && item.badge ? (
                          <Pill>{item.badge}</Pill>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="border-t border-grey/10 pt-4">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-[15px] text-ink/90"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-grey/10 pt-4">
              <Button variant="secondary" href={DOCS_URL} className="w-full">
                Docs
              </Button>
              <Button href={GITHUB_URL} className="w-full">
                Star on GitHub
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
