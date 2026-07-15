import { Reveal } from "@/components/Reveal";

function Pill({ dot, children }: { dot: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-lavender-100/70 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:-translate-y-0.5 hover:bg-lavender-100 dark:hover:bg-white/10 transition-all">
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {children}
    </span>
  );
}

function IllustrationBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl2 min-h-[320px] flex items-center justify-center bg-gradient-to-br from-lavender-100 to-mint-100 dark:from-white/5 dark:to-white/[0.02] border border-black/5 dark:border-white/10 shadow-xl shadow-lavender-500/5">
      {children}
    </div>
  );
}

export function VisionSection() {
  return (
    <>
      <section id="vision" className="py-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <IllustrationBox>
              <svg viewBox="0 0 100 100" className="w-40 h-40 text-blush-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="50" cy="20" r="7" /><circle cx="20" cy="55" r="7" /><circle cx="80" cy="55" r="7" /><circle cx="50" cy="85" r="7" />
                <path d="M50 27v14M23 60l24 8M77 60l-24 8M50 41L26 51M50 41l24 10" />
              </svg>
            </IllustrationBox>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Vision</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug">
              To be a leading provider of AI solutions that transform the way businesses operate.
            </h2>
            <p className="mt-4 text-ink-500">
              Paving the way for a smarter, more connected world — built on real capability, not hype.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill dot="bg-lavender-500">Computer Vision</Pill>
              <Pill dot="bg-mint-500">NLP</Pill>
              <Pill dot="bg-blush-400">GPT</Pill>
              <Pill dot="bg-lavender-500">Machine Learning</Pill>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <Reveal className="order-2 md:order-1">
            <p className="eyebrow">Integrations</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug">
              Compatible with all your favorite software tools.
            </h2>
            <p className="mt-4 text-ink-500">
              Full integration and support for most popular tools and platforms. Missing
              something? Let us know and we&apos;ll happily add support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill dot="bg-lavender-500">eCommerce plugins</Pill>
              <Pill dot="bg-mint-500">Analytics</Pill>
              <Pill dot="bg-blush-400">CMS integration</Pill>
              <Pill dot="bg-lavender-500">Custom integrations</Pill>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 md:order-2">
            <IllustrationBox>
              <svg viewBox="0 0 100 100" className="w-40 h-40 text-mint-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="14" y="14" width="30" height="30" rx="8" /><rect x="56" y="14" width="30" height="30" rx="8" />
                <rect x="14" y="56" width="30" height="30" rx="8" /><rect x="56" y="56" width="30" height="30" rx="8" />
                <path d="M44 29h12M29 44v12M71 44v12M44 71h12" />
              </svg>
            </IllustrationBox>
          </Reveal>
        </div>
      </section>
    </>
  );
}
