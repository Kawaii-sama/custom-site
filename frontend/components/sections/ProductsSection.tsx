import { ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/Reveal";
import { fetchProducts } from "@/lib/api";
import { FALLBACK_PRODUCTS } from "@/lib/products";

const INITIALS: Record<string, string> = {
  "persona-pilot": "PP",
  "yoda-lms": "YL",
  "ai-tutor": "AT",
  "edu-assist": "EA",
  "upsc-evaluator": "UE",
};

const BADGE_GRADIENT: Record<string, string> = {
  purple: "from-lavender-500 to-lavender-300",
  mint: "from-mint-500 to-mint-300",
  pink: "from-blush-500 to-blush-200",
};

export async function ProductsSection() {
  const remote = await fetchProducts();
  const products = remote && remote.length > 0 ? remote : FALLBACK_PRODUCTS;

  return (
    <section id="products" className="py-24 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-xl mb-12">
          <p className="eyebrow">Our Products</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Straightforward products, built to suit teams of any size.
          </h2>
          <p className="mt-3 text-ink-500">
            Five focused tools, each solving one real problem well.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 80}>
              <GlowCard glowColor={product.glowColor} customSize className="w-full h-full">
                <div className="flex flex-col gap-4">
                  <span
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${BADGE_GRADIENT[product.glowColor]} text-white font-display font-bold flex items-center justify-center`}
                  >
                    {INITIALS[product.slug] ?? product.name.slice(0, 2).toUpperCase()}
                  </span>
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-lavender-100 dark:bg-white/5 text-lavender-600 dark:text-lavender-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-600 dark:text-lavender-300 group"
                >
                  Visit site
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
              </GlowCard>
            </Reveal>
          ))}

          <Reveal delay={products.length * 80}>
            <div className="w-full h-full rounded-xl2 p-6 flex flex-col gap-3 bg-gradient-to-br from-lavender-100 to-mint-100 dark:from-white/5 dark:to-white/[0.02] border border-black/5 dark:border-white/10">
              <h3 className="text-lg font-bold">Building something new?</h3>
              <p className="text-sm text-ink-500">
                Tell us what you need and we&apos;ll help you scope, design, and ship it — from
                mobile app to backend API.
              </p>
              <a href="#contact" className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-600 dark:text-lavender-300 group">
                Start a conversation
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
