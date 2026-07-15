"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { submitContactForm } from "@/lib/api";

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = new FormData(e.currentTarget);
    try {
      await submitContactForm({
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        email: String(form.get("email") ?? ""),
        message: String(form.get("message") ?? ""),
      });
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="rounded-[28px] p-8 md:p-12 grid md:grid-cols-2 gap-12 bg-gradient-to-br from-blush-100 to-lavender-100 dark:from-white/5 dark:to-white/[0.02] border border-black/5 dark:border-white/10">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="text-2xl md:text-3xl font-bold">Question not answered above?</h2>
              <p className="mt-3 text-ink-500">Reach out and we&apos;ll get back to you shortly.</p>

              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-ink-500">contact@ai47labs.com</div>
                </div>
                <div>
                  <div className="font-semibold">Ghaziabad office</div>
                  <div className="text-ink-500">
                    F. No 10068, Plot GH03, 16th Avenue, Sec-16C, Gaur Chhipyana, Ghaziabad, Uttar Pradesh
                  </div>
                </div>
                <div>
                  <div className="font-semibold">Noida office</div>
                  <div className="text-ink-500">D-301, Prateek Wisteria, Sector 77, Noida</div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <div className="flex gap-3.5">
                <input
                  name="firstName"
                  required
                  placeholder="First name"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-ink-900/60 focus:outline-none focus:border-blush-500 transition-colors"
                />
                <input
                  name="lastName"
                  required
                  placeholder="Last name"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-ink-900/60 focus:outline-none focus:border-blush-500 transition-colors"
                />
              </div>
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-ink-900/60 focus:outline-none focus:border-blush-500 transition-colors"
              />
              <textarea
                name="message"
                placeholder="Comment or message"
                rows={4}
                className="px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-ink-900/60 focus:outline-none focus:border-blush-500 transition-colors resize-y"
              />
              <Button type="submit" disabled={status === "loading"} className="w-full">
                {status === "loading" ? "Sending…" : "Submit"}
              </Button>

              {status === "success" && (
                <p className="text-sm text-mint-600 font-medium">
                  Thanks! Your message has been received — the NestJS API stored it and we&apos;ll reply soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-rose-600 font-medium">
                  {errorMsg || "Couldn't reach the API. Is the backend running on :4000?"}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
