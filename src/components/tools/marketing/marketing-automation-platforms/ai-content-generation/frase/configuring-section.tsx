import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCogs, faUserCheck, faComments, faArrowsRotate, faPlug } from "@fortawesome/free-solid-svg-icons";


export default function ConfiguringSection() {
  const points = [
    { icon: faCogs, color: "text-[#C83803]", label: "Custom Automation Rules" },
    { icon: faUserCheck, color: "text-white", label: "Defined Approval Gates" },
    { icon: faComments, color: "text-[#C83803]", label: "Trained Brand Voice" },
    { icon: faArrowsRotate, color: "text-white", label: "Channel Format Templates" },
    { icon: faPlug, color: "text-[#C83803]", label: "API Workflow Extensions" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Frase stands out for the way it lets you configure its content creation process to match the
        real-world needs of a small business. This is not a generic AI tool that spits out random paragraphs.
        Frase’s automation logic is built to follow rules you set, driven by your business’s priorities, and
        shaped by the workflows Geek @ Your Spot LLC implements for South Florida teams. Every configuration step
        is about turning your content goals into a repeatable, trackable process, so the system does the
        routine work, and your team only steps in where it matters.</p>
      <p className="text-base text-white shadow-text pt-3">
        At the core, Frase is built around a research-to-publish loop. You set the rules for how research is
        gathered, how questions are selected, and how the draft gets structured. For example, if your business
        needs every article to answer the top five questions your customers ask (not just what Google
        suggests), Frase’s question research engine pulls those questions from real sources, Google’s People
        Also Ask, Reddit, Quora, and the answer engines themselves. You pick which questions matter, and Frase
        builds them into the content brief. This approach keeps your articles focused and ensures every draft
        is grounded in what your market actually wants to know.</p>
      <p className="text-base text-white shadow-text pt-3">
        Frase’s automation logic extends to brand voice and editorial standards. You do not have to settle for
        AI-sounding copy. The platform lets you train a brand voice profile using your own published content.
        Once set, every draft, whether it’s a full article, a social post, or an email, carries your approved
        tone and style. This solves the problem of inconsistent voice across outsourced drafts. It also means
        you can bring in freelancers or new team members and have them produce on-brand work from day one,
        without weeks of training or heavy editing cycles.</p>
      <p className="text-base text-white shadow-text pt-3">
        Approval workflows are another area that gets configured up front. Frase’s system lets you define who
        reviews what, and at which step. For a small team, this might mean the business owner approves
        anything over a certain word count, or that blog posts go to one reviewer and emails to another. The
        rules are set once and enforced automatically, removing the bottleneck of tracking approvals by email
        or spreadsheet. When Geek @ Your Spot LLC sets up Frase, these workflows are mapped to your actual team
        structure, so nothing gets published without the right eyes on it, but you also do not lose days
        waiting for someone to check their inbox.</p>
      <p className="text-base text-white shadow-text pt-3">
        Repurposing logic is built in as well. Frase does not just generate a blog post and leave you to start
        over for social or email. Once an article is approved, the same research, structure, and brand voice
        are used to atomize it into channel-specific formats. This keeps the message consistent and saves
        hours that would be lost rewriting, reformatting, and trying to keep every channel on message. Instead
        of copying and pasting between tools, your team gets ready-to-schedule versions for each platform, all
        from one source.</p>
      <p className="text-base text-white shadow-text pt-3">
        Frase’s extension mechanism is its&nbsp;API. If your business
        runs on custom scheduling tools or has a pipeline that needs content in a certain format, the
        Frase&nbsp;API&nbsp;lets Geek @ Your Spot LLC wire the platform
        directly into your stack. SERP analysis, brief building, drafting, publishing, and even reporting can
        be triggered and managed by your own systems. This is not required for most small business setups, but
        it is there for teams who want to automate even further or pull Frase’s data into their dashboards.
        For most clients, Geek @ Your Spot LLC handles
        the&nbsp;API&nbsp;integration during setup, so you do not have
        to manage any code yourself.</p>
      <p className="text-base text-white shadow-text pt-3">
        The real difference comes in how these rules and automations are tuned to your needs. Geek @ Your Spot LLC
        does not just turn on Frase and hand you a login. They map your current content process, define what
        needs to be automated, and set the rules inside Frase so the platform runs the way your business runs.
        That means the logic behind what gets written, who approves it, and how it gets published is not left
        to chance or buried in a manual. Every step is visible, adjustable, and tracked. When your business
        changes, say, you add a new product line or want to target a new local market, these rules can be
        updated without rebuilding the system from scratch.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in West Palm Beach, Broward, and Miami-Dade, the end result is a content workflow
        that feels like it was built for your team, not forced on you by a generic tool. Frase’s configuration
        options, combined with Geek @ Your Spot LLC’s local implementation, turn AI Content Generation
        from a buzzword into a working system. You get the benefits of automation, speed, consistency, and
        reduced overhead, without giving up the control and brand quality that matter in a crowded local
        market.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-frases-rules-and-automation-logic-get-configured-for-small-business-content-workflows" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Frase’s Rules and Automation Logic Get Configured for Small Business Content Workflows
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-frases-rules-and-automation-logic-get-configured-for-small-business-content-workflows-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Frase’s Rules and Automation Logic Get Configured for Small Business Content Workflows
              </h2>
              {body}
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
