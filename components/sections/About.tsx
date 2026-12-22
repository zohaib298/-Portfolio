import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <Reveal>
        <SectionHeading eyebrow="About" title="How I work, and with what" number="03" />

        <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="flex max-w-prose flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              I start with the person doing the job by hand. Because I handle operations in the same
              business my software serves, I can watch where time is lost, build a fix, and see whether people really use it.
            </p>
            <p>
              I use Claude Code every day to build and debug. I decide what to build, check the
              result, and stay responsible for it once it is live.
            </p>
            <p>
              I am looking for a developer or automation role in Pakistan, in the Gulf or remote,
              ideally somewhere that wants manual work turned into working software.
            </p>
          </div>

          <dl className="flex flex-col divide-y divide-line border-y border-line">
            {skillGroups.map(({ label, skills }) => (
              <div key={label} className="grid grid-cols-1 gap-x-6 gap-y-2 py-4 sm:grid-cols-[9.5rem_1fr]">
                <dt className="font-semibold text-ink">{label}</dt>
                <dd className="text-base leading-relaxed text-muted">{skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
