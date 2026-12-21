import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HrPayrollDemo from "@/components/demos/HrPayrollDemo";

export const metadata: Metadata = {
  title: "HR & Payroll — live demo",
  description: "A month of attendance turned into payroll and salary slips, with rules you can change.",
};

export default function HrPayrollDemoPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-12">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent">
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to projects
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-muted">Live demo</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-5xl">HR &amp; Payroll</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          The HR module from the ERP I built, made clickable. Mark a month of attendance, set the rules — how many lates
          make a day, paid leaves, overtime rate — and watch payroll and the salary slip recalculate. Sample employees and
          salaries; it runs in your browser.
        </p>
        <div className="mt-10">
          <HrPayrollDemo />
        </div>
      </main>
      <Footer />
    </>
  );
}
