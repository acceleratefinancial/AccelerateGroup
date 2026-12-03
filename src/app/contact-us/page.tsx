import React from "react";
import type { Metadata } from "next";
import { withPageSeo } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import HomeContact from "@/components/home/HomeContact";
import { ArrowRight, Calculator, MapPin, PhoneCall } from "lucide-react";

export const metadata: Metadata = withPageSeo("/contact-us/", {
  title: "Contact Us – Accelerate Financial Solutions",
  description:
    "Contact Accelerate Financial Solutions in Beverley, South Australia. Call (08) 8348 1000, email approvals@acceleratefinancial.com.au, or send our finance brokers a message online.",
});

export default function ContactUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333] antialiased">
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          title="Contact Us"
          eyebrow="Get In Touch"
          description="Have a question about personal lending, business finance, car buying, salary packaging, or home loans? Reach out to our Beverley, South Australia brokerage team directly."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact Us" },
          ]}
        />

        {/* Contact Info Card & Interactive Message Form */}
        <HomeContact />

        {/* Quick Actions & Directions Bar */}
        <section className="py-16 lg:py-20 bg-slate-50 border-t border-slate-100">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-[#071533] to-[#001e55] text-white p-8 sm:p-12 shadow-xl border border-slate-700/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00c5d6]/20 text-[#00c5d6] mb-3">
                  Ready To Get Started?
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                  Apply Online Or Visit Our Beverley Office
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Prefer to get pre-approved right away? Submit our secure digital application or estimate your repayments before speaking with one of our brokers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
                <Link
                  href="/apply-now"
                  className="inline-flex items-center justify-center gap-2 bg-[#00c5d6] hover:bg-[#00b0c0] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-md transition-all shadow-sm hover:shadow-md active:scale-95"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/calculator"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#071533] text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-md transition-all shadow-sm active:scale-95"
                >
                  <Calculator className="w-4 h-4 text-[#0082ca]" />
                  <span>Calculator</span>
                </Link>

                <a
                  href="https://maps.google.com/?q=113B+Ledger+Road+Beverley+South+Australia+5009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3.5 rounded-md border border-white/20 transition-all"
                >
                  <MapPin className="w-4 h-4 text-[#00c5d6]" />
                  <span>Directions</span>
                </a>

                <a
                  href="tel:0883481000"
                  className="inline-flex items-center justify-center gap-2 text-slate-200 hover:text-[#00c5d6] text-xs sm:text-sm font-bold px-3 py-3 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#00c5d6]" />
                  <span>(08) 8348 1000</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
