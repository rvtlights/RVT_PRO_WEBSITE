import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import { SITE_ORIGIN, CONTACT, withBase } from '@/lib/site';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

/**
 * Landing page after a form POST to /api/submit.
 *
 * The handler redirects here on success, and here with ?error=1 when the
 * lead could not be emailed — in that case the visitor needs a way to
 * reach the business that doesn't depend on the form working.
 */
export default function ThankYouPage() {
  const [failed, setFailed] = useState(false);

  // Read on the client only: this page is prerendered, so the query
  // string isn't known at build time.
  useEffect(() => {
    setFailed(new URLSearchParams(window.location.search).get('error') === '1');
  }, []);

  const title = failed ? 'Something went wrong — RVT Lights Pro' : 'Thank you — RVT Lights Pro';

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href={`${SITE_ORIGIN}/thank-you`} />
      </Helmet>

      <main>
        <section className="bg-background py-24 md:py-32">
          <div className="mx-auto max-w-[640px] px-7 text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              {failed ? (
                <>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-card text-destructive mb-6">
                    <AlertTriangle size={26} />
                  </div>
                  <h1
                    className="font-heading font-bold text-foreground mb-4"
                    style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.4rem)', letterSpacing: '-0.01em' }}
                  >
                    We couldn&apos;t send your request
                  </h1>
                  <p className="text-muted-foreground text-[17px] leading-relaxed mb-8">
                    Something went wrong on our end, and your details may not have reached us.
                    Please give us a call or send an email directly — we&apos;d hate to miss you.
                  </p>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-card text-accent mb-6">
                    <CheckCircle size={26} />
                  </div>
                  <h1
                    className="font-heading font-bold text-foreground mb-4"
                    style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.4rem)', letterSpacing: '-0.01em' }}
                  >
                    Thanks — we&apos;ve got it!
                  </h1>
                  <p className="text-muted-foreground text-[17px] leading-relaxed mb-8">
                    Thanks for considering us for your holiday decoration needs. We&apos;ve sent a
                    confirmation to your inbox, and we&apos;ll be reaching out soon to introduce
                    ourselves, capture your design ideas, and walk you through the process.
                  </p>
                </>
              )}

              <div className="rounded-2xl border border-border bg-card p-6 mb-8">
                <p className="text-sm text-muted-foreground mb-3">Reach us any time</p>
                <p className="text-[17px] font-semibold">
                  <a href={CONTACT.phoneHref} className="text-primary hover:underline">
                    {CONTACT.phone}
                  </a>
                  <span className="text-muted-foreground px-2">·</span>
                  <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">
                    {CONTACT.email}
                  </a>
                </p>
              </div>

              <a
                href={withBase('/')}
                className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-xl transition-all duration-150"
              >
                Back to home
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
