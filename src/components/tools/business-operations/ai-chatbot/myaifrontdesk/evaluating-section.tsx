import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faCoins, faInbox, faPlug, faWrench } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Built for Multi-Channel Teams" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Predictable Flat Pricing" },
    { icon: faInbox, color: "text-white", label: "All Channels Included" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Zero Add-On Fees" },
    { icon: faWrench, color: "text-white", label: "Low Ongoing Maintenance" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        My AI Front Desk is designed for small businesses that want to centralize every customer interaction
        and automate lead capture without hiring more staff or learning a new system from scratch. The right
        fit starts with your workflow: if your team juggles website chat, SMS, phone calls, and social DMs,
        and you are losing track of leads because each channel has its own inbox, My AI Front Desk is built to
        solve exactly that. It is not a generic chatbot builder or a tool that requires you to assemble your
        own workflows from scratch. Instead, it comes with&nbsp;unified
        inbox&nbsp;logic, built-in lead qualification, and
        direct&nbsp;CRM&nbsp;syncing as standard.</p>
      <p className="text-base text-white shadow-text pt-3">
        When judging fit, look at how your team works today. If you are spending time copying notes between
        systems, missing follow-up windows because details are scattered, or relying on voicemail and email as
        your only safety net, My AI Front Desk addresses those gaps. The platform is strongest where you need
        to automate repetitive conversations, qualify leads in real time, and make sure every interaction,
        call, text, chat, or DM, lands in a single timeline per contact. If your business relies on a single
        channel or does not need CRM-level tracking, the platform may be more than you need. But for teams
        that want one source of truth, with no manual data entry, it is a direct fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        The pricing model is straightforward and designed to be accessible for small teams. My AI Front Desk
        publishes a free-to-start tier, which includes all channels and
        the&nbsp;CRM. There is no upfront charge just to get going.
        Paid plans start at $249 per month, as listed on the My AI Front Desk Keap alternative page. This is
        not a per-seat or per-interaction model; instead, it covers the full platform, phone, SMS, email,
        chat, and&nbsp;CRM&nbsp;features, under one price. Compared to
        live answering services that charge per call or by the minute, or to hiring a full-time staff member,
        this is a fixed, predictable expense.</p>
      <p className="text-base text-white shadow-text pt-3">
        The value is clearest when you compare it to the real cost of missed leads and manual admin. My AI
        Front Desk’s model means you pay one monthly fee for a system that answers, qualifies, and logs every
        lead across every channel, 24/7. For small businesses in South Florida, where every lost inquiry is
        lost revenue, the ability to track calls answered, appointments booked, and revenue generated from a
        single dashboard is a practical advantage. The platform does not charge extra for integrations with
        HubSpot, Salesforce, or Pipedrive, data flows automatically, and there is no need for middleware or
        custom connectors.</p>
      <p className="text-base text-white shadow-text pt-3">
        When you compare My AI Front Desk to other tools, focus on what actually gets automated and what still
        falls on your team. Some platforms offer chat-only automation, leaving phone calls and texts as manual
        work. Others require add-ons for&nbsp;lead
        scoring&nbsp;or&nbsp;CRM&nbsp;sync. My AI Front
        Desk includes phone, SMS, email, chat,&nbsp;lead
        scoring, and&nbsp;CRM&nbsp;as part of the core
        system. This means you do not have to budget for extra modules or worry about features being locked
        behind higher tiers. The pricing is transparent: start free, then move to a fixed monthly plan as your
        needs grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit is also about ongoing maintenance. My AI Front Desk is managed and live in about 30 minutes, with
        no code and no engineering required. This is not a tool you have to babysit or keep updating with
        every change in your process. If you want to change escalation rules, qualifying questions, or add a
        new channel, you do it from the admin panel, no developer needed. For small teams that cannot afford
        downtime or technical delays, this is a real advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        In short, My AI Front Desk is the right fit if you need a single, always-on system that keeps every
        customer conversation and lead in view, without manual work or hidden costs. The pricing is clear and
        stable, with a free tier to start and a flat monthly rate for full features. For small businesses in
        Miami-Dade, Broward, and West Palm Beach, that means you can focus on sales and service, not on
        stitching together inboxes or chasing missed messages. Where you need a platform that just works, with
        no surprise fees or technical hurdles, My AI Front Desk is built for your environment.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-my-ai-front-desk-fit-for-your-business-and-its-real-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge My AI Front Desk: Fit for Your Business and Its Real Pricing Model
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
              <h2 id="how-to-judge-my-ai-front-desk-fit-for-your-business-and-its-real-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge My AI Front Desk: Fit for Your Business and Its Real Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
