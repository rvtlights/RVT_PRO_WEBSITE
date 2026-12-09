import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import {
  Shield, Zap, CheckCircle, Home, TreePine, Sparkles, Archive, Check, Camera,
} from 'lucide-react';
import home from '@/content/pages/home.json';
import { SITE_ORIGIN, FORM_ENDPOINT, withBase } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield size={22} />,
  zap: <Zap size={22} />,
  'check-circle': <CheckCircle size={22} />,
  home: <Home size={22} />,
  'tree-pine': <TreePine size={22} />,
  sparkles: <Sparkles size={22} />,
  archive: <Archive size={22} />,
};

const serviceIconMap: Record<string, React.ReactNode> = {
  home: <Home size={24} />,
  'tree-pine': <TreePine size={24} />,
  sparkles: <Sparkles size={24} />,
  archive: <Archive size={24} />,
};

export default function HomePage() {
  const site = SITE_ORIGIN;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${site}/#website`, name: 'RVT Lights Pro', url: `${site}/` },
      {
        '@type': 'LocalBusiness',
        '@id': `${site}/#organization`,
        name: 'RVT Lights Pro',
        url: `${site}/`,
        description: 'Professional holiday lighting installation, maintenance, and takedown for homes in the Central Maryland area.',
        areaServed: 'Central Maryland',
      },
      {
        '@type': 'WebPage',
        '@id': `${site}/#webpage`,
        url: `${site}/`,
        isPartOf: { '@id': `${site}/#website` },
        about: { '@id': `${site}/#organization` },
        datePublished: '2026-08-11',
        dateModified: '2026-08-11',
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>RVT Lights Pro — Professional Holiday Lighting Installation | Central Maryland</title>
        <meta name="description" content="RVT Lights Pro designs, installs, maintains, and takes down premium holiday lighting for homes in Central Maryland. Fully insured. Free quote." />
        <link rel="canonical" href={site} />
        <meta property="og:title" content="RVT Lights Pro — Professional Holiday Lighting" />
        <meta property="og:description" content="We hang the lights. You skip the ladder. Premium holiday lighting installation for Central Maryland homes." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section id="top" className="relative overflow-hidden" style={{ minHeight: '88vh' }}>
          {/* Background image */}
          <img
            src={withBase('/images/hero.png')}
            alt="Beautifully lit home at night with warm holiday lights"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          {/* Dark overlay using CSS variable */}
          <div className="absolute inset-0 pointer-events-none bg-background/80" />

          <div className="relative mx-auto max-w-[1160px] px-7 py-24 md:py-32 grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-center pointer-events-none">
            {/* Left copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="pointer-events-auto"
            >
              <motion.p
                variants={fadeUp}
                className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-4"
              >
                {home.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-heading font-bold text-foreground leading-[1.05] mb-5"
                style={{ fontSize: 'clamp(2.4rem, 5.5vw, 3.8rem)', letterSpacing: '-0.01em' }}
              >
                {home.hero.headline}
                <br />
                <span className="text-primary">{home.hero.headlineAccent}</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-[46ch] mb-8">
                {home.hero.subheadline}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-6">
                <a
                  href={withBase('/quote')}
                  className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
                >
                  {home.hero.ctaPrimary}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold border border-foreground/30 text-foreground hover:border-primary hover:text-primary transition-all duration-150"
                >
                  {home.hero.ctaSecondary}
                </a>
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-center gap-2.5 text-muted-foreground text-sm">
                <Camera size={16} className="flex-none" />
                <span>{home.hero.note}</span>
              </motion.div>
            </motion.div>

            {/* Right card */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' as const }}
              className="bg-card border border-border rounded-2xl p-7 pointer-events-auto"
            >
              <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-accent mb-1">
                {home.hero.card.eyebrow}
              </p>
              <h3 className="font-heading font-bold text-foreground text-[19px] mt-3 mb-5">
                {home.hero.card.title}
              </h3>
              <ul className="grid gap-3.5">
                {home.hero.card.items.map((item) => (
                  <li key={item.id} className="flex gap-3 items-start text-sm text-muted-foreground">
                    <Check size={18} className="flex-none mt-0.5 text-primary" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Garland SVG divider */}
          <GarlandDivider />
        </section>

        {/* ── TRUST BAR ── */}
        <section className="bg-card border-b border-border">
          <div className="mx-auto max-w-[1160px] px-7 py-6 grid grid-cols-2 md:grid-cols-4 gap-5">
            {home.trust.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <span className="flex-none text-primary">
                  {iconMap[item.icon] ?? <Shield size={22} />}
                </span>
                <span className="text-sm font-semibold text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-20 md:py-28 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="mb-14 max-w-[640px]"
            >
              <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                {home.services.eyebrow}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.5rem)', letterSpacing: '-0.01em' }}
              >
                {home.services.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[17px]">
                {home.services.subheadline}
              </motion.p>
            </motion.div>

            {/* Bento grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {home.services.items.map((svc, i) => (
                <motion.div
                  key={svc.id}
                  variants={fadeUp}
                  className={`group bg-card border border-border rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary cursor-default ${i === 0 ? 'lg:col-span-2' : ''}`}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-background text-primary">
                    {serviceIconMap[svc.icon] ?? <Sparkles size={24} />}
                  </div>
                  <h3 className="font-heading font-bold text-foreground text-[18px] mb-2.5">{svc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{svc.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section id="process" className="py-20 md:py-28 bg-card">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="mb-14 max-w-[640px]"
            >
              <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                {home.process.eyebrow}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.5rem)', letterSpacing: '-0.01em' }}
              >
                {home.process.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[17px]">
                {home.process.subheadline}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="divide-y divide-border"
            >
              {home.process.steps.map((step) => (
                <motion.div
                  key={step.id}
                  variants={fadeUp}
                  className="grid grid-cols-[64px_1fr] gap-5 py-7"
                >
                  <span className="font-mono text-sm font-semibold pt-0.5 text-primary">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-[18.5px] mb-1.5">{step.title}</h3>
                    <p className="text-muted-foreground text-[15px] max-w-[56ch]">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── RECENT INSTALLS ── */}
        <section id="recent-installs" className="py-20 md:py-28 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="mb-12 max-w-[640px]"
            >
              <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                {home.recentInstalls.eyebrow}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.5rem)', letterSpacing: '-0.01em' }}
              >
                {home.recentInstalls.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[17px]">
                {home.recentInstalls.subheadline}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid gap-5 sm:grid-cols-2"
            >
              {home.recentInstalls.photos.map((photo) => (
                <motion.figure
                  key={photo.id}
                  variants={fadeUp}
                  className="overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={withBase(photo.src)}
                    alt={photo.alt}
                    loading="lazy"
                    className="block w-full h-full object-cover aspect-[4/3] transition-transform duration-500 hover:scale-[1.03]"
                  />
                </motion.figure>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-10"
            >
              <a
                href={withBase(home.recentInstalls.ctaHref)}
                className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
              >
                {home.recentInstalls.ctaLabel}
              </a>
            </motion.div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-20 md:py-28 bg-card">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 items-center md:grid-cols-2"
            >
              {/* Copy */}
              <div>
                <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                  {home.about.eyebrow}
                </motion.p>
                <motion.h2
                  variants={fadeUp}
                  className="font-heading font-bold text-foreground mb-6"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', letterSpacing: '-0.01em' }}
                >
                  {home.about.headline}
                </motion.h2>
                {home.about.body.map((para) => (
                  <motion.p key={para.id} variants={fadeUp} className="text-muted-foreground text-[16.5px] mb-4 last:mb-0">
                    {para.text}
                  </motion.p>
                ))}
              </div>

              {/* Card */}
              <motion.div variants={fadeUp} className="rounded-2xl p-8 bg-background border border-border">
                <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-accent mb-3">
                  {home.about.card.eyebrow}
                </p>
                <h3 className="font-heading font-bold text-foreground text-[21px] mb-4">{home.about.card.title}</h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed">
                  <span>{home.about.card.bodyPre}</span>
                  <a
                    href={home.about.card.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline hover:no-underline"
                  >
                    {home.about.card.linkLabel}
                  </a>
                  <span>{home.about.card.bodyPost}</span>
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── 2027 REGISTRATION ── */}
        <section id="register" className="py-20 md:py-28 bg-background border-t border-border">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] items-start"
            >
              {/* Intro */}
              <div>
                <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                  {home.register.eyebrow}
                </motion.p>
                <motion.h2
                  variants={fadeUp}
                  className="font-heading font-bold text-foreground mb-5"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', letterSpacing: '-0.01em' }}
                >
                  {home.register.headline}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-muted-foreground text-[16.5px] mb-7">
                  {home.register.body}
                </motion.p>
                <motion.ul variants={stagger} className="grid gap-4">
                  {home.register.bullets.map((b) => (
                    <motion.li key={b.id} variants={fadeUp} className="flex gap-3 items-start text-sm text-foreground">
                      <Check size={18} className="flex-none mt-0.5 text-accent" />
                      <span>{b.text}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Form card */}
              <motion.div variants={fadeUp} className="bg-card border border-border rounded-2xl p-8">
                <form action={FORM_ENDPOINT} method="POST" className="space-y-5">
                  <input type="hidden" name="_subject" value="2027 Early Access Registration — RVT Lights Pro" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" className="absolute left-[-9999px] opacity-0" tabIndex={-1} autoComplete="off" />

                  <div>
                    <label htmlFor="reg-name" className="block text-sm font-semibold text-foreground mb-1.5">
                      Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text" id="reg-name" name="Name" required autoComplete="name"
                      className="w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-sm font-semibold text-foreground mb-1.5">
                      Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email" id="reg-email" name="Email" required autoComplete="email"
                      className="w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-address" className="block text-sm font-semibold text-foreground mb-1.5">Property Address</label>
                    <input
                      type="text" id="reg-address" name="Property Address" autoComplete="street-address"
                      className="w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-notes" className="block text-sm font-semibold text-foreground mb-1.5">Anything else? (optional)</label>
                    <textarea
                      id="reg-notes" name="Notes"
                      className="w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-y min-h-[96px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full py-4 text-[15.5px] font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
                  >
                    {home.register.submitLabel}
                  </button>
                  <p className="text-xs text-muted-foreground text-center">{home.register.fineprint}</p>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

/* ── Garland SVG ── */
function GarlandDivider() {
  const colors = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--primary))', 'hsl(var(--foreground))'];
  const points: [number, number][] = [];
  for (let x = 0; x <= 1440; x += 60) {
    const isDip = (Math.round(x / 60) % 2) === 1;
    points.push([x, isDip ? 58 : 20]);
  }

  return (
    <div className="w-full pointer-events-none" style={{ lineHeight: 0, marginTop: '-2px' }}>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <path
          d="M0,20 Q60,58 120,20 Q180,58 240,20 Q300,58 360,20 Q420,58 480,20 Q540,58 600,20 Q660,58 720,20 Q780,58 840,20 Q900,58 960,20 Q1020,58 1080,20 Q1140,58 1200,20 Q1260,58 1320,20 Q1380,58 1440,20"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="2"
        />
        {points.map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x} cy={y} r={9}
              fill={colors[i % colors.length]}
              opacity={0.35}
              style={{ animation: `rvt-twinkle 2.6s ease-in-out infinite`, animationDelay: `${(i % 7) * 0.28}s` }}
            />
            <circle
              cx={x} cy={y} r={5}
              fill={colors[i % colors.length]}
              style={{ animation: `rvt-twinkle 2.6s ease-in-out infinite`, animationDelay: `${(i % 7) * 0.28}s` }}
            />
          </g>
        ))}
      </svg>
      <style>{`
        @keyframes rvt-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (prefers-reduced-motion: reduce) { circle { animation-duration: 0.01ms !important; } }
      `}</style>
    </div>
  );
}
