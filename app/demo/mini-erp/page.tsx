import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniErpDemo from "@/components/demos/MiniErpDemo";

export const metadata: Metadata = {
  title: "Mini ERP — live demo",
  description: "Quotation to invoice to delivery challan to payment, with stock that moves — a clickable demo.",
};

export default function MiniErpDemoPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32 md:px-12">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent">
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to projects
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-muted">Live demo</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-5xl">Mini ERP</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          The core flow of the ERP I built and run in production, made clickable: create a quotation, convert it to an
          invoice, issue a delivery challan that takes the goods out of stock, and record the payment. The dashboard
          numbers update as you go. Sample customers and prices; the real system is Laravel and MySQL, this demo runs in
          your browser and resets when you reload.
        </p>
        <div className="mt-10">
          <MiniErpDemo />
        </div>
      </main>
      <Footer />
    </>
  );
}
