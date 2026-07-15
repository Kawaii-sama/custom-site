import Image from "next/image";
import { Twitter, Facebook, Youtube, Instagram } from "lucide-react";

const PAGES = [
  { label: "About", href: "#vision" },
  { label: "Blogs", href: "#blog" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

const AI_LINKS = ["AI Prompt", "AI Toolkits", "AI Essentials", "AI Content Studio"];

const PRODUCTS = [
  { label: "Persona Pilot", href: "https://personapilot.in/" },
  { label: "Yoda LMS", href: "https://appdev.yodalms.com/" },
  { label: "AI Tutor", href: "https://tutor.aipersonaz.com/" },
  { label: "Edu Assist", href: "https://eduassist-website.vercel.app/" },
  { label: "UPSC Evaluator", href: "https://fe-essay.onrender.com/" },
];

const TERMS = ["Terms and Conditions", "Privacy Policy"];

const PARTNERS = ["Stocksbaba", "BigUniversities", "AI47Labs", "TheBharatPost", "KKG Foundation", "PromotoAI", "D2C Bot"];

export function Footer() {
  return (
    <footer className="pt-16 pb-8 px-6 md:px-8 bg-lavender-100/60 dark:bg-white/[0.03] border-t border-black/5 dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10">
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-display font-bold text-lg">
              <span className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center p-1.5">
                <Image src="/logo.png" alt="AI47Labs" width={28} height={28} />
              </span>
              AI47Labs
            </a>
            <p className="mt-4 text-sm text-ink-500 max-w-xs">
              Streamline your workflow with our leading SaaS platform. Trusted by over 10,000
              happy customers.
            </p>
            <p className="mt-4 text-sm">
              <strong>AI Arsenal Pvt. Ltd.</strong>
              <br />
              <span className="text-ink-500">contact@ai47labs.com</span>
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Facebook, Youtube, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-ink-500 hover:bg-blush-500 hover:text-white hover:border-blush-500 hover:-translate-y-0.5 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FootCol title="Pages" items={PAGES.map((p) => ({ label: p.label, href: p.href }))} />
          <FootCol title="AI" items={AI_LINKS.map((label) => ({ label, href: "#" }))} />
          <FootCol title="Products" items={PRODUCTS} external />
          <FootCol title="Terms" items={TERMS.map((label) => ({ label, href: "#" }))} />
        </div>

        <div className="mt-12 pt-6 border-t border-black/5 dark:border-white/10 flex flex-wrap justify-between gap-3 text-sm text-ink-500">
          <p>© Copyright 2023 · AI Arsenal Pvt. Ltd. · All rights reserved.</p>
        </div>
        <p className="mt-4 text-xs text-ink-400">
          Also part of the family: {PARTNERS.map((p, i) => (
            <span key={p}>
              <a href="#" className="hover:text-blush-500">{p}</a>
              {i < PARTNERS.length - 1 && " · "}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}

function FootCol({
  title,
  items,
  external,
}: {
  title: string;
  items: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h5 className="text-xs uppercase tracking-wider text-ink-400 mb-4">{title}</h5>
      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-sm text-ink-500 hover:text-blush-500 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
