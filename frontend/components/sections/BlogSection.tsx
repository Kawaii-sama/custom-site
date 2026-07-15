import { Reveal } from "@/components/Reveal";

const POSTS = [
  { title: "The Secret Art of Crafting AI Prompts for Amazing Results", label: "AI Prompts", color: "text-lavender-500" },
  { title: "Master Google Veo 3 for Stunning Video Generation Insights", label: "Video AI", color: "text-mint-500" },
  { title: "Your Roadmap to an AI Career: Master the Essential Steps", label: "Career", color: "text-blush-500" },
  { title: "Generate Breathtaking AI Images From Simple Text Prompts", label: "AI Images", color: "text-lavender-500" },
  { title: "Code Smarter, Not Harder: 5 AI Tools Every Developer Needs", label: "Dev Tools", color: "text-mint-500" },
  { title: "Unlock Your Future: 7 Essential AI Roles Transforming Work", label: "AI Roles", color: "text-blush-500" },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-24 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-xl mb-12">
          <p className="eyebrow">Insights</p>
          <h2 className="text-3xl md:text-4xl font-bold">Latest from the blog.</h2>
          <p className="mt-3 text-ink-500">Practical guides on prompts, tools, and building an AI career.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 70}>
              <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:-translate-y-1 transition-transform duration-300">
                <div className={`h-32 flex items-center justify-center font-display font-bold ${post.color} bg-gradient-to-br from-lavender-100 to-mint-100 dark:from-white/5 dark:to-white/[0.02]`}>
                  {post.label}
                </div>
                <div className="p-5">
                  <span className="font-mono text-[11px] text-ink-400">20 Dec 2025</span>
                  <h4 className="mt-2 text-sm font-semibold leading-snug">{post.title}</h4>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
