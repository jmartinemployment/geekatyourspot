import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faHeadset,
  faFileInvoiceDollar,
  faShieldHalved,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Speed Meets Judgment" },
    { icon: faHeadset, color: "text-[#0B162A]", label: "Live Escalation Backup" },
    { icon: faFileInvoiceDollar, color: "text-white", label: "Predictable Per-Call Cost" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "Free Spam Filtering" },
    { icon: faChartLine, color: "text-white", label: "Proven Booking Lift" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Smith.ai is not a generic answering service. It is designed for small businesses, especially in service
        industries and legal, where every missed call is real money lost. Judging whether Smith.ai is the right
        fit for your business comes down to two things: does it handle your actual intake and escalation needs,
        and does its pricing model make sense for your call volume and lead quality requirements.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with fit. Smith.ai’s hybrid model is a match for teams that need both speed and judgment. If your
        calls are mostly straightforward, quick bookings, simple questions, Smith.ai’s AI can handle them
        end-to-end. But if you regularly face high-stakes, complex, or emotional calls, the real value is in its
        seamless escalation to live, North America-based agents. This is not a minor feature. It is the
        difference between capturing a high-value lead and losing them to a competitor because a bot could not
        handle nuance. Smith.ai’s approach is built on over a decade and 25 million calls of operational
        learning, which shows in how it handles real-world variability.</p>
      <p className="text-base text-white shadow-text pt-3">
        Smith.ai’s intake and routing logic is highly configurable, but not infinitely flexible. It is a good
        fit if you want to automate structured screening, detailed intake, and appointment booking, and if you
        use mainstream CRMs, scheduling tools, or field service platforms. If you need custom scripting or
        feature extensions outside what Smith.ai’s integration catalog supports, or if your intake process is
        radically different from standard forms, it may not be the right tool. Geek @ Your Spot LLC’s job is to map
        your actual workflows to what Smith.ai can do, so you do not end up with a system that almost fits but
        leaves gaps.</p>
      <p className="text-base text-white shadow-text pt-3">
        Smith.ai’s pricing is transparent and predictable. The platform bills per call, not per minute. This
        matters for small businesses because legal intake and service calls often run long, sometimes ten
        minutes or more. With Smith.ai, you pay the same rate for each call, no matter how complex or lengthy.
        There are no setup or cancellation fees, no charges for spam or sales calls, and no annual contracts
        required. Plans start at $300 per month for 30 calls, and a professional answering service tier is
        available at $500 per month. For businesses with unpredictable call volumes, the per-call option at $7
        per call lets you control spending without worrying about runaway bills from long conversations.</p>
      <p className="text-base text-white shadow-text pt-3">
        When comparing Smith.ai to other vendors, look at what is included for the price. Some services meter by
        the minute, which can lead to surprise costs when a valuable lead calls in with a complicated issue.
        Smith.ai’s per-call billing means you know your costs upfront. Free spam blocking and sales call
        screening are built in, so you only pay for legitimate business calls. For firms that have been burned
        by “cheap” answering services that rack up charges for junk calls, this is a real savings.</p>
      <p className="text-base text-white shadow-text pt-3">
        Case studies from Smith.ai’s own clients show what this looks like in practice. Convert It Marketing,
        based in Miami, saw its clients’ call answer rates jump from 45% to virtually 100% after switching to
        Smith.ai, a 122% improvement. For DiscoverMyBusiness, booking rates increased by 10% on average. These
        are not hypothetical numbers. They reflect what happens when every call is answered, qualified, and
        routed without delay or data loss.</p>
      <p className="text-base text-white shadow-text pt-3">
        Judging Smith.ai’s fit is not just about features or price. It is about whether the platform can deliver
        the outcomes your business needs: more booked appointments, fewer missed leads, and less time wasted on
        spam or manual data entry. If your team is losing hours every week to follow-up, cleanup, or missed
        connections, Smith.ai offers a way to turn that time into revenue.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida, the real test is what changes after Smith.ai is live. The plumber
        from the opening story no longer misses urgent calls while on a job. The office manager is not buried in
        intake forms. The team sees more qualified leads coming through, with full details logged directly into
        their systems. Costs are predictable, and the business is not paying extra for long or complicated
        calls. Smith.ai’s model is built for businesses that cannot afford to let opportunities slip away, and
        that want to know exactly what they are paying for each month.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-smith-ai-fit-for-your-business-and-the-real-cost-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Smith.ai: Fit for Your Business and the Real Cost Model
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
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
              <h2 id="how-to-judge-smith-ai-fit-for-your-business-and-the-real-cost-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Smith.ai: Fit for Your Business and the Real Cost Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
