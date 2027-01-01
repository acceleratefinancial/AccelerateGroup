import React from "react";
import type { Metadata } from "next";
import { withPageSeo } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import SectionEyebrow from "@/components/shared/SectionEyebrow";
import {
  ArrowRight,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = withPageSeo("/forms/", {
  title: "Application Documents – Accelerate Financial Solutions",
  description:
    "Find out how to receive your Credit Guide and Privacy Consent, start an online application, or contact Accelerate Financial Solutions about application documents.",
});

export default function FormsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333] antialiased">
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          title="Application Documents"
          eyebrow="Application Information"
          description="Find out how application documents are provided and how to contact our team for help with your next steps."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Application Documents" },
          ]}
        />

        {/* Application Document Information */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <SectionEyebrow text="Documentation" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#06122d] leading-tight mb-3">
                Receiving Your Application Documents
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                Our team provides the Credit Guide and Privacy Consent when we first email you about your finance enquiry. These documents form part of the process when proceeding to an application.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                If you need these documents or help with application information, contact our team. Your broker will explain which documents are needed and how to provide them.
              </p>
              <Link
                href="/contact-us/"
                className="inline-flex items-center gap-2 text-[#0082ca] hover:text-[#00c5d6] font-bold"
              >
                Contact Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Digital Application Option */}
        <section className="py-14 bg-[#f8fafc] border-t border-slate-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#071533] to-[#001e55] rounded-3xl p-8 sm:p-10 text-white shadow-xl border border-slate-700/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#00c5d6]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00c5d6]/20 text-[#00c5d6] mb-3">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Start Your Application
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Digital Loan Application
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    You can start your application online. Contact our team if you would like help before proceeding.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                  <Link
                    href="/apply-now"
                    className="inline-flex items-center justify-center gap-2 bg-[#00c5d6] hover:bg-[#00b0c0] text-white text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-md active:scale-95 text-center"
                  >
                    <span>Apply Online</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="https://acceleratefinancial.ambitioncloud.com.au/s/vv0dxrqg8h"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-slate-300 hover:text-white text-xs font-semibold px-4 py-2.5 border border-slate-700 hover:border-slate-500 rounded-xl transition-colors text-center"
                  >
                    <span>Direct Portal Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Submission Guidelines & Contact */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <SectionEyebrow text="Document Support" />
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#06122d] mb-4">
                Questions About Your Documents?
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                For questions about your application documents, contact our team using the details below. Follow your broker&apos;s instructions when providing completed documents or supporting information.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-8">
                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-[#e6fafc] text-[#00c5d6] flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    By Email
                  </div>
                  <a
                    href="mailto:approvals@acceleratefinancial.com.au"
                    className="text-sm font-bold text-[#06122d] hover:text-[#00c5d6] break-all transition-colors"
                  >
                    approvals@acceleratefinancial.com.au
                  </a>
                </div>

                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-[#e6fafc] text-[#00c5d6] flex items-center justify-center mb-3">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    By Phone
                  </div>
                  <a
                    href="tel:0883481000"
                    className="text-sm font-bold text-[#06122d] hover:text-[#00c5d6] transition-colors"
                  >
                    (08) 8348 1000
                  </a>
                </div>

                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-[#e6fafc] text-[#00c5d6] flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Office / Mail
                  </div>
                  <p className="text-sm font-bold text-[#06122d]">
                    113B Ledger Road, Beverley SA 5009
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
