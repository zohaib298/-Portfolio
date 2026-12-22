"use client";

import { ArrowDown, Download } from "lucide-react";
import ConstellationBackground from "@/components/ConstellationBackground";
import RadarGraphic from "@/components/RadarGraphic";
import SocialRow from "@/components/SocialRow";
import Portrait from "@/components/Portrait";
import { StaggerGroup, StaggerItem } from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center overflow-x-clip pt-28 pb-12 lg:min-h-[88vh]"
    >
      {/* Background layer: constellation pattern, clipped so it never bleeds */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden opacity-50">
        <ConstellationBackground />
      </div>

      <StaggerGroup
        trigger="mount"
        stagger={0.1}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.35fr_1fr] lg:px-20"
      >
        <div className="flex flex-col gap-6">
          <StaggerItem>
            <p className="text-[1.0625rem] font-medium text-accent">
              Laravel developer, ERP and business automation
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-balance text-ink md:text-display-lg">
              I build the software businesses run on
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              I built, and run, the ERP a multi-branch trading company uses every day for
              quotations, invoices, inventory, HR and sales follow-up. I work in the same business,
              so I see the problem before I write the code.
            </p>
          </StaggerItem>

          <StaggerItem className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent-strong px-7 py-3.5 text-base font-semibold text-white transition-shadow duration-200 hover:shadow-glow-md active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              See my projects <ArrowDown className="h-4 w-4" strokeWidth={2.25} />
            </a>
            <a
              href="/resume.pdf"
              download="Zohaib_Mustafa_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-base/60 px-7 py-3.5 text-base font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              <Download className="h-4 w-4" strokeWidth={2} /> Download CV
            </a>
          </StaggerItem>

          <StaggerItem className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
            <SocialRow />
            <p className="text-sm text-muted">Islamabad, Pakistan. Open to new roles.</p>
          </StaggerItem>
        </div>

        <StaggerItem className="relative flex justify-center lg:justify-end">
          <div className="relative w-60 sm:w-75 lg:w-90">
            <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-96 w-full bg-[radial-gradient(circle,rgba(232,67,43,0.2)_0%,rgba(232,67,43,0)_70%)]" />
            <RadarGraphic className="absolute left-1/2 top-1/2 -z-10 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 opacity-70" />
            <Portrait />
          </div>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
