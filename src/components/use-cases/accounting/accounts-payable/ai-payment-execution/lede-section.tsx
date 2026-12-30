import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowTrendUp,
  faCircleCheck,
  faFileInvoiceDollar,
  faShieldHalved,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function LedeSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-[#C83803]", label: "Centralized bill intake" },
    { icon: faTriangleExclamation, color: "text-white", label: "Fewer errors and late fees" },
    { icon: faCircleCheck, color: "text-[#BF5934]", label: "Streamlined bill approvals" },
    { icon: faShieldHalved, color: "text-[#C83803]", label: "Transparent secure payments" },
    { icon: faArrowTrendUp, color: "text-white", label: "Time back for growth" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the example of Lisa, a small business owner who finds herself drowning in a sea of invoices every
        month. Each document
        represents countless hours of manual data entry, potential errors, and the looming threat of late
        fees. For Lisa, the <GlossaryLink slug="accounts-payable">accounts payable</GlossaryLink>&nbsp;process has
        become a bottleneck, consuming time she doesn&#39;t have and creating stress she doesn&#39;t need.
        This is a common struggle among small businesses in West Palm Beach, Broward, and Miami-Dade counties,
        where limited staff and resources make efficient payment execution a daunting task.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Payment Execution changes everything. By shifting from manual to automated processes,
        businesses like Lisa&#39;s can centralize bill intake, approvals, and payment execution. This not only
        reduces errors and speeds up payments but also liberates business owners to focus on growth rather
        than paperwork. This page lays out how this transition can redefine business efficiency, saving you
        time and reducing costs while keeping your payment processes transparent and secure.</p>
      <p className="text-base text-white shadow-text pt-3">For a shorter overview, read <Link id={`use-cases-accounting-payment-execution-lede-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-automated-payment-execution-transforms-your-bottom-line" className="text-[#C83803] hover:underline">AI Payment Execution Benefits</Link> on our blog.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="breaking-free-from-manual-payment-nightmares" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Breaking Free from Manual Payment Nightmares
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center min-h-screen">
              <ul className="flex flex-col items-center gap-8 text-center">
                {points.map((point) => (
                  <li key={point.label} className="flex flex-col items-center">
                    <FontAwesomeIcon
                      icon={point.icon}
                      className={point.color}
                      style={{ width: "5.5rem", height: "5.5rem" }}
                    />
                    <p className="pt-3 text-lg font-bold uppercase tracking-wide text-white shadow-text">
                      {point.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-7">
              <h2 id="breaking-free-from-manual-payment-nightmares-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Breaking Free from Manual Payment Nightmares
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
