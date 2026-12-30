import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGaugeHigh,
  faFileInvoiceDollar,
  faHeadset,
  faClipboardCheck,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function TransformsSection() {
  const points = [
    { icon: faGaugeHigh, color: "text-[#C83803]", label: "Proactive Nexus Tracking" },
    { icon: faFileInvoiceDollar, color: "text-white", label: "Done-for-You Filings" },
    { icon: faHeadset, color: "text-[#C83803]", label: "Dedicated Tax Team" },
    { icon: faClipboardCheck, color: "text-white", label: "Rooftop-Level Precision" },
    { icon: faRocket, color: "text-[#C83803]", label: "Zero Weekly Busywork" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Zamp is built for small businesses that need to handle multi-state
        sales&nbsp;tax compliance&nbsp;but cannot afford a
        dedicated tax department. Instead of handing you software and a to-do list, Zamp takes ownership of the
        entire compliance process, so you do not have to. Every part of the workflow that once drained hours
        from your week, tracking thresholds, registering in new states, filing returns, responding to notices,
        is now handled by a team of tax specialists and an intelligent platform working together. Your role
        narrows to oversight and approval, not execution or <GlossaryLink slug="troubleshooting" className="text-[#0B162A] hover:underline">troubleshooting</GlossaryLink>.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first thing Zamp takes off your plate is nexus monitoring. The platform connects to your sales
        channels, Shopify, Amazon, BigCommerce, Magento, and leading ERPs, and pulls in transaction data across
        all of them. Instead of checking each system and updating spreadsheets, you see a real-time dashboard
        that tracks economic and physical nexus in every state. Zamp alerts you when you approach 80% of a
        state’s threshold, giving you time to plan. When you cross the line, Zamp’s team files the registration
        paperwork and adds the new state to your compliance calendar. You do not log into state portals or chase
        paperwork, Zamp handles it.</p>
      <p className="text-base text-white shadow-text pt-3">
        Product mapping is another job you no longer need to manage. Zamp’s onboarding specialists manually
        review your product catalog and map each item to the correct tax code for every state. This prevents
        misclassification errors that can lead to over- or under-collection, which are common audit triggers. If
        you sell&nbsp;SaaS, apparel, supplements, or other products
        with complex rules, Zamp ensures each one is classified correctly for every jurisdiction. The platform’s
        AI reviews your data for anomalies, and tax professionals validate the results before returns are filed.</p>
      <p className="text-base text-white shadow-text pt-3">
        Filings and remittance are fully managed. Zamp prepares, files, and remits sales tax returns in every
        state where you have nexus. There are no per-filing fees or surprise add-ons, one flat fee covers all
        filings, registrations, and ongoing compliance, even as your business grows into new states or channels.
        This predictability means you can budget for compliance as you scale, without worrying about cost spikes
        or hidden charges.</p>
      <p className="text-base text-white shadow-text pt-3">
        Notice management is where Zamp stands apart from self-service software. States send tax notices by mail
        or electronically, each with its own deadline and requirements. Zamp monitors state portals daily,
        digitizes physical mail, and tracks every notice in a searchable system. When a notice arrives, Zamp’s
        team interprets it, responds to the agency, and resolves the issue, so you are not left deciphering
        legal language or missing deadlines. If an audit is triggered, Zamp prepares audit-ready documentation,
        supports your filing positions, and communicates directly with the state. Your team stays informed but
        does not have to manage the back-and-forth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integrations are handled by Zamp’s platform and onboarding team. Whether you sell through Shopify,
        Amazon, or a custom&nbsp;<GlossaryLink slug="erp" className="text-[#0B162A] hover:underline">ERP</GlossaryLink>, Zamp connects directly to your
        systems, imports historical data for prior-period coverage, and ensures that changes in your sales
        channels, like updated Shopify tax rules, flow into your compliance workflow without breaking filings.
        All sales channels sync into your accounting system, like QuickBooks, for unified compliance. You do not
        have to reconcile conflicting data from multiple sources or worry about missing transactions.</p>
      <p className="text-base text-white shadow-text pt-3">
        The time savings are concrete. Beeya, for example, reports spending only five minutes per month on sales
        tax after switching to Zamp. Annmarie Skin Care has seen eight months of accurate and timely filing
        across 45 state accounts. MoonBrew was able to regain control of their accounts and compliance after
        being locked out by previous bookkeepers. These are not isolated cases, they reflect what happens when a
        managed service takes ownership of the process end to end.</p>
      <p className="text-base text-white shadow-text pt-3">
        Support is direct and accessible. You have a dedicated account manager and tax specialists available by
        phone or email, not a ticket queue or rotating agents. When something looks off before a return is
        filed, Zamp’s professionals investigate and resolve discrepancies before submission, so errors are
        caught early and do not become audit risks. Your only job is to review and approve what Zamp prepares,
        not to chase down issues or interpret notices.</p>
      <blockquote cite="https://zamp.com/compare/zamp-vs-yonda" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        Registrations, filings, notices, and audits are fully handled, so accountability is clear and nothing
        falls back on your team.</blockquote>
      <p className="text-base text-white shadow-text pt-3">
        Pricing is designed for small businesses that need to scale. Instead of variable charges for each
        transaction, filing, or new state, Zamp offers a flat, predictable fee that covers all compliance work.
        This means you can expand into new states or channels without worrying about escalating costs or budget
        surprises. The structure is clear from the start, so you know what you are paying for and what is
        included.</p>
      <p className="text-base text-white shadow-text pt-3">
        In practice, Zamp removes the need for manual tracking, product mapping, portal management, and notice
        resolution. You do not hire a CPA or train staff to become tax experts. You do not spend nights updating
        spreadsheets or mornings calling state agencies. Zamp’s platform and team handle every step, so your
        week is freed up to focus on sales, product, and customers, not compliance. The risk of missed filings,
        misclassified products, and unresolved notices is replaced by a system that owns the outcome and stands
        behind every return. For small teams in South Florida, this is not just a time saver, it is a way to
        scale sales without scaling audit risk or compliance overhead.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-zamp-removes-the-pain-of-ai-multi-state-sales-tax" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Zamp Removes the Pain of AI Multi-State Sales Tax
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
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
              <h2 id="how-zamp-removes-the-pain-of-ai-multi-state-sales-tax-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Zamp Removes the Pain of AI Multi-State Sales Tax
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
