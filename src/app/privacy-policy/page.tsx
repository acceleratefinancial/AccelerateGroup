import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import PrivacyPolicyTabs from "@/components/privacy/PrivacyPolicyTabs";
import {
  ShieldCheck,
  Lock,
  FileText,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  Calendar,
} from "lucide-react";

type EntityKey = "solutions" | "loans";

interface EntityConfig {
  key: EntityKey;
  name: string;
  abn: string;
  acl?: string;
  lastUpdated: string;
  includeAfca: boolean;
  closingNote: string;
}

const ENTITY_CONFIGS: Record<EntityKey, EntityConfig> = {
  solutions: {
    key: "solutions",
    name: "Accelerate Financial Solutions Pty Ltd",
    abn: "ABN 52 121 487 465",
    acl: "Australian Credit Licence 389963",
    lastUpdated: "December 2026",
    includeAfca: true,
    closingNote:
      "Accelerate Financial Solutions Pty Ltd provides finance broking and credit assistance services. We are not a credit provider unless expressly stated otherwise. Loan approvals and credit decisions remain subject to individual lender assessment and approval.",
  },
  loans: {
    key: "loans",
    name: "Accelerate Loans Pty Ltd",
    abn: "ABN 47 164 684 333",
    lastUpdated: "December 2026",
    includeAfca: false,
    closingNote:
      "Accelerate Loans Pty Ltd provides referral services for finance broking and credit assistance services. We are not a credit provider unless expressly stated otherwise. Loan approvals and credit decisions remain subject to individual lender assessment and approval.",
  },
};

