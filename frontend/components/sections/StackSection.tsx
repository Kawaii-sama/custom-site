import { Reveal } from "@/components/Reveal";

const CARDS = [
  {
    tag: "Web frontend",
    title: "Next.js + React",
    body: "Server-rendered marketing pages for SEO, with client-side interactivity for the product grid, FAQ, and dark mode.",
    badges: ["Next.js", "React", "TypeScript"],
  },
  {
    tag: "Mobile",
    title: "React Native",
    body: "Shared component patterns and typed API contracts let the same product data power a companion mobile app.",
    badges: ["React Native", "TypeScript"],
  },
  {
    tag: "Backend",
    title: "NestJS on Node.js",
    body: "A modular, testable NestJS service exposes clean RESTful APIs for products, blog posts, and the contact form.",
    badges: ["NestJS", "Node.js", "REST"],
  },
  {
    tag: "Data",
    title: "MongoDB + PostgreSQL",
    body: "MongoDB stores flexible content (products, posts); PostgreSQL handles relational data like leads and accounts.",
    badges: ["MongoDB", "PostgreSQL", "MERN"],
  },
];

export function StackSection() {
  return (
    <section id="stack" className="py-24 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-xl mb-12">
          <p className="eyebrow">Proposed architecture</p>
          <h2 className="text-3xl md:text-4xl font-bold">How this is built, end to end.</h2>
          <p className="mt-3 text-ink-500">
            A type-safe, modular stack matched to the site&apos;s real needs: fast content,
            a real product directory, mobile-ready APIs, and room to grow.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 90}>
              <div className="h-full rounded-2xl p-6 bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:-translate-y-1 hover:border-blush-300 dark:hover:border-blush-600 transition-all duration-300">
                <div className="font-mono text-[11px] uppercase tracking-wide text-blush-500">{card.tag}</div>
                <h4 className="mt-2 font-bold">{card.title}</h4>
                <p className="mt-2 text-sm text-ink-500">{card.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {card.badges.map((b) => (
                    <span key={b} className="font-mono text-[11px] px-2 py-1 rounded-md bg-lavender-100 dark:bg-white/5 text-ink-500">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
