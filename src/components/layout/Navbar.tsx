"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import LocaleSwitcher from "./LocaleSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/riad`, label: t("riad") },
    { href: `/${locale}/booking`, label: t("booking") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/95 backdrop-blur-sm border-b border-surface-2"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="font-serif text-lg tracking-[0.3em] text-gold uppercase hover:text-gold-light transition-colors"
          >
            Riad Dar Zitoun
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-sans font-semibold tracking-widest text-cream/60 hover:text-cream uppercase transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <LocaleSwitcher />
            <Link
              href={`/${locale}/booking`}
              className="hidden md:block text-xs font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors px-5 py-2.5 uppercase"
            >
              {t("booking")}
            </Link>
            <button
              className="md:hidden text-cream/70 hover:text-cream transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label={t("menu")}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-background flex flex-col transition-transform duration-300",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-surface-2">
          <span className="font-serif text-lg tracking-[0.3em] text-gold uppercase">
            Riad Dar Zitoun
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-cream/70 hover:text-cream transition-colors"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex flex-col gap-2 p-8 flex-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-serif text-cream/70 hover:text-cream py-4 border-b border-surface-2 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-8">
          <LocaleSwitcher />
        </div>
      </div>
    </>
  );
}
