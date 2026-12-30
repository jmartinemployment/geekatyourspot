import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faCalendarCheck,
  faCoins,
  faClone,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";

export default function ToolsSection() {
  const points = [
    { icon: faComments, color: "text-white", label: "Two-Way Texting & Email" },
    { icon: faCalendarCheck, color: "text-[#0B162A]", label: "Built-In Booking Calendars" },
    { icon: faCoins, color: "text-white", label: "Per-Account vs. Per-User Pricing" },
    { icon: faClone, color: "text-[#0B162A]", label: "Pre-Built Industry Snapshots" },
    { icon: faFilter, color: "text-white", label: "Focused Deal Stage Pipelines" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Several platforms handle CRM for small businesses. Each makes a different trade-off between breadth, simplicity and price.</p>
      <h3 className="text-white pt-6 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text"><Link id={`use-cases-business-operations-ai-customer-relationship-management-crm-tools-ghl${idSuffix}`} href="/tools/business-operations/ai-customer-relationship-management-crm/gohighlevel" className="text-[#0B162A] hover:underline">GoHighLevel</Link></h3>
      <p className="text-base text-white shadow-text pt-3">
        GoHighLevel combines a CRM with two-way texting, email, booking calendars, forms, a workflow builder and AI features in one account, priced by account instead of by user. It also includes an AI website builder and pre-built setups called snapshots, so a page, the follow-up and the assistant can start from a draft for your type of business. It suits a small business that lives on inbound conversations and appointments and wants one system in place of several.</p>
      <h3 className="text-white pt-6 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text"><Link id={`use-cases-business-operations-ai-customer-relationship-management-crm-tools-pipedrive${idSuffix}`} href="/tools/marketing/pipedrive" className="text-[#0B162A] hover:underline">Pipedrive</Link></h3>
      <p className="text-base text-white shadow-text pt-3">
        Pipedrive is a sales pipeline tool with a simple, focused interface, popular with teams that mainly need to track deals through stages. It is a good fit when the sales process matters more than texting, booking and marketing in the same system.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="top-ai-crm-tools" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI CRM Tools
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="top-ai-crm-tools-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI CRM Tools
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
