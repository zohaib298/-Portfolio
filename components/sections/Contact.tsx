"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { socialItems } from "@/lib/data";
import { EMAIL } from "@/lib/site";

const linkedin = socialItems.find((item) => item.label === "LinkedIn");
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Contact from your portfolio")}`;

const secondary =
  "inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-base font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard access: the address is on screen and can be selected by hand.
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <Reveal>
        <SectionHeading eyebrow="Contact" title="Hiring, or have work to automate?" number="04" />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          Tell me about the role or the task that takes your team too long. Email goes straight to
          my own inbox.
        </p>

        <p className="mt-8">
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-xl font-semibold text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-300 hover:text-accent sm:text-3xl"
          >
            {EMAIL}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-strong px-6 py-3 text-base font-semibold text-white transition-shadow duration-200 hover:shadow-glow-md active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          >
            <Mail className="h-4 w-4" strokeWidth={2} /> Write in Gmail
          </a>
          <button type="button" onClick={copy} className={secondary}>
            {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={2} />}
            <span aria-live="polite">{copied ? "Address copied" : "Copy address"}</span>
          </button>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={secondary}>
              <FaLinkedinIn className="h-4 w-4" /> LinkedIn
            </a>
          )}
          <a href="/resume.pdf" download="Zohaib_Mustafa_CV.pdf" className={secondary}>
            <Download className="h-4 w-4" strokeWidth={2} /> Download CV
          </a>
        </div>
      </Reveal>
    </section>
  );
}
