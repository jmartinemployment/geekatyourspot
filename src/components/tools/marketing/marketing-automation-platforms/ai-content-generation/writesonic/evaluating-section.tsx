import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faCoins,
  faComments,
  faScaleBalanced,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faMagnifyingGlass, color: "text-white", label: "Workflow & Volume Fit" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Transparent Plan Pricing" },
    { icon: faComments, color: "text-white", label: "Brand Voice Control" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Automation vs Oversight" },
    { icon: faChartLine, color: "text-white", label: "Measurable Content ROI" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Judging if Writesonic is right for your business comes down to how well its pipeline matches your
        real-world marketing needs and how its pricing model fits your budget. Writesonic is not a
        one-size-fits-all tool. It is built for teams who want to automate the heavy lifting in content
        creation, research, drafting, review, and publishing, without losing control over brand voice or
        quality.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with fit. If your team spends hours every week trying to publish blog posts, landing pages, or
        email campaigns, Writesonic’s multi-stage workflow is a direct answer. The platform is designed for
        businesses that need to move fast, publish at scale, and still keep a high bar for accuracy and tone.
        The strongest fit is for small teams who do not have a dedicated content staff but need to look like
        they do, especially in competitive local markets like Miami-Dade or Broward, where standing out means
        being seen as the local expert.</p>
      <p className="text-base text-white shadow-text pt-3">
        Writesonic’s content engine is not just for English. If you need native-language output for other
        markets, or if your business runs on technical content that cannot afford mistakes, the pipeline’s
        expert review and brand voice training keep errors and rewrites low. The system is built to handle
        catalog-scale work, think hundreds of listings, product descriptions, or blog posts, without the
        quality dropping as you scale up. If your workflow depends on manual corrections or you are constantly
        fixing agency drafts, this is where Writesonic’s automated quality gates pay off.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integration is another fit check. Writesonic plugs into platforms like Ahrefs for keyword data, Google
        Keyword Planner for competition analysis, and Sanity or WordPress for publishing. If your marketing
        stack already uses these tools, the integration is quick. If you need data-driven content plans or
        want to track which keywords and prompts your business is missing, Writesonic surfaces those gaps and
        turns them into tasks your team can act on.</p>
      <p className="text-base text-white shadow-text pt-3">
        Now, pricing. Writesonic’s published plans start at $79 per month, with higher tiers offering more
        content credits and audits. The $199 per month tier brings prompt-level tracking across major AI
        platforms, and an AI Tracker add-on starts at $95 for 25 prompts. For most small businesses, the entry
        point is priced to compete with hiring a junior marketer or a single freelance writer, not a full
        agency. There is no hidden paywall before you see the cost, self-serve tiers are open, and you only
        move up when your needs do.</p>
      <p className="text-base text-white shadow-text pt-3">
        The pricing model is usage-based: you pay for the number of content credits and audits you need. This
        means a business that publishes a few pieces a month pays less than one running a full-scale content
        operation. The add-on model lets you buy what you use, not a bundle of features you will never touch.
        For teams used to agency retainers or flat-fee copywriters, the cost savings are direct, especially
        when you factor in the time saved on editing and approvals.</p>
      <p className="text-base text-white shadow-text pt-3">
        What to weigh: if your team’s biggest pain is the blank page, or if content gets delayed by manual
        review and endless rewrites, Writesonic’s automation is a fit. If you need every piece to go through a
        compliance workflow, or want to control exactly who approves what, the platform’s approval logic can
        be set as strict or as flexible as you want. If your business relies on keeping content up to date,
        seasonal offers, changing regulations, or frequent product launches, Writesonic’s refresh logic and
        tracking mean you do not have to chase old pages by hand.</p>
      <p className="text-base text-white shadow-text pt-3">
        The real test is whether Writesonic can scale your marketing without scaling your headcount. If you
        are running lean, need to look big, and want to out-publish local competitors, the fit is strong. If
        your workflow is highly custom or depends on legacy platforms not covered by Writesonic’s
        integrations, you may need extra setup. Geek @ Your Spot LLC’s role is to close that gap, mapping your
        stack, configuring the pipeline, and training your team so the platform fits your real business, not
        the other way around.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Writesonic is best judged on how much time, money, and manual work it takes off your
        plate, not just on the number of features it lists. The pricing is transparent, and the fit is
        strongest where content is a bottleneck but headcount is fixed. For small businesses in South Florida,
        the difference is not just in the tool, but in how it is configured and supported for your market and
        your workflow.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-writesonic-on-fit-and-on-its-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Writesonic on Fit and on Its Pricing Model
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
              <h2 id="how-to-judge-writesonic-on-fit-and-on-its-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Writesonic on Fit and on Its Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
