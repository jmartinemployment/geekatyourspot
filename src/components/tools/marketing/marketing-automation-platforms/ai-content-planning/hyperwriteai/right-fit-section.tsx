import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faBolt,
  faUserCheck,
  faScaleBalanced,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Lean Content Teams" },
    { icon: faBolt, color: "text-white", label: "High-Speed First Drafts" },
    { icon: faUserCheck, color: "text-[#C83803]", label: "Editorial Review Discipline" },
    { icon: faScaleBalanced, color: "text-white", label: "Clear Fit Boundaries" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Setup Support" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        HyperWrite is made for small business owners, founders, and marketing teams who need to get more done
        with fewer people. Its strongest fit is with teams that feel the pain of repetitive drafting,
        scattered workflows, and constant rewriting for different channels. If your team is losing hours to
        email replies, struggling to keep a consistent brand voice, or finding that content never gets out the
        door on time, HyperWrite addresses those points directly. The platform is designed to work for those
        who write across multiple browser tabs, need completions in their own voice, and want one assistant
        everywhere instead of juggling five tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        HyperWrite is especially suited for businesses in West Palm Beach, Broward, and Miami-Dade counties
        that do not have the resources to build or maintain enterprise-scale infrastructure. Its setup does
        not require a new data warehouse or complex migration. Instead, it fits into the tools teams already
        use, Gmail, Docs, LinkedIn, and starts delivering value with minimal training. The onboarding is
        straightforward, and the AI adapts to your writing style over time, so there is no steep learning
        curve. For teams committed to ongoing AI-search monitoring and those who need both content volume and
        visibility tracking, HyperWrite brings these capabilities together in a single dashboard.</p>
      <p className="text-base text-white shadow-text pt-3">
        That said, HyperWrite is not for everyone. If your business only needs to publish a handful of pieces
        a month, or if your main challenge is not writing speed but distribution, you may not see the full
        benefit. Teams that rely on long-form documentation or need deep integrations with <GlossaryLink slug="legacy-systems">legacy systems</GlossaryLink> might find the platform less suited to their needs. HyperWrite is also not built for businesses
        looking for a one-off content fix; its value grows over time as the AI learns from your brand and
        workflow. If you want to run everything offline or outside the browser, or if you expect a tool to
        handle every aspect of content marketing without any human input, this is not the right fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small teams ready to move forward, the next step is to get clear on what needs fixing. HyperWrite
        works best when you start with a specific workflow, like turning a week&#39;s worth of customer
        questions into blog posts and email campaigns, rather than trying to automate everything at once. The
        platform&#39;s pricing model is straightforward, with a free plan that allows teams to test its
        capabilities before upgrading. For those who need more, the $16 per month tier adds volume and
        features without locking you into a long-term contract. The key is to identify where your team is
        losing time or making errors, and use HyperWrite to automate those steps first.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC plays a critical role in making HyperWrite work for local businesses. The consultancy
        does not just install the tool; it maps your data, configures automation rules, and integrates
        HyperWrite with your existing platforms. This means you get a system that fits your business, not a
        generic template. Geek @ Your Spot LLC also handles training and change management, so your team is not
        left figuring things out on their own. The result is a faster go-live, less disruption, and a process
        that scales as your business grows. For South Florida small businesses, this local expertise is what
        turns HyperWrite from another tool into a real productivity driver.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision point is clear: if your team is stuck in a cycle of manual drafts, approval delays, and
        scattered content, HyperWrite offers a way out. If your needs are simple or you only publish
        occasionally, a lighter solution is likely enough. But for teams ready to automate the hardest parts
        of AI content planning and free up time for work that matters, HyperWrite, set up and
        supported by Geek @ Your Spot LLC, delivers a measurable shift in what small business marketing can
        achieve.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-planning-hyperwriteai-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where should people find you: Google search, local, social media or all?</li>
        <li>Who decides what to write about?</li>
        <li>Are your competitors mostly local or national?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-hyperwriteai-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-planning-how-south-florida-can-save-hours-and-drive-more-sales" className="text-[#C83803] hover:underline">Content Planning That Saves Hours</Link> examines the claim HyperWrite rests on, that context switching burns up to 40% of productive time and that drafting inside Gmail, Docs and Slack rather than a separate dashboard is what keeps a team from reverting to old habits under pressure. It also draws the line the vendor evidence does not cross: hours saved are documented, revenue added is not, and no tool removes the need for human review. The data quality and tech selection phases in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-hyperwriteai-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-planning" className="text-[#C83803] hover:underline">AI Content Planning</Link> guide are where HyperWrite is weighed against the specific workflow, such as a week of customer questions, it would automate first.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-hyperwrite-is-built-for-who-should-look-elsewhere-and-what-comes-next-for-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who HyperWrite Is Built For, Who Should Look Elsewhere, and What Comes Next for Small Teams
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
              <h2 id="who-hyperwrite-is-built-for-who-should-look-elsewhere-and-what-comes-next-for-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who HyperWrite Is Built For, Who Should Look Elsewhere, and What Comes Next for Small Teams
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
