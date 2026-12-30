import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faFileInvoiceDollar, faCoins, faUsers, faChartLine } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Match Goals to Output" },
    { icon: faFileInvoiceDollar, color: "text-[#0B162A]", label: "Transparent Seat Pricing" },
    { icon: faCoins, color: "text-white", label: "Clear ROI Per Campaign" },
    { icon: faUsers, color: "text-[#0B162A]", label: "Team Collaboration Needs" },
    { icon: faChartLine, color: "text-white", label: "Scalable Growth Fit" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing Hootsuite comes down to whether its approach to AI Content Generation matches your
        team’s real constraints and goals, and whether its pricing model works for your budget. The first
        question is fit: does Hootsuite’s automation, workflow, and analytics actually solve the problems that
        slow your content down, or does it add new complexity? For small businesses in South Florida, the
        answer depends on how you create, approve, and measure content today.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start by weighing the workflow. Hootsuite is built for teams that need to move fast without losing
        control. If your current process is held up by blank-page moments, scattered drafts, or last-minute
        posting, Hootsuite’s AI-powered content generation and bulk scheduling remove those roadblocks. The
        drag-and-drop calendar, automated caption and hashtag suggestions, and one-click multi-platform
        publishing save hours each week. If you need to route posts for approval or compliance before they go
        live, Hootsuite’s built-in workflows cover that too, with no need for outside tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next, look at the platform’s ability to handle your real-world complexity. Hootsuite is not just a
        posting tool, it tracks performance across every major social network, benchmarks against competitors,
        and surfaces trending topics so you can stay ahead of what matters locally. If your business needs to
        manage multiple brands, locations, or client accounts, Hootsuite’s permissions and account structure
        let you keep everything organized without risking off-brand or unapproved posts. For teams with tight
        compliance needs, the system’s approval logic and audit trail make it a fit where consumer-grade tools
        fall short.</p>
      <p className="text-base text-white shadow-text pt-3">
        On pricing, Hootsuite’s&nbsp;<a id={`tools-marketing-content-generation-hootsuite-evaluating-pricing-source${idSuffix}`} href="https://www.hootsuite.com/plans" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">plans page</a>&nbsp;said on October 20, 2026 that paid plans
        start at $99 for Standard and $199 for Professional and range up to $399 for Advanced, with Enterprise
        priced on request. You judge value by matching your usage to what the platform includes. Hootsuite’s
        pricing is structured around the features you need: number of social profiles, users, and advanced
        capabilities like trend tracking, analytics, and integrations. For a small business, the key is to
        avoid overbuying, choose the level that matches your real publishing volume and collaboration needs.
        If you only need basic automation and scheduling, you do not need to pay for advanced analytics or
        multi-step approval flows. If your team is growing, Hootsuite’s plans scale up, so you can add users
        or capabilities as needed without a disruptive switch.</p>
      <p className="text-base text-white shadow-text pt-3">
        When comparing Hootsuite to agency fees or the cost of manual labor, the difference is clear. Agency
        retainers in South Florida often run into the thousands per month for even basic content support, with
        no automation or analytics included. Hootsuite replaces that recurring expense with a predictable,
        software-driven model, one that gives your team the same publishing power as a full agency team at a
        fraction of the ongoing cost. The only extra costs to watch for are those tied to integrations (like
        Adobe Stock licensing) or add-ons for advanced trend research. Otherwise, the majority of what a small
        business needs is included in the base platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        The final test is support and implementation. Hootsuite is designed to be self-service for most small
        teams, but getting maximum value means configuring it to your workflow and training your staff on its
        best practices. That is where Geek @ Your Spot LLC comes in: the consultancy handles the setup, mapping,
        and process design, making sure you do not waste cycles figuring out the system or missing out on
        automation you are already paying for. The right fit is not just about the tool, it is about how
        quickly your team can go from setup to seeing real, measurable results.</p>
      <p className="text-base text-white shadow-text pt-3">
        In short, judge Hootsuite on three criteria: does it automate the content work that slows your week,
        does it let you control publishing and compliance without adding overhead, and does its price replace
        more expensive and less reliable manual or agency solutions? If your answer is yes to these, and your
        content needs match what Hootsuite automates, it is the right fit. If you need custom scripting, deep
        API-level customization, or features outside what Hootsuite’s own pages describe, you may need to look
        elsewhere. For most small businesses in Miami-Dade, Broward, and West Palm Beach, Hootsuite’s balance
        of automation, control, and predictable cost is what finally lets you compete with larger brands,
        without burning out your team or your budget.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-hootsuite-on-fit-and-pricing-for-your-small-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Hootsuite on Fit and Pricing for Your Small Business
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 id="how-to-judge-hootsuite-on-fit-and-pricing-for-your-small-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Hootsuite on Fit and Pricing for Your Small Business
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
