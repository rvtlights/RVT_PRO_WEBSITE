import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import contact from '@/content/pages/contact.json';
import { SITE_ORIGIN, FORM_ENDPOINT, withBase } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const iconMap: Record<string, React.ReactNode> = {
  phone: <Phone size={20} />,
  mail: <Mail size={20} />,
  'map-pin': <MapPin size={20} />,
  clock: <Clock size={20} />,
};

const inputClass =
  'w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors';

export default function ContactPage() {
  const url = `${SITE_ORIGIN}/contact`;
  const title = 'Contact Us — RVT Lights Pro';
  const description =
    'Get in touch with RVT Lights Pro for professional holiday lighting in Central Maryland. Call (240) 875-0448 or send us a message — we respond within 1–2 business days.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${url}#webpage`,
    name: title,
    url,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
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
        <section className="bg-background border-b border-border py-16 md:py-20">
          <div className="mx-auto max-w-[760px] px-7 text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
              >
                {contact.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.01em' }}
              >
                {contact.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-[52ch] mx-auto">
                {contact.hero.subheadline}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── DETAILS + FORM ── */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] items-start"
            >
              {/* Contact details */}
              <motion.ul variants={stagger} className="grid gap-5">
                {contact.details.map((d) => {
                  const value = d.href ? (
                    <a href={d.href} className="text-primary hover:underline">
                      {d.value}
                    </a>
                  ) : (
                    <span className="text-foreground">{d.value}</span>
                  );
                  return (
                    <motion.li
                      key={d.id}
                      variants={fadeUp}
                      className="rounded-2xl border border-border bg-card p-5"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex-none mt-0.5 text-primary">{iconMap[d.icon]}</span>
                        <div>
                          <p className="font-mono text-[11.5px] font-semibold tracking-[0.12em] uppercase text-muted-foreground mb-1.5">
                            {d.label}
                          </p>
                          <p className="text-[15.5px] font-semibold">{value}</p>
                          {d.note && (
                            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{d.note}</p>
                          )}
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Message form */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-border bg-card p-8">
                <h2 className="font-heading font-bold text-foreground text-[22px] mb-1.5">
                  {contact.form.headline}
                </h2>
                <p className="text-sm text-muted-foreground mb-6">{contact.form.subheadline}</p>

                <form action={FORM_ENDPOINT} method="POST" className="space-y-5">
                  <input type="hidden" name="_subject" value="New Contact Message — RVT Lights Pro" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="text"
                    name="_honey"
                    className="absolute left-[-9999px] opacity-0"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label htmlFor="ct-name" className="block text-sm font-semibold text-foreground mb-1.5">
                      Full name <span className="text-primary">*</span>
                    </label>
                    <input type="text" id="ct-name" name="Name" required autoComplete="name" className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="ct-email" className="block text-sm font-semibold text-foreground mb-1.5">
                      Email address <span className="text-primary">*</span>
                    </label>
                    <input type="email" id="ct-email" name="Email" required autoComplete="email" className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="ct-phone" className="block text-sm font-semibold text-foreground mb-1.5">
                      Phone number <span className="text-muted-foreground font-normal">(optional)</span>
                    </label>
                    <input type="tel" id="ct-phone" name="Phone" autoComplete="tel" className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="ct-message" className="block text-sm font-semibold text-foreground mb-1.5">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="ct-message"
                      name="Message"
                      required
                      className={`${inputClass} resize-y min-h-[120px]`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full py-4 text-[15.5px] font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
                  >
                    {contact.form.submitLabel}
                  </button>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── QUOTE CTA ── */}
        <section className="py-16 md:py-20 bg-card border-t border-border">
          <div className="mx-auto max-w-[760px] px-7 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
              >
                {contact.quoteCta.eyebrow}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-heading font-bold text-foreground mb-4"
                style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', letterSpacing: '-0.01em' }}
              >
                {contact.quoteCta.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-[16.5px] mb-8">
                {contact.quoteCta.body}
              </motion.p>
              <motion.a
                variants={fadeUp}
                href={withBase(contact.quoteCta.buttonHref)}
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-[15.5px] font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
              >
                {contact.quoteCta.buttonLabel}
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
