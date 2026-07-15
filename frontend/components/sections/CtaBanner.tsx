import { Reveal } from "@/components/Reveal";

export function CtaBanner() {
  return (
    <div className="px-6 md:px-8 mb-20">
      <Reveal className="max-w-6xl mx-auto">
        <div className="rounded-[32px] py-16 px-8 text-center text-white bg-gradient-to-br from-blush-500 via-blush-400 to-lavender-400">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to take your brand to the next level?</h2>
          <p className="mt-3 text-white/85">There has never been a better time than right now.</p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <button className="rounded-full bg-white text-blush-600 px-6 py-2.5 text-sm font-semibold hover:-translate-y-0.5 transition-transform">
              Get started
            </button>
            <button className="rounded-full border border-white/50 text-white px-6 py-2.5 text-sm font-semibold hover:bg-white/10 hover:-translate-y-0.5 transition-all">
              Learn more
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
