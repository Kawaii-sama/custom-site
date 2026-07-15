"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "What is AI47Labs?",
    a: "AI47Labs is an AI-based SaaS product that offers a suite of innovative tools to help individuals and businesses with their AI solutions.",
  },
  {
    q: "How does the Personal Branding Bot work?",
    a: "It uses natural language processing and machine learning to generate personalized social media posts based on inputs such as keywords, tone, and desired platform.",
  },
  {
    q: "How much does the Personal Branding Bot cost?",
    a: "It's available on a subscription basis, with pricing plans starting at $9.99 per month.",
  },
  {
    q: "Is there a free trial available?",
    a: "Yes — we offer a 7-day free trial for new users to test it out and see if it's a good fit.",
  },
  {
    q: "What social platforms are supported?",
    a: "Currently LinkedIn and Twitter, with plans to expand to other platforms in the future.",
  },
  {
    q: "Is it customizable?",
    a: "Yes — you can customize generated posts by specifying tone, style, and specific keywords or phrases.",
  },
  {
    q: "Is it suitable for businesses of all sizes?",
    a: "Yes — from small startups to large enterprises.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6 md:px-8">
      <div className="max-w-3xl mx-auto">
        <Reveal className="mb-10">
          <p className="eyebrow">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold">Frequently asked questions.</h2>
        </Reveal>

        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={i * 40}>
              <div className="border-b border-black/5 dark:border-white/10 py-5">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left font-semibold"
                >
                  {item.q}
                  <Plus
                    size={18}
                    className={`shrink-0 text-lavender-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? "200px" : "0px", marginTop: isOpen ? "10px" : "0px" }}
                >
                  <p className="text-sm text-ink-500">{item.a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
