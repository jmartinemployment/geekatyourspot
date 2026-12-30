import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faClipboardCheck,
  faGaugeHigh,
  faLock,
  faUserCheck,
} from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faGaugeHigh, color: "text-[#C83803]", label: "High Invoice Volume Fit" },
  { icon: faUserCheck, color: "text-white", label: "Mobile Approval Routing" },
  { icon: faLock, color: "text-[#C83803]", label: "Role-Based Audit Trails" },
  { icon: faClipboardCheck, color: "text-white", label: "Assess Current Bottlenecks" },
  { icon: faBullseye, color: "text-[#C83803]", label: "Aligned Operational Goals" },
];
export default function RightFitSection() {
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        AvidXchange is particularly well-suited for small businesses that handle a high volume of invoices
        and payments. Its AI payment execution capabilities help businesses reduce manual tasks,
        allowing teams to focus on strategic initiatives rather than administrative duties. However, it may
        not be necessary for businesses with minimal accounts payable volume or those that do not require the
        advanced features AvidXchange offers.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that experience frequent payment errors or delays due to manual processes, AvidXchange
        can be a transformative solution. By automating payments, businesses can improve accuracy and
        timeliness, which in turn strengthens supplier relationships and enhances cash flow management. The
        platform&#39;s real-time payment status updates and supplier support services further contribute to
        its appeal for businesses looking to streamline their payment processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, AvidXchange may not be the best fit for businesses with highly specialized payment needs that
        require custom solutions beyond what the platform offers. In such cases, businesses might consider
        alternatives that provide more tailored services, though potentially at a higher cost or with more
        complex integrations.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering AvidXchange, the next step is to assess their current accounts payable
        processes and identify specific pain points that the platform could address. This evaluation will
        help determine whether AvidXchange&#39;s features align with their operational needs and financial
        goals. Engaging with a consultancy like Geek @ Your Spot LLC can provide further insight into how
        AvidXchange can be effectively integrated into existing workflows, ensuring a smooth transition and
        maximizing the platform&#39;s benefits.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to adopt AvidXchange should be guided by a clear understanding of its
        potential impact on your business&#39;s efficiency and supplier relationships. By weighing the
        platform&#39;s capabilities against your specific needs, you can make a decision that supports your
        business&#39;s growth and operational success.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-payment-execution-avidxchange-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How do you pay vendors today: check, ACH, card or a mix?</li>
        <li>How many payments a month, roughly?</li>
        <li>Who approves a payment before it goes out?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-accounting-accounts-payable-ai-payment-execution-avidxchange-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-automated-payment-execution-transforms-your-bottom-line" className="text-[#C83803] hover:underline">AI Payment Execution Benefits</Link> places AvidXchange at two points in the payment cycle: routing approved bills to the right decision-maker by amount or vendor, with mobile approval so nobody waits on a desk, and the role-based access and audit trails that settle who owns reconciliation and who signs off on a payment. The post also names it as the partner for a business that wants support through the transition. The assessment in our <Link id={`tools-accounting-accounts-payable-ai-payment-execution-avidxchange-xlink-pillar${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-payment-execution" className="text-[#C83803] hover:underline">AI Payment Execution</Link> guide decides first whether your payment volume and error rate make that transition worth it, before any integration work begins.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-avidxchange-the-right-choice-for-your-business">
                Is AvidXchange the Right Choice for Your Business?
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#024059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-avidxchange-the-right-choice-for-your-business-lg">
                Is AvidXchange the Right Choice for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
