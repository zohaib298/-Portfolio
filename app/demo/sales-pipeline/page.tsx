import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SalesPipelineDemo from "@/components/demos/SalesPipelineDemo";

export const metadata: Metadata = {
  title: "Sales Pipeline — live demo",
  description: "Inquiry to automatic quote with datasheets, then WhatsApp follow-ups on day 3 and 7, until the order.",
};

export default function SalesPipelineDemoPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-12">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent">
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to projects
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-muted">Live demo</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-5xl">Sales Pipeline</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          How the sales pipeline in my ERP works, step by step: an inquiry arrives, a quotation is generated from it with
          the product datasheets attached, it goes out in one click, and WhatsApp follow-ups go out on their own on day 3
          and day 7 until the customer replies. Sample leads; move the clock with the day buttons.
        </p>
        <div className="mt-10">
          <SalesPipelineDemo />
        </div>
      </main>
      <Footer />
    </>
  );
}
