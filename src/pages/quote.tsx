import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Check, Camera } from 'lucide-react';
import quote from '@/content/pages/quote.json';
import { SITE_ORIGIN, FORM_ENDPOINT } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const inputClass =
  'w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground';

export default function QuotePage() {
  const url = `${SITE_ORIGIN}/quote`;
  const title = 'Free Holiday Lighting Quote | RVT Lights Pro — Central Maryland';
  const description =
    'Request a free, no-obligation holiday lighting quote from RVT Lights Pro. Tell us about your property and upload a photo — we respond within 1–2 business days.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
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
        <h1 className="sr-only">Free Holiday Lighting Quote — RVT Lights Pro</h1>
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1160px] px-7">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] items-start"
            >
              {/* Intro */}
              <div>
                <motion.p
                  variants={fadeUp}
                  className="font-mono text-[12.5px] font-semibold tracking-[0.14em] uppercase text-primary mb-3"
                >
                  {quote.eyebrow}
                </motion.p>
                <motion.h2
                  variants={fadeUp}
                  className="font-heading font-bold text-foreground mb-5"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', letterSpacing: '-0.01em' }}
                >
                  {quote.headline}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-muted-foreground text-[16.5px] mb-7">
                  {quote.body}
                </motion.p>
                <motion.ul variants={stagger} className="grid gap-4">
                  {quote.bullets.map((b) => (
                    <motion.li
                      key={b.id}
                      variants={fadeUp}
                      className="flex gap-3 items-start text-sm text-foreground"
                    >
                      <Check size={18} className="flex-none mt-0.5 text-accent" />
                      <span>{b.text}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Form card */}
              <motion.div variants={fadeUp} className="bg-card border border-border rounded-2xl p-8">
                <form
                  action={FORM_ENDPOINT}
                  method="POST"
                  encType="multipart/form-data"
                  className="space-y-5"
                >
                  <input type="hidden" name="_subject" value="New Free Quote Request — RVT Lights Pro" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="text"
                    name="_honey"
                    className="absolute left-[-9999px] opacity-0"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="q-name" className="block text-sm font-semibold text-foreground mb-1.5">
                        Full name
                      </label>
                      <input type="text" id="q-name" name="Name" required autoComplete="name" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="block text-sm font-semibold text-foreground mb-1.5">
                        Phone number
                      </label>
                      <input type="tel" id="q-phone" name="Phone" required autoComplete="tel" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="q-email" className="block text-sm font-semibold text-foreground mb-1.5">
                      Email
                    </label>
                    <input type="email" id="q-email" name="Email" required autoComplete="email" className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="q-address" className="block text-sm font-semibold text-foreground mb-1.5">
                      Home address
                    </label>
                    <input
                      type="text"
                      id="q-address"
                      name="Address"
                      placeholder="Street, city, ZIP"
                      required
                      autoComplete="street-address"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="q-details" className="block text-sm font-semibold text-foreground mb-1.5">
                      Tell us about your project
                    </label>
                    <textarea
                      id="q-details"
                      name="Project Details"
                      placeholder="Roofline only? Trees and a wreath? Rough size of the house? Anything helps."
                      className={`${inputClass} resize-y min-h-[96px]`}
                    />
                  </div>

                  <div>
                    <label htmlFor="q-photo" className="block text-sm font-semibold text-foreground mb-1.5">
                      Upload a photo of your house{' '}
                      <span className="text-muted-foreground font-normal">(optional)</span>
                    </label>
                    <div className="border-2 border-dashed border-border rounded-xl p-5 text-center bg-background">
                      <input
                        type="file"
                        id="q-photo"
                        name="attachment1"
                        accept="image/*"
                        className="sr-only"
                      />
                      <label
                        htmlFor="q-photo"
                        className="inline-flex items-center gap-2 cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <Camera size={14} />
                        Choose photo
                      </label>
                      <p className="text-xs text-muted-foreground mt-2">
                        A daytime photo of the front of your house works best. JPG or PNG, up to 5 MB.
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full py-4 text-[15.5px] font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
                  >
                    {quote.submitLabel}
                  </button>
                  <p className="text-xs text-muted-foreground text-center">{quote.fineprint}</p>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
