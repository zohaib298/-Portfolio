import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AutoQuoteDemo from "@/components/demos/AutoQuoteDemo";

export const metadata: Metadata = {
  title: "Auto Quote — live demo",
  description:
    "Paste a customer inquiry and get a priced quotation: cached lookup, fuzzy matching, and an AI step for the rest.",
};

export default function AutoQuoteDemoPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32 md:px-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to projects
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-muted">Live demo</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-5xl">Auto Quote</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Customers send product lists in their own words. This engine reads the inquiry, pulls out quantities, and
          matches each line to the catalogue in layers — a cached lookup first, then local fuzzy matching, and only
          the lines still unmatched go to an AI model. It is the quotation engine from the ERP I run in production,
          shown here with a sample catalogue and invented prices.
        </p>
        <div className="mt-10">
          <AutoQuoteDemo />
        </div>
      </main>
      <Footer />
    </>
  );
}
