import { withBase } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background text-muted-foreground pt-14 pb-8 font-sans">
      <div className="mx-auto max-w-[1160px] px-7">
        {/* Grid */}
        <div className="grid gap-10 pb-10 border-b border-border md:grid-cols-[1.3fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href={withBase('/')} className="inline-block mb-4">
              <img
                src={withBase('/images/logo.png')}
                alt="RVT Lights Pro"
                className="block h-auto max-h-28 w-auto max-w-[220px] object-contain self-center"
              />
            </a>
            <p className="text-sm leading-relaxed max-w-[36ch] text-muted-foreground">
              Professional holiday lighting installation, maintenance, and takedown for homes in the Central Maryland area.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="mb-4 text-[11.5px] font-semibold uppercase tracking-widest text-muted-foreground font-mono">
              Company
            </h4>
            <ul className="grid gap-2.5">
              {[
                { label: 'Services', href: withBase('/services') },
                { label: 'How it works', href: withBase('/#process') },
                { label: 'About us', href: withBase('/#about') },
                { label: 'Contact', href: withBase('/contact') },
                { label: 'FAQ', href: withBase('/faq') },
                { label: 'Free quote', href: withBase('/quote') },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-[11.5px] font-semibold uppercase tracking-widest text-muted-foreground font-mono">
              Contact
            </h4>
            <ul className="grid gap-2.5">
              <li>
                <a
                  href="mailto:info@rvtlights.com"
                  className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary"
                >
                  info@rvtlights.com
                </a>
              </li>
              <li>
                <a
                  href="tel:12408750448"
                  className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary"
                >
                  (240) 875-0448
                </a>
              </li>
              <li>
                <a
                  href="https://rvtlights.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary"
                >
                  rvtlights.com — our original display
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-muted-foreground">
          <span>© {year} RVT Lights LLC. All rights reserved.</span>
          <span>Central Maryland</span>
        </div>
      </div>
    </footer>
  );
}
