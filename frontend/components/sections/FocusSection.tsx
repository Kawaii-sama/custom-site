import { Reveal } from "@/components/Reveal";

export function FocusSection() {
  return (
    <section className="py-20 px-6 md:px-8 bg-lavender-100/60 dark:bg-white/[0.03]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative h-[340px]">
            <div className="absolute top-0 left-0 w-[68%] h-[72%] rounded-2xl bg-gradient-to-br from-lavender-200 to-lavender-100 dark:from-white/10 dark:to-white/5 border border-black/5 dark:border-white/10 shadow-xl flex items-center justify-center z-10">
              <svg viewBox="0 0 100 100" className="w-24 h-24 text-lavender-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <rect x="32" y="32" width="36" height="36" rx="6" />
                <path d="M50 14v12M50 74v12M14 50h12M74 50h12M24 24l9 9M76 24l-9 9M24 76l9-9M76 76l-9-9" />
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 w-[54%] h-[58%] rounded-2xl bg-gradient-to-br from-mint-200 to-blush-100 dark:from-white/10 dark:to-white/5 border-4 border-lavender-50 dark:border-ink-900 shadow-xl flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-mint-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M50 18l6.5 19.5H77L61 49l6 19-17-12-17 12 6-19-16-11.5h20.5Z" />
              </svg>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">Why AI47Labs</p>
          <h2 className="text-2xl md:text-3xl font-bold leading-snug">
            Helping you focus on what really matters.
          </h2>
          <p className="mt-4 text-ink-500">
            We build intuitive AI tools that enhance productivity, efficiency, and
            profitability — so your team can work smarter, not harder.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Create social post", "Create job application", "Create cover letter", "Create blog post"].map(
              (chip) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 hover:-translate-y-0.5 transition-transform"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