function PolicyDocument({ entity }: { entity: EntityConfig }) {
  return (
    <article className="space-y-8">
      {/* Header Banner */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00c5d6]/10 text-[#0082ca]">
            <ShieldCheck className="w-4 h-4 text-[#00c5d6]" />
            Official Policy
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
            <Calendar className="w-3.5 h-3.5 text-[#00c5d6]" />
            Last Updated: {entity.lastUpdated}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#06122d]">
          Privacy Policy – {entity.name}
        </h2>
        <div className="text-slate-600 text-xs sm:text-sm mt-2 space-y-0.5 font-medium">
          <p>{entity.abn}</p>
          {entity.acl && <p>{entity.acl}</p>}
        </div>
      </div>

      {/* 1. ABOUT THIS PRIVACY POLICY */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          1. About This Privacy Policy
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          {entity.name} (&ldquo;Accelerate&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy and maintaining the confidentiality and security of your personal information.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          This Privacy Policy explains how we collect, hold, use, disclose and otherwise handle your personal information, including credit-related information, in accordance with the Privacy Act 1988 (Cth), the Australian Privacy Principles (APPs), the Privacy (Credit Reporting) Code 2014 and other applicable laws.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          By engaging us to provide credit assistance, finance broking services, financial product referrals, or related services, you consent to the collection, use, and disclosure of your personal information in accordance with this Privacy Policy.
        </p>
      </section>

      {/* 2. PERSONAL INFORMATION WE COLLECT */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          2. Personal Information We Collect
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may collect personal information including:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Name</li>
          <li>Date of birth</li>
          <li>Residential and postal address</li>
          <li>Email address</li>
          <li>Telephone number</li>
          <li>Driver&apos;s licence and identification details</li>
          <li>Employment and occupation details</li>
          <li>Income and financial information</li>
          <li>Tax residency information</li>
          <li>Bank account details</li>
          <li>Assets and liabilities</li>
          <li>Transaction history</li>
          <li>Information relating to your financial objectives and requirements</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
          Where necessary to arrange credit, we may also collect:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Details of dependants and household members</li>
          <li>Existing loan and credit commitments</li>
          <li>Credit history information</li>
          <li>Repayment history information</li>
          <li>Information relating to guarantees and security providers</li>
        </ul>
      </section>

      {/* 3. CREDIT-RELATED INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          3. Credit-Related Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may collect and hold credit information and credit eligibility information to assess and process applications for finance and to provide credit assistance.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Credit-related information may include:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Consumer credit reports</li>
          <li>Repayment history information</li>
          <li>Default information</li>
          <li>Court judgments</li>
          <li>Bankruptcy and insolvency information</li>
          <li>Hardship arrangement information</li>
          <li>Serious credit infringements</li>
          <li>Publicly available credit information</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
          We may obtain this information from credit reporting bodies, lenders, and other authorised sources.
        </p>
      </section>

      {/* 4. WHY WE COLLECT YOUR INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          4. Why We Collect Your Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We collect, hold, and use your personal information for purposes including:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Providing finance and credit assistance services</li>
          <li>Assessing your eligibility for credit</li>
          <li>Identifying and verifying your identity</li>
          <li>Assisting with loan applications</li>
          <li>Submitting applications to lenders</li>
          <li>Managing our relationship with you</li>
          <li>Communicating with you regarding your application or existing finance arrangements</li>
          <li>Meeting legal and regulatory obligations</li>
          <li>Managing risk and preventing fraud</li>
          <li>Internal administration and record keeping</li>
          <li>Direct marketing where permitted by law</li>
        </ul>
      </section>

      {/* 5. HOW WE COLLECT INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          5. How We Collect Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We collect personal information directly from you wherever practical.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may also collect information from:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Finance aggregators</li>
          <li>Lenders and credit providers</li>
          <li>Credit reporting bodies</li>
          <li>Accountants</li>
          <li>Solicitors</li>
          <li>Employers</li>
          <li>Referees</li>
          <li>Government agencies</li>
          <li>Public registers</li>
          <li>Identity verification providers</li>
          <li>Other persons authorised by you</li>
        </ul>
      </section>

      {/* 5A. IDENTITY VERIFICATION AND ANTI-MONEY LAUNDERING OBLIGATIONS */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          5A. Identity Verification and Anti-Money Laundering Obligations
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We are required to comply with the Anti-Money Laundering and Counter-Terrorism Financing Act 2006 (Cth).
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          To satisfy these obligations, we may collect and verify information relating to your identity and source of funds. This may include obtaining copies of identification documents and conducting electronic verification checks using authorised third-party verification providers.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where required by law, we may disclose information to regulatory authorities, enforcement agencies and organisations involved in identity verification and fraud prevention.
        </p>
      </section>

      {/* 6. DISCLOSURE OF PERSONAL INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          6. Disclosure of Personal Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may disclose your personal information to:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Lenders and credit providers</li>
          <li>Mortgage insurers</li>
          <li>Finance aggregators</li>
          <li>Settlement agents</li>
          <li>Solicitors and accountants</li>
          <li>Valuers</li>
          <li>Credit reporting bodies</li>
          <li>Identity verification providers</li>
          <li>Service providers and contractors</li>
          <li>Auditors and professional advisers</li>
          <li>Regulators and government authorities</li>
          <li>Debt recovery agencies</li>
          <li>Persons acting under your authority</li>
          <li>Other persons where required or permitted by law</li>
        </ul>
      </section>

      {/* 7. OVERSEAS DISCLOSURE */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          7. Overseas Disclosure
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may engage third-party service providers, cloud storage providers, software providers, and technology platforms that store or process personal information outside Australia.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Personal information collected by us may be stored, processed, or accessed in Australia and the United States of America (USA), and in other countries where our technology providers, cloud service providers and business partners maintain infrastructure or operations from time to time.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where we disclose personal information to overseas recipients, we take reasonable steps to ensure those recipients handle the information in a manner consistent with the Privacy Act 1988 (Cth), the Australian Privacy Principles and applicable contractual confidentiality and security obligations.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          By providing us with your personal information, you acknowledge that overseas recipients may be located in jurisdictions that do not have privacy laws equivalent to those in Australia.
        </p>
      </section>

      {/* 8. CREDIT REPORTING BODIES */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          8. Credit Reporting Bodies
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          The credit reporting bodies we may deal with include:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>
            Equifax Pty Ltd –{" "}
            <a
              href="https://www.equifax.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0082ca] hover:text-[#00c5d6] hover:underline font-medium"
            >
              www.equifax.com.au
            </a>
          </li>
          <li>
            Experian Australia Credit Services Pty Ltd –{" "}
            <a
              href="https://www.experian.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0082ca] hover:text-[#00c5d6] hover:underline font-medium"
            >
              www.experian.com.au
            </a>
          </li>
          <li>
            illion Australia Pty Ltd –{" "}
            <a
              href="https://www.illion.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0082ca] hover:text-[#00c5d6] hover:underline font-medium"
            >
              www.illion.com.au
            </a>
          </li>
        </ul>
      </section>

      {/* 9. NOTIFIABLE MATTERS */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          9. Notifiable Matters
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may exchange credit-related information with credit reporting bodies and lenders to assess applications for finance and manage credit arrangements.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          If you fail to meet your repayment obligations or commit a serious credit infringement, we may disclose this information to a credit reporting body.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          You may request that a credit reporting body:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Does not use your information for pre-screening credit offers</li>
          <li>Places a ban period on your credit report if you believe you are a victim of fraud</li>
        </ul>
      </section>

      {/* 10. AUTOMATED DECISION-MAKING AND ARTIFICIAL INTELLIGENCE */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          10. Automated Decision-Making and Artificial Intelligence
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may use automated technologies, including artificial intelligence (AI), machine learning tools, and other computer-based systems, to assist us in providing finance broking, credit assistance, lending support, compliance monitoring, fraud prevention, and customer service functions.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          The types of personal information that may be used by these systems include:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Identity and contact details</li>
          <li>Employment information</li>
          <li>Income and financial information</li>
          <li>Banking information</li>
          <li>Asset and liability information</li>
          <li>Credit-related information</li>
          <li>Information contained in documents provided by you</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
          These technologies may be used to assist with:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Identity verification and fraud detection</li>
          <li>Document recognition and data extraction</li>
          <li>Application processing</li>
          <li>Assessment of application completeness</li>
          <li>Serviceability assessments</li>
          <li>Product matching</li>
          <li>Customer service enquiries</li>
          <li>Compliance and quality assurance</li>
          <li>Cybersecurity monitoring</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
          Where automated processing contributes to a decision that could reasonably be expected to significantly affect your rights or interests, those outcomes will be reviewed by appropriately authorised personnel or by the relevant lender before any final credit decision is made.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We do not rely solely on AI or automated systems to approve or decline credit applications. Final lending decisions are made by the relevant lender.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where we use AI or automated systems provided by third-party providers, including providers located overseas, we take reasonable steps to ensure those providers handle personal information in accordance with applicable privacy laws.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          You may contact us at{" "}
          <a
            href="mailto:info@acceleratefinancial.com.au"
            className="text-[#0082ca] hover:text-[#00c5d6] font-semibold hover:underline"
          >
            info@acceleratefinancial.com.au
          </a>{" "}
          if you would like further information about our use of AI or automated decision-making technologies.
        </p>
      </section>

      {/* 10A. RETENTION OF INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          10A. Retention of Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We retain personal information for as long as required for the purposes for which it was collected and to comply with legal, regulatory, accounting and reporting obligations.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where we are no longer required to retain personal information under applicable laws or regulatory requirements, we will take reasonable steps to destroy the information or ensure that it is de-identified.
        </p>
      </section>

      {/* 11. DIRECT MARKETING */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          11. Direct Marketing
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may use your personal information to provide information about:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Finance products</li>
          <li>Interest rate updates</li>
          <li>Business updates</li>
          <li>New services</li>
          <li>Promotional offers</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
          Electronic marketing communications will be sent in accordance with the Spam Act 2003 (Cth).
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          You may opt out of receiving marketing communications at any time by contacting us at{" "}
          <a
            href="mailto:info@acceleratefinancial.com.au"
            className="text-[#0082ca] hover:text-[#00c5d6] font-semibold hover:underline"
          >
            info@acceleratefinancial.com.au
          </a>{" "}
          or using the unsubscribe facility provided.
        </p>
      </section>

      {/* 12. ACCESS TO AND CORRECTION OF INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          12. Access to and Correction of Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          You may request access to personal information we hold about you and request correction of inaccurate, incomplete, or outdated information.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We generally respond within 14 days.
        </p>
      </section>

      {/* 13. GOVERNMENT IDENTIFIERS */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          13. Government Identifiers
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where we collect government-issued identifiers, including Tax File Numbers, we only use and disclose them as required or permitted by law.
        </p>
      </section>

      {/* 14. SENSITIVE INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          14. Sensitive Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We only collect sensitive information with your consent or where otherwise permitted by law.
        </p>
      </section>

      {/* 15. SECURITY OF INFORMATION */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          15. Security of Information
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We take reasonable steps to protect personal information from:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>Misuse</li>
          <li>Interference</li>
          <li>Loss</li>
          <li>Unauthorised access</li>
          <li>Modification</li>
          <li>Disclosure</li>
        </ul>
      </section>

      {/* 16. NOTIFIABLE DATA BREACHES */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          16. Notifiable Data Breaches
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Where a data breach is likely to result in serious harm, we will comply with the Notifiable Data Breaches Scheme under the Privacy Act and notify affected individuals and the OAIC where required.
        </p>
      </section>

      {/* 17. COOKIES AND WEBSITE ANALYTICS */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          17. Cookies and Website Analytics
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may collect information relating to:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed">
          <li>IP addresses</li>
          <li>Browser type</li>
          <li>Device information</li>
          <li>Website usage statistics</li>
          <li>Pages viewed</li>
          <li>Referral sources</li>
        </ul>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
          You may disable cookies via your browser settings, although this may affect functionality.
        </p>
      </section>

      {/* 18. LENDER PANEL AND AGGREGATOR DISCLOSURE */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          18. Lender Panel and Aggregator Disclosure
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          As part of our finance broking services, we may provide your information to lenders, mortgage insurers, finance aggregators, and related service providers for the purpose of assessing and arranging finance.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may receive commissions and other payments from lenders in connection with finance products arranged by us. Details of applicable remuneration will be disclosed in accordance with the National Consumer Credit Protection Act 2009 (Cth).
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Further information regarding our services, fees, commissions, dispute resolution procedures, and responsible lending obligations is contained in our Credit Guide.
        </p>
      </section>

      {/* 18A. REFERRERS AND INTRODUCERS */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          18A. Referrers and Introducers
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may receive personal information from referrers, introducers, motor vehicle dealerships, accountants, solicitors, financial advisers, and other business partners where you have authorised them to provide your information to us.
        </p>
      </section>

      {/* 19. COMPLAINTS */}
      <section className="space-y-4 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          19. Complaints
        </h3>
        {entity.includeAfca && (
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {entity.name} is a member of the Australian Financial Complaints Authority (AFCA).
          </p>
        )}
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          If you believe we have breached the Privacy Act, the Australian Privacy Principles or otherwise mishandled your personal information or credit-related information, you may lodge a complaint with us.
        </p>

        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1">
          <p className="font-bold text-[#06122d]">Privacy Officer</p>
          <p>{entity.name}</p>
          <p>113B Ledger Road</p>
          <p>Beverley SA 5009</p>
          <p className="pt-1">
            Email:{" "}
            <a
              href="mailto:info@acceleratefinancial.com.au"
              className="text-[#0082ca] hover:text-[#00c5d6] font-bold hover:underline"
            >
              info@acceleratefinancial.com.au
            </a>
          </p>
        </div>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We will acknowledge your complaint within 7 days and aim to provide a final response within 30 days.
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          If you are not satisfied with our response, you may contact:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {entity.includeAfca && (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1">
              <p className="font-bold text-[#06122d]">
                Australian Financial Complaints Authority (AFCA)
              </p>
              <p>
                Phone:{" "}
                <a href="tel:1800931678" className="text-[#0082ca] hover:underline font-medium">
                  1800 931 678
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://www.afca.org.au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0082ca] hover:underline font-medium"
                >
                  www.afca.org.au
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@afca.org.au"
                  className="text-[#0082ca] hover:underline font-medium"
                >
                  info@afca.org.au
                </a>
              </p>
            </div>
          )}

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#06122d]">
              Office of the Australian Information Commissioner (OAIC)
            </p>
            <p>
              Phone:{" "}
              <a href="tel:1300363992" className="text-[#0082ca] hover:underline font-medium">
                1300 363 992
              </a>
            </p>
            <p>
              Website:{" "}
              <a
                href="https://www.oaic.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0082ca] hover:underline font-medium"
              >
                www.oaic.gov.au
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 20. CHANGES TO THIS PRIVACY POLICY */}
      <section className="space-y-3 border-b border-slate-100 pb-7">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          20. Changes to This Privacy Policy
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, and regulatory obligations. The current version will be available on our website.
        </p>
      </section>

      {/* CONTACT US */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#06122d] uppercase tracking-tight">
          Contact Us
        </h3>
        <div className="p-6 rounded-2xl bg-cyan-50/50 border border-cyan-100 text-sm text-slate-700 space-y-3">
          <div>
            <p className="font-bold text-[#06122d] text-base">{entity.name}</p>
            <p>{entity.abn}</p>
            {entity.acl && <p>{entity.acl}</p>}
          </div>
          <div>
            <p className="font-semibold text-[#06122d]">Registered Office:</p>
            <p>113B Ledger Road</p>
            <p>Beverley SA 5009</p>
          </div>
          <div className="space-y-0.5">
            <p>
              Email:{" "}
              <a
                href="mailto:info@acceleratefinancial.com.au"
                className="text-[#0082ca] hover:text-[#00c5d6] font-bold hover:underline"
              >
                info@acceleratefinancial.com.au
              </a>
            </p>
            <p>
              Website:{" "}
              <a
                href="https://www.acceleratefinancial.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0082ca] hover:text-[#00c5d6] font-bold hover:underline"
              >
                www.acceleratefinancial.com.au
              </a>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-cyan-200/70">
            {entity.closingNote}
          </p>
        </div>
      </section>
    </article>
  );
}

export default function PrivacyPolicyPage() {
  const sidebar = (
    <>
      {/* Related Documents Widget */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
        <h4 className="text-base font-bold text-[#06122d] mb-4 pb-2 border-b border-slate-200">
          Related Compliance Links
        </h4>
        <ul className="space-y-3 text-sm">
          <li>
            <a
              href="/forms"
              className="flex items-center justify-between text-slate-700 hover:text-[#00c5d6] transition-colors font-medium group"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#00c5d6]" />
                Forms &amp; Documents
              </span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </li>
          <li>
            <a
              href="https://acceleratefinancial.com.au/Forms/Privacy-Consent.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-slate-700 hover:text-[#00c5d6] transition-colors font-medium group"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[#00c5d6]" />
                Privacy Consent (PDF)
              </span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </li>
        </ul>
      </div>

      {/* Secure Application CTA */}
      <div className="bg-gradient-to-br from-[#071533] to-[#001e55] rounded-2xl p-6 text-white shadow-md border border-slate-700/60">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#00c5d6]/20 text-[#00c5d6] mb-3">
          <Lock className="w-3.5 h-3.5" />
          256-Bit Encrypted
        </div>
        <h4 className="text-lg font-bold text-white mb-2">
          Ready to Apply?
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed mb-5">
          Your financial data is protected with bank-grade encryption across our secure online application.
        </p>
        <a
          href="/apply-now"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm bg-[#00c5d6] text-white hover:bg-[#00b0c0] shadow-sm transition-all"
        >
          Start Digital Application
        </a>
      </div>

      {/* Office Direct Contacts Card */}
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs sm:text-sm text-slate-600">
        <h5 className="font-bold text-[#06122d] uppercase tracking-wider text-xs">
          Office Contacts
        </h5>
        <div className="flex items-start gap-2 pt-1">
          <MapPin className="w-4 h-4 text-[#00c5d6] shrink-0 mt-0.5" />
          <span>113B Ledger Road, Beverley SA 5009</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-[#00c5d6] shrink-0" />
          <a href="tel:0883481000" className="hover:text-[#00c5d6] font-semibold">
            (08) 8348 1000
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#00c5d6] shrink-0" />
          <a href="mailto:info@acceleratefinancial.com.au" className="hover:text-[#00c5d6] break-all">
            info@acceleratefinancial.com.au
          </a>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333] antialiased">
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          title="Privacy Policies"
          eyebrow="Compliance & Data Protection"
          description="We take the privacy and confidentiality of our clients very seriously. Read the complete policies governing how personal and financial information is handled across our business entities."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Privacy Policies" },
          ]}
        />

        <PrivacyPolicyTabs
          solutionsContent={<PolicyDocument entity={ENTITY_CONFIGS.solutions} />}
          loansContent={<PolicyDocument entity={ENTITY_CONFIGS.loans} />}
          sidebar={sidebar}
        />
      </main>

      <Footer />
    </div>
  );
}
