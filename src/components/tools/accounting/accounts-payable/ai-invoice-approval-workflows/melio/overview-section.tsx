import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faFileInvoiceDollar,
  faHourglassHalf,
  faRoute,
  faScaleBalanced,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-[#C83803]", label: "Invoices waiting for sign-off" },
    { icon: faHourglassHalf, color: "text-white", label: "Delays across departments and time zones" },
    { icon: faTriangleExclamation, color: "text-[#BF5934]", label: "Missed emails and lost documents" },
    { icon: faRoute, color: "text-[#C83803]", label: "Approvals routed by set rules" },
    { icon: faScaleBalanced, color: "text-white", label: "Small and large invoices treated differently" },
    { icon: faCircleCheck, color: "text-[#BF5934]", label: "Payments made accurately and on time" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Every day, small business owners face the tedious task of manually chasing approvals for invoices and
        payments. Picture the scene: stacks of paper piling up on a cluttered desk, each one a reminder of a
        payment waiting to be processed. Each invoice demands attention, verification, and sign-off, often
        across different departments or even time zones. This old-fashioned method not only clogs the workflow
        but also increases the risk of errors. Missing an email or misplacing a document can delay critical
        payments, disrupt cash flow, and strain vendor relationships.</p>
      <p className="text-base text-white shadow-text pt-3">
        This is where automated&nbsp;<Link id={`tools-accounting-approval-workflows-melio-overview-approval-workflows${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-invoice-approval-workflows" className="text-[#C83803] hover:underline">approval workflows</Link>&nbsp;come into play, offering a solution that can transform how
        small businesses operate. By automating the routing of approvals based on set rules, like amount
        thresholds or specific vendors, businesses can streamline their processes without the constant
        back-and-forth. Tools like&nbsp;
        <a id={`tools-accounting-approval-workflows-melio-overview-melio${idSuffix}`}
          href="https://melio.com/"
          target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">
          Melio
        </a>&nbsp;enable businesses to set up these workflows quickly, ensuring that a $200 software renewal
        doesn&#39;t require the same attention as a $40,000 infrastructure invoice. The result is a smoother,
        more efficient approval process that frees up time and reduces the chance of human error.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in West Palm Beach, Broward, and Miami-Dade counties, adopting AI invoice approval workflows can be a game-changer. It means no more chasing down approvals through Slack or waiting for
        someone in a different time zone to check their email. Instead, business owners can focus on growth
        and <GlossaryLink slug="customer-satisfaction">customer satisfaction</GlossaryLink>, knowing their&nbsp;
        <GlossaryLink slug="accounts-payable">accounts payable</GlossaryLink>&nbsp;process is running smoothly
        and efficiently. This shift not only saves time but also enhances compliance and provides peace of
        mind, ensuring that every payment is processed accurately and on time.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">
                Overview
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">
                Overview
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
