import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faScaleBalanced,
  faListCheck,
  faUsers,
  faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faCoins, color: "text-white", label: "Tiered Plan & Add-Ons" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Feature Depth vs Cost" },
    { icon: faListCheck, color: "text-white", label: "Content Toolkit Needs" },
    { icon: faUsers, color: "text-[#0B162A]", label: "Seat & Project Limits" },
    { icon: faGaugeHigh, color: "text-white", label: "Measurable Search ROI" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Deciding whether Semrush is right for your small business comes down to how well it fits your team’s
        size, workflow, and budget. The platform is built with local businesses in mind, its base plans and
        toolkits are designed for small teams that need enterprise-grade automation without the overhead. The
        real question is not whether Semrush can do the job, but whether it matches the way your team works
        and the outcomes you need.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with fit. Semrush’s modular structure means you only pay for the features you need. The SEO
        Toolkit covers the essentials: keyword research, AI content planning, rank tracking, and
        reporting. For most small businesses, this is enough to replace manual spreadsheets and endless
        brainstorming sessions. If you need more, like AI visibility tracking, local SEO, or bulk scheduling,
        you can add specialized toolkits or apps from the App Center. Each add-on solves a specific problem,
        so you are not locked into a bloated suite. This is a practical advantage for teams in Miami-Dade or
        West Palm Beach that do not want to overpay for features they will never use.</p>
      <p className="text-base text-white shadow-text pt-3">
        Semrush’s pricing is transparent where it matters. The entry-level SEO Toolkit starts at $139.95 per
        month, and the Semrush One bundle, which includes both the SEO and AI Visibility toolkits, starts at
        $199.95 per month. For local businesses with multiple locations, the Local toolkit is $60 per month,
        per location. These are published prices, not hidden behind a sales call. You see what you get, and
        you can scale up or down as your needs change. There is no penalty for starting small and adding more
        as your workflow matures.</p>
      <p className="text-base text-white shadow-text pt-3">
        Flexibility is not just about pricing, it is about how the platform adapts to your workflow. Semrush
        lets you configure automation and approval rules to match your real processes. You can set up bulk
        scheduling for social posts, automate repurposing for emails and Google Business Profile updates, and
        route drafts for review based on your team structure. The interface is designed for non-technical
        users, so you do not need a developer or a dedicated IT team to keep things running. Geek @ Your Spot LLC
        handles the initial setup and ongoing adjustments, so your team can focus on content, not
        troubleshooting.</p>
      <p className="text-base text-white shadow-text pt-3">
        When you judge Semrush, weigh these factors:</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Does the base toolkit cover your core needs, or will you need to add specialized modules for local SEO, AI visibility, or reporting?</li>
        <li>Is your team large enough to need advanced approval workflows, or will a simple publish/review process do the job?</li>
        <li>Do you need to integrate with Google Analytics, Search Console, or other marketing tools, or will you run everything inside Semrush’s own dashboard?</li>
        <li>Can you get value from bulk scheduling and automated repurposing, or is your content volume still low enough for manual handling?</li>
        <li>Is the published monthly price in line with what you already spend on disconnected tools, manual labor, or agency fees?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Semrush is not a fit for every business. If your marketing is highly custom, needs deep code-level
        integrations, or depends on a stack of <GlossaryLink slug="legacy-systems" className="text-[#0B162A] hover:underline">legacy systems</GlossaryLink>, you may find the platform’s configuration model
        limiting. There is no open SDK for custom scripting, extensions are added through the App Center, not
        built from scratch. For most small businesses, this is a strength: it keeps the platform simple,
        stable, and predictable in cost.</p>
      <p className="text-base text-white shadow-text pt-3">
        The real test is whether Semrush removes enough manual work to justify its price. If your team spends
        hours every week guessing at topics, rewriting the same piece for multiple channels, or chasing down
        why traffic dropped, Semrush pays for itself in returned time and fewer errors. Geek @ Your Spot LLC’s
        role is to make sure you only pay for what you use, and that every module you add solves a real
        problem. There is no value in stacking features you will not touch.</p>
      <p className="text-base text-white shadow-text pt-3">
        In a market crowded with all-in-one content tools, Semrush stands apart for its focus on local
        business fit, transparent pricing, and workflow automation that matches real-world needs. The platform
        is not the cheapest, but it is priced for teams that want to grow without hiring more staff or paying
        agency markups. If you need to prove ROI, the time saved and errors avoided are the first places to
        look, Semrush tracks both, and Geek @ Your Spot LLC helps you measure the impact from day one.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="judging-semrush-fit-flexibility-and-real-pricing-for-small-business-content-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Judging Semrush: Fit, Flexibility, and Real Pricing for Small Business Content Teams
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
              <h2 id="judging-semrush-fit-flexibility-and-real-pricing-for-small-business-content-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Judging Semrush: Fit, Flexibility, and Real Pricing for Small Business Content Teams
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
