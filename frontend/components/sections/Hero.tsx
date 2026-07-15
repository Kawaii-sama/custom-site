import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";

const ORBIT_NODES = [
  { label: "PP", gradient: "from-blush-500 to-blush-300", position: "top-0 left-1/2 -translate-x-1/2" },
  { label: "YL", gradient: "from-mint-500 to-mint-300", position: "top-[18%] right-0" },
  { label: "AT", gradient: "from-blush-500 to-blush-200", position: "bottom-[8%] right-[6%]" },
  { label: "EA", gradient: "from-blush-500 to-lavender-400", position: "bottom-[8%] left-[6%]" },
  { label: "UE", gradient: "from-mint-500 to-blush-400", position: "top-[18%] left-0" },
];

export function Hero() {
  return (
    <section id="top" className="pt-20 md:pt-28 pb-16 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="eyebrow">AI Arsenal Pvt. Ltd.</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.08]">
            Innovative AI solutions{" "}
            <span className="bg-gradient-to-r from-blush-500 to-lavender-500 bg-clip-text text-transparent">
              for a smarter world.
            </span>
          </h1>
          <p className="mt-6 text-lg text-ink-500 max-w-md">
            Our mission is to harness the power of AI to solve real-world problems
            and create a better future — one product at a time.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button>Get started</Button>
            <Button variant="ghost">Learn more</Button>
          </div>
          <div className="mt-11 flex flex-wrap gap-9">
            {[
              ["5", "Live products"],
              ["10k+", "Happy customers"],
              ["4", "Core AI domains"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-display font-bold text-2xl">{num}</div>
                <div className="text-xs uppercase tracking-wide text-ink-400">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative h-[420px] flex items-center justify-center">
            <div className="absolute w-[260px] h-[260px] rounded-full border border-dashed border-lavender-300 dark:border-lavender-700/50 animate-spin-slow" />
            <div className="absolute w-[380px] h-[380px] rounded-full border border-dashed border-mint-300 dark:border-mint-700/40 animate-spin-slow-rev" />

            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blush-500 to-lavender-400 shadow-2xl shadow-blush-500/30 flex items-center justify-center z-10 p-6">
              <Image src="/logo.png" alt="AI47Labs" width={80} height={80} className="brightness-0 invert" />
            </div>

            {ORBIT_NODES.map((node, i) => (
              <div
                key={node.label}
                className={`absolute ${node.position} w-16 h-16 rounded-2xl bg-white dark:bg-ink-700 shadow-lg border border-black/5 dark:border-white/5 flex items-center justify-center animate-floaty`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <span className={`w-full h-full rounded-xl bg-gradient-to-br ${node.gradient} text-white font-display font-bold text-sm flex items-center justify-center`}>
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
