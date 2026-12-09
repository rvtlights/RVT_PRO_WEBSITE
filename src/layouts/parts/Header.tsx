import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { withBase } from '@/lib/site';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [promoDismissed, setPromoDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: withBase('/services') },
    { label: 'How it works', href: withBase('/#process') },
    { label: 'About us', href: withBase('/#about') },
    { label: 'Contact', href: withBase('/contact') },
    { label: 'FAQ', href: withBase('/faq') },
  ];

  return (
    <>
      {/* Promo Bar */}
      {!promoDismissed && (
        <div
          className="relative z-50 flex items-center justify-center gap-2 px-8 py-4 text-center text-sm font-medium bg-destructive text-destructive-foreground"
        >
          <span>
            🎄 We&apos;re fully booked for 2026 — maintenance &amp; takedown season is underway.{' '}
            <a
              href={withBase('/#register')}
              className="font-bold underline underline-offset-2 hover:no-underline text-destructive-foreground"
            >
              Register for 2027 →
            </a>
          </span>
          <button
            onClick={() => setPromoDismissed(true)}
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Sticky Header */}
      <header
        className="sticky top-0 z-40 transition-shadow duration-300"
        style={{
          background: 'hsl(var(--background))',
          boxShadow: scrolled ? '0 4px 24px -8px rgba(0,0,0,0.6)' : 'none',
        }}
      >
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-7 py-4">
          {/* Logo */}
          <a href={withBase('/')} className="flex items-center gap-3 min-w-0 shrink">
            <img
              src={withBase('/images/logo.png')}
              alt="RVT Lights Pro"
              className="block h-auto max-h-20 md:max-h-24 w-auto max-w-[160px] object-contain self-center"
            />
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={withBase('/#register')}
              className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground transition-all duration-150 hover:-translate-y-px hover:shadow-lg"
            >
              Register for 2027
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="lg:hidden border-t border-border px-7 pb-5 pt-3 bg-background"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3 text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={withBase('/#register')}
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center justify-center rounded-full py-3 text-sm font-semibold bg-primary text-primary-foreground"
              >
                Register for 2027 →
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
