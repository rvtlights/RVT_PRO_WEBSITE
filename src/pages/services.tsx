import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Check, Home, Building2 } from 'lucide-react';
import services from '@/content/pages/services.json';
import { SITE_ORIGIN, withBase } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

interface Tier {
  eyebrow: string;
  headline: string;
  body: string;
  includedLabel: string;
  included: { id: string; text: string }[];
}

function IncludedList({ items }: { items: { id: string; text: string }[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3 items-start text-sm text-muted-foreground">
          <Check size={18} className="flex-none mt-0.5 text-accent" />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

function TierCopy({ tier, icon }: { tier: Tier; icon: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span className="flex-none text-primary">{icon}</span>
        <p className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary">
          {tier.eyebrow}
        </p>
      </div>
      <h2
        className="font-heading font-bold text-foreground mb-5"
        style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', letterSpacing: '-0.01em' }}
      >
        {tier.headline}
      </h2>
      <p className="text-muted-foreground text-[16.5px] leading-relaxed">{tier.body}</p>
    </div>
  );
}

export default function ServicesPage() {
  const url = `${SITE_ORIGIN}/services`;
  const title = 'Holiday Lighting Services — RVT Lights Pro';
  const description =
    "Residential and commercial holiday lighting as a service: custom design, professional installation, in-season repairs, takedown and storage — with a brand-new install every year.";

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Holiday Lighting Installation',
    serviceType: 'Holiday lighting design, installation, maintenance, takedown and storage',
    provider: { '@id': `${SITE_ORIGIN}/#organization` },
    areaServed: 'Central Maryland',
    description,
    url,
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="bg-background border-b border-border py-16 md:py-24">
          <div className="mx-auto max-w-[800px] px-7 text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
              >
                {services.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-5"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.01em' }}
              >
                {services.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-[62ch] mx-auto">
                {services.hero.subheadline}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── RESIDENTIAL ── */}
        <section className="py-20 md:py-24 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 md:grid-cols-2 items-start"
            >
              <motion.div variants={fadeUp}>
                <TierCopy tier={services.residential} icon={<Home size={22} />} />
              </motion.div>
              <motion.div variants={fadeUp} className="rounded-2xl border border-border bg-card p-8">
                <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-accent mb-5">
                  {services.residential.includedLabel}
                </p>
                <IncludedList items={services.residential.included} />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── COMMERCIAL ── */}
        <section className="py-20 md:py-24 bg-card border-y border-border">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 md:grid-cols-2 items-start"
            >
              <motion.div variants={fadeUp} className="md:order-2">
                <TierCopy tier={services.commercial} icon={<Building2 size={22} />} />
                <div className="mt-7 rounded-2xl border border-border bg-background p-6">
                  <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-accent mb-2">
                    {services.commercial.pricing.eyebrow}
                  </p>
                  <h3 className="font-heading font-bold text-foreground text-[21px] mb-2">
                    {services.commercial.pricing.title}
                  </h3>
                  <p className="text-muted-foreground text-[15px] leading-relaxed">
                    {services.commercial.pricing.body}
                  </p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="md:order-1 rounded-2xl border border-border bg-background p-8">
                <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-accent mb-5">
                  {services.commercial.includedLabel}
                </p>
                <IncludedList items={services.commercial.included} />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="py-20 md:py-24 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="mb-12 max-w-[680px]"
            >
              <motion.p
                variants={fadeUp}
                className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
              >
                {services.process.eyebrow}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.5rem)', letterSpacing: '-0.01em' }}
              >
                {services.process.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[17px]">
                {services.process.subheadline}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="divide-y divide-border"
            >
              {services.process.steps.map((step) => (
                <motion.div key={step.id} variants={fadeUp} className="grid grid-cols-[64px_1fr] gap-5 py-7">
                  <span className="font-mono text-sm font-semibold pt-0.5 text-primary">{step.num}</span>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-[18.5px] mb-1.5">{step.title}</h3>
                    <p className="text-muted-foreground text-[15px] max-w-[56ch]">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── GUARANTEE ── */}
        <section className="py-20 md:py-24 bg-card border-y border-border">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 md:grid-cols-2 items-center"
            >
              <div>
                <motion.p
                  variants={fadeUp}
                  className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
                >
                  {services.guarantee.eyebrow}
                </motion.p>
                <motion.h2
                  variants={fadeUp}
                  className="font-heading font-bold text-foreground mb-5"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', letterSpacing: '-0.01em' }}
                >
                  {services.guarantee.headline}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-muted-foreground text-[16.5px] leading-relaxed">
                  {services.guarantee.body}
                </motion.p>
              </div>
              <motion.ul variants={stagger} className="grid gap-4">
                {services.guarantee.bullets.map((b) => (
                  <motion.li
                    key={b.id}
                    variants={fadeUp}
                    className="flex gap-3 items-start text-[15px] text-foreground rounded-xl border border-border bg-background p-4"
                  >
                    <Check size={18} className="flex-none mt-0.5 text-accent" />
                    <span>{b.text}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 md:py-24 bg-background">
          <div className="mx-auto max-w-[760px] px-7 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', letterSpacing: '-0.01em' }}
              >
                {services.cta.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[17px] mb-8">
                {services.cta.body}
              </motion.p>
              <motion.a
                variants={fadeUp}
                href={withBase(services.cta.buttonHref)}
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-[15.5px] font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
              >
                {services.cta.buttonLabel}
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
