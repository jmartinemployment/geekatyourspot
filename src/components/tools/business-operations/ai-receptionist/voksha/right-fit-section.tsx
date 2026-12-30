import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faClock,
  faCoins,
  faLock,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
export default function RightFitSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Local Service Fit" },
    { icon: faClock, color: "text-white", label: "Always-On Front Desk" },
    { icon: faCoins, color: "text-[#C83803]", label: "Starts at $14/Month" },
    { icon: faLock, color: "text-white", label: "HIPAA on Enterprise Plan" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Right-Sized Local Setup" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Voksha is built for small, service-based businesses that need every call answered but cannot justify
        hiring extra staff or paying enterprise software rates. The pricing, setup, and feature set are all
        aimed at teams who want to solve the missed-call problem without adding complexity or risk. If you are a
        law firm, dental practice, salon, real estate agency, restaurant, or HVAC company in South Florida,
        Voksha is designed with your workflow in mind. It covers the basics: taking calls, booking appointments,
        qualifying leads, and logging every interaction so nothing falls through the cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that see the most value from Voksha are those where a missed call is a missed sale, and
        where staff cannot afford to be pulled away from customers or urgent work. If your team is small, maybe
        just you and an assistant, or a handful of people who wear multiple hats, Voksha fills the front desk
        role reliably, day and night. You do not need to train anyone, manage schedules, or worry about sick
        days. The system is always on, always consistent, and always follows your script.</p>
      <p className="text-base text-white shadow-text pt-3">
        Voksha is also a fit for businesses with unpredictable or variable call volumes. Because the platform
        charges by the call, not by the minute, you are not penalized for busy weeks or left paying for unused
        capacity in slow months. There is no contract or minimum term, so you can scale up or down without risk.
        This is especially useful for seasonal businesses, or those that have growth spurts and do not want to
        renegotiate software licenses every quarter.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are, however, situations where Voksha is not the right tool. If your business requires
        deep&nbsp;CRM&nbsp;integrations, highly customized workflows, or
        multi-channel engagement (chat, SMS, email, social) all in one platform, Voksha’s focused approach may
        feel limiting. The system is not built to replace a full-service call center or to handle complex
        customer journeys that span multiple channels and departments. For businesses that want advanced
        analytics, custom reporting, or integrations with industry-specific platforms beyond what Voksha
        currently offers, another tool may fit better.</p>
      <p className="text-base text-white shadow-text pt-3">
        Medical practices that need HIPAA-compliant handling for every call should note that Voksha’s HIPAA
        support is available only on the Enterprise plan. For most small clinics, the Starter or Premium plans
        will cover the basics, but if regulatory compliance is a non-negotiable, confirm the details before
        deploying. Similarly, if your business needs a receptionist who can handle sensitive, emotional, or
        highly nuanced conversations, where human judgment is required, then a live receptionist service,
        despite the higher cost, may be worth it.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are not sure whether Voksha fits your workflow, the next step is to look at your call volume, the
        types of calls you receive, and what happens when you miss a call. Compare your actual numbers against
        Voksha’s pricing and feature set, and weigh them against the alternatives. If your team spends more time
        dealing with missed calls, message pads, and lost leads than serving customers, Voksha can return those
        hours and keep your pipeline full. If your needs are more complex or specialized, it is better to
        identify that now and look for a tool that matches your requirements exactly, rather than stretching a
        platform beyond what it does well.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC works with businesses across Miami-Dade, Broward, and West Palm Beach to make sure the
        AI Receptionist setup matches the real-world needs of each client. If Voksha is a fit, the
        deployment is fast and focused. If it is not, the right answer is to choose a tool that fits your
        business, not to force a mismatch. The cost of getting the decision wrong is not just wasted money, it
        is more missed calls, more lost leads, and more stress for a team that is already stretched thin. The
        best outcome is the one where your phones are answered, your team is free to do their real work, and
        your customers never know you were busy in the first place.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-receptionist-voksha-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many calls a week do you miss?</li>
        <li>What do callers mostly want: booking, prices or hours?</li>
        <li>Which calendar do you book in?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-receptionist-voksha-xlink-blog${idSuffix}`} href="/blog/business-operations/intelligent-receptionist-how-miami-small-businesses-can-stop-losing-leads-after-hours" className="text-[#C83803] hover:underline">Intelligent After-Hours Receptionist</Link> lays Voksha’s published pricing next to the live-answering services it replaces: a $14 starter plan for 15 calls, a $99 Premium tier for 150, and $1 per call beyond that with no after-hours premium, against human-staffed services that start at $99 to $350 a month and then bill by the minute. It also quotes Voksha’s own research on what a missed call is worth, about $12.15 each or $26,000 a year at six a day, and says plainly that those are estimates. Whether your call volume and job value make the per-call model pay is the arithmetic the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-receptionist-voksha-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-receptionist" className="text-[#C83803] hover:underline">AI Receptionist</Link> guide runs before any pilot.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-voksha-is-right-for-and-what-to-do-if-it-isn-t-a-fit" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Voksha Is Right For and What to Do If It Isn’t a Fit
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
              <h2 id="who-voksha-is-right-for-and-what-to-do-if-it-isn-t-a-fit-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Voksha Is Right For and What to Do If It Isn’t a Fit
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
