import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faShieldHalved,
  faArrowsRotate,
  faUserCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Growing Multi-Channel Teams" },
    { icon: faShieldHalved, color: "text-white", label: "Compliance-Ready Governance" },
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "High-Volume Content Remixing" },
    { icon: faUserCheck, color: "text-white", label: "Clear Approval Ownership" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Pilot Rollout" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Hootsuite is designed for small and medium-sized businesses that need to get out of the content chaos
        cycle. If your team is still stuck in Slack threads, spreadsheets, and manual approvals, it is built
        to centralize and automate that work. The best fit is a team that wants to grow its social presence
        without hiring a full marketing department. If you are in Miami-Dade, Broward, or West Palm Beach and
        need to publish, schedule, and approve content across multiple channels, without missing trends or
        risking brand mistakes, Hootsuite is a strong match.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is especially well-suited for teams that want to move fast but cannot afford to lose
        control. Its workflow lets you automate repetitive jobs (like drafting and scheduling posts, or
        tracking local trends) while keeping human review in the loop. This is key for regulated industries,
        where compliance and audit trails are non-negotiable. Hootsuite’s approval workflows and access
        controls make it possible to delegate content creation while holding the final say on what goes live.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business does a lot of&nbsp;content
        repurposing, turning blog posts into social snippets, remixing evergreen assets, or
        running campaigns across several networks, Hootsuite’s built-in tools for remixing and scheduling
        content will save hours each week. The same applies if you need to coordinate multiple contributors,
        whether that is employees, partners, or outside agencies. With Parliament and Perch, you can pull
        content from different sources, assign drafts, and route everything through a shared approval process,
        all tracked in one place.</p>
      <p className="text-base text-white shadow-text pt-3">
        Where Hootsuite is not the right fit is for organizations that need advanced collaboration features,
        deep customer care routing, or productivity reporting at the team level. If your marketing operation
        is already running with multiple layers of review, heavy reporting requirements, or specialized <GlossaryLink slug="customer-service">customer service</GlossaryLink> queues, you may need to look at Hootsuite’s Advanced or Enterprise plans, or even a
        different platform entirely. Hootsuite Professional, for example, is not built for organizations with
        complex, multi-step collaboration needs or those that require detailed productivity analytics for
        large teams.</p>
      <p className="text-base text-white shadow-text pt-3">
        For very small teams or solo operators, Hootsuite can still be a good fit, especially if you want to
        automate as much as possible without sacrificing the ability to review and edit every post. Its
        AI-driven suggestions and scheduling tools reduce the time spent in the weeds, letting you focus on
        strategy and creative work. If you are looking for a system that can scale as you grow, adding more
        users, channels, or approval steps, Hootsuite’s architecture supports that growth without forcing you
        to rebuild your workflow from scratch.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are in a highly regulated field, Hootsuite’s compliance features are a must. You get audit
        trails, message masking, and the ability to opt in or out of AI tools as your risk profile changes.
        Financial services, healthcare, and legal firms in South Florida already use Hootsuite to keep their
        content compliant and their brand protected. The platform keeps your data secure and your processes
        audit-ready, which is not something every tool can promise.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for a team that fits this profile is to map out your current content process: where the
        bottlenecks are, who needs to approve what, and which channels matter most for your business.
        Hootsuite works best when you start with a clear sense of your objectives and data structure. From
        there, you can configure the platform to automate low-value work, surface the trends that matter, and
        route every post through the right review steps. Geek @ Your Spot LLC specializes in this kind of
        deployment, helping teams in South Florida build a workflow that fits their real-world needs, not just
        the software’s defaults.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision comes down to whether you want to keep managing content with manual tools and fragmented
        systems, or move to a connected, AI-powered workflow that gives you control and visibility. If your
        team is ready to stop guessing and start running campaigns that actually drive results, Hootsuite
        offers a clear path forward. The right fit is a business that values both speed and oversight, wants
        to act on real data, and needs a system that grows with them, not one that breaks under the weight of
        new channels or changing compliance rules.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-planning-hootsuite-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where should people find you: Google search, local, social media or all?</li>
        <li>Who decides what to write about?</li>
        <li>Are your competitors mostly local or national?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-hootsuite-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-planning-how-south-florida-can-save-hours-and-drive-more-sales" className="text-[#C83803] hover:underline">Content Planning That Saves Hours</Link> sets out what Hootsuite’s own platform evidence supports, that AI scheduling and campaign ideation cut the hours lost to blank-page planning and that trend listening fills a social calendar in minutes, and it is just as clear that the value only shows up once someone owns review, approval and posting, because ad hoc approvals are where momentum dies. It also names the case where manual still wins, a three-person team posting once a week. The four-phase method in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-hootsuite-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-planning" className="text-[#C83803] hover:underline">AI Content Planning</Link> guide decides whether automating social scheduling is the first pilot or a later one.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-hootsuite-is-right-for-who-it-isnt-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Hootsuite Is Right For, Who It Isn’t, and What to Do Next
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
              <h2 id="who-hootsuite-is-right-for-who-it-isnt-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Hootsuite Is Right For, Who It Isn’t, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
