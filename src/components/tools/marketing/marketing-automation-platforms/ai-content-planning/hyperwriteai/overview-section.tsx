import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLightbulb,
  faRobot,
  faArrowsRotate,
  faClock,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faLightbulb, color: "text-[#C83803]", label: "AI Content Blueprints" },
    { icon: faRobot, color: "text-white", label: "Automated First Drafts" },
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Multi-Channel Repurposing" },
    { icon: faClock, color: "text-white", label: "Hours Saved Weekly" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Consistent Brand Growth" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Every week, small marketing teams across South Florida spend late nights staring at blank screens,
        trying to force out another blog post or email campaign. The inbox is filling up with local leads
        needing a reply, but each message takes ten minutes to type, and every answer is built from scratch.
        Team members bounce between browser tabs, Google Docs for a draft, Gmail for a response, a spreadsheet
        for keywords, losing their train of thought and doubling the time to finish even routine tasks. The
        process is slow, repetitive, and demoralizing. By the time a piece finally goes live, it lands with a
        thud: barely any traffic, no engagement, and no sales. Ninety percent of what gets published never
        gets seen, let alone converts. Meanwhile, the backlog grows, and the team feels trapped in a cycle
        that never ends.</p>
      <p className="text-base text-white shadow-text pt-3">
        The cost is real. Hours lost to rewriting the same email. Frustration from brainstorming sessions that
        end in arguments and half-finished ideas. Time wasted copying content into different apps just to keep
        things moving. These are not just minor inconveniences, they are the reason why campaigns stall,
        deadlines slip, and marketing spend delivers zero measurable return. Without an intelligent process,&nbsp;<Link id={`tools-marketing-ai-content-planning-hyperwriteai-overview-ai-content-planning${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-planning" className="text-[#C83803] hover:underline">AI content planning</Link>&nbsp;becomes a treadmill: the work never stops, but the results do. For small
        businesses in West Palm Beach, Broward, and Miami-Dade, the stakes are higher because every hour and
        dollar counts.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Content Planning flips this problem on its head. Instead of guessing what will work, teams
        use predictive automation to map out high-converting topics, draft messages in their own brand voice,
        and schedule campaigns across every channel, all before anyone starts writing. Routine replies are
        handled in seconds, not minutes. Approvals are automated, so nothing sits in limbo waiting for a
        manager’s signoff. One strong piece of content becomes a dozen: a blog post, email sequence, social
        captions, and more, all tailored for the right audience. The team gets back hours each week and sees
        results that actually move the needle, more leads, higher engagement, and real sales.</p>
      <p className="text-base text-white shadow-text pt-3">
        For local small businesses, this is not a luxury, it is the difference between staying stuck and
        scaling up. Geek @ Your Spot LLC’s AI Content Planning method is built for the realities of South
        Florida’s small teams. It replaces burnout with a repeatable, data-driven workflow that delivers
        content people actually find and respond to. If your team is tired of working harder for less, it is
        time to work smarter with a system that is proven to save time, cut costs, and deliver visible
        results.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="overview" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Overview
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
              <h2 id="overview-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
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
