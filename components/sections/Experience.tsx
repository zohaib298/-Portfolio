import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const did = [
  "Built and maintain the company's Laravel ERP, used daily across its branches by the sales and operations teams.",
  "Turned emailed inquiries into quotations with product datasheets attached, sent in one click.",
  "Automated WhatsApp follow-ups, repeated after 3 and 7 days without a reply.",
  "Moved attendance, leave, overtime and monthly payroll into the same system, with salary slips.",
  "Gather requirements directly from management and staff, and stay responsible after launch.",
];

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <Reveal>
        <SectionHeading eyebrow="Experience" title="Where I've worked and studied" number="02" />

        <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[1.6fr_1fr]">
          <article>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold tracking-tight text-ink">
                ERP Software Developer &amp; Operations Executive
              </h3>
              <p className="text-sm text-muted">2025 to present</p>
            </div>
            <p className="mt-1 text-base text-muted">Fire Safety Trading (Pvt.) Ltd., Rawalpindi</p>
            <ul className="mt-6 flex flex-col gap-3 text-base leading-relaxed text-muted">
              {did.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="max-w-prose">{line}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col gap-8 lg:border-l lg:border-line lg:pl-10">
            <div>
              <h3 className="font-semibold text-ink">Full Stack Web Development</h3>
              <p className="mt-1 text-base leading-relaxed text-muted">
                PNY Trainings, 6-month certified course
                <br />
                2025 to 2026
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">FSc (ICS)</h3>
              <p className="mt-1 text-base leading-relaxed text-muted">
                Kallar Kahar Science College, Chakwal
                <br />
                2023
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Languages</h3>
              <p className="mt-1 text-base leading-relaxed text-muted">
                Urdu and Punjabi (native), English (professional)
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
