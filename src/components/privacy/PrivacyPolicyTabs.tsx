"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";

type EntityKey = "solutions" | "loans";

interface PrivacyPolicyTabsProps {
  solutionsContent: React.ReactNode;
  loansContent: React.ReactNode;
  sidebar: React.ReactNode;
}

export default function PrivacyPolicyTabs({
  solutionsContent,
  loansContent,
  sidebar,
}: PrivacyPolicyTabsProps) {
  const pathname = usePathname();
  const initialTab: EntityKey = pathname?.includes("accelerate-loans")
    ? "loans"
    : "solutions";
  const [activeTab, setActiveTab] = useState<EntityKey>(initialTab);

  return (
    <>
      {/* Tab Selection Section */}
      <section className="py-10 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00c5d6] block mb-1">
                Select Business Entity
              </span>
              <p className="text-sm font-semibold text-[#06122d]">
                Click the links below to view the specific Privacy Policies related to our business entities:
              </p>
            </div>

            <div className="inline-flex p-1 bg-slate-200/80 rounded-xl">
              <button
                type="button"
                onClick={() => setActiveTab("solutions")}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "solutions"
                    ? "bg-white text-[#06122d] shadow-sm"
                    : "text-slate-600 hover:text-[#06122d]"
                }`}
              >
                Accelerate Financial Solutions
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("loans")}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "loans"
                    ? "bg-white text-[#06122d] shadow-sm"
                    : "text-slate-600 hover:text-[#06122d]"
                }`}
              >
                Accelerate Loans Pty Ltd
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Body */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-8 space-y-10">
              {activeTab === "solutions" ? solutionsContent : loansContent}
            </div>
            <div className="lg:col-span-4 space-y-6">{sidebar}</div>
          </div>
        </div>
      </section>
    </>
  );
}
