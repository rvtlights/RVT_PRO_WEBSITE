import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import faq from '@/content/pages/faq.json';
import { SITE_ORIGIN, withBase } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export default function FaqPage() {
  const site = SITE_ORIGIN;
  const url = `${site}/faq`;
  const title = 'FAQ — RVT Lights Pro';
  const description = 'Answers to common questions about our holiday lighting installation, in-season repairs, takedown, and pricing.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#webpage`,
    name: title,
    url,
    isPartOf: { '@id': `${site}/#website` },
    about: { '@id': `${site}/#organization` },
    mainEntity: faq.sections.flatMap((sec) =>
      sec.questions.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: { '@type': 'Answer', text: q.answer },
      }))
    ),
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
        {/* Hero */}
        <section className="bg-background border-b border-border py-16 md:py-24">
          <div className="mx-auto max-w-[760px] px-7 text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p variants={fadeUp} className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3">
                {faq.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.01em' }}
              >
                {faq.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-[48ch] mx-auto">
                {faq.hero.subheadline}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[760px] px-7">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid gap-14"
            >
              {faq.sections.map((sec) => (
                <motion.div key={sec.id} variants={fadeUp}>
                  <h2 className="font-heading font-bold text-foreground text-[22px] mb-6 pb-3 border-b border-border">
                    {sec.title}
                  </h2>
                  <div className="grid gap-2">
                    {sec.questions.map((q) => (
                      <FaqAccordion key={q.id}>
                        <span className="font-semibold text-foreground text-[15px]">{q.question}</span>
                        <span>{q.answer}</span>
                      </FaqAccordion>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-card border-t border-border">
          <div className="mx-auto max-w-[760px] px-7 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-background text-primary mb-5">
                <MessageCircle size={22} />
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-heading font-bold text-foreground text-[26px] mb-3">
                {faq.cta.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground mb-7">
                {faq.cta.body}
              </motion.p>
              <motion.div variants={fadeUp}>
                <a
                  href={withBase(faq.cta.buttonHref)}
                  className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
                >
                  {faq.cta.buttonLabel}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

function FaqAccordion({ children }: { children: [React.ReactNode, React.ReactNode] }) {
  const [open, setOpen] = useState(false);
  const [questionNode, answerNode] = children;

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-card hover:bg-background transition-colors duration-150"
        aria-expanded={open}
      >
        {questionNode}
        <ChevronDown
          size={18}
          className="flex-none text-muted-foreground transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-1 bg-card border-t border-border">
          <p className="text-muted-foreground text-[15px] leading-relaxed">{answerNode}</p>
        </div>
      )}
    </div>
  );
}
