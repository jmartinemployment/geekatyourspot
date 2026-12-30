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
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing Frase for your business is not just a question of features, it is about whether the
        platform’s approach fits your team’s scale, workflow, and budget. The right fit comes down to three
        things: how well Frase matches your actual content needs, whether its automation delivers real time
        savings for your staff size, and if its pricing model makes sense for the volume and type of work you
        do.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with the fit for your workflow. Frase is designed for teams that want to automate the full cycle
        of content creation, not just generate a paragraph or two at a time. If your business needs to
        regularly publish SEO articles, social updates, and email campaigns, and you want each piece to
        connect back to your brand voice and actual customer questions, Frase is built for that job. It is not
        a tool for one-off content or ad-hoc writing. The platform’s strength is in handling repeatable,
        structured workflows where automation compounds the time saved every week.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses, the key question is whether Frase’s automation removes enough manual work to
        justify the investment. The evidence from Frase’s own case studies is clear: teams using Frase have
        saved hundreds of hours per month and scaled up content production without adding headcount. If your
        current process is bottlenecked by research, drafting, or repurposing, and you find yourself stuck
        editing or rewriting to keep things on message, Frase’s end-to-end workflow is a strong fit. On the
        other hand, if you only need a couple of posts a quarter, or your content is highly bespoke and
        changes every time, you may not see the same return.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next factor is the pricing model. Frase publishes its pricing and offers a Starter plan that
        covers a set number of AI-optimized articles per month. For small teams, this means you can scale your
        content output without committing to an enterprise contract or paying for features you will never use.
        The platform also offers a 7-day free trial with no credit card required, so you can see the workflow
        in action and test how well it fits your needs before making a commitment. This trial lets you write a
        full article with research, brand voice, SEO and GEO scoring, and publishing, all before you pay a
        cent.</p>
      <p className="text-base text-white shadow-text pt-3">
        Frase’s model is pay-as-you-grow. You can start with a plan that fits your current needs, then add
        seats or volume as your content operation scales. For most small businesses in South Florida, the
        Starter plan is enough to run a steady blog, social, and email program each month. If you need to go
        bigger, say, you have multiple locations or want to run more campaigns, the platform can scale with
        you. The cost is predictable: you know how many articles or assets are included, and what it costs to
        add more. There are no surprise overages or hidden fees.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit is not just about price and features. It is about whether the platform’s way of working matches
        your team’s strengths and gaps. Frase is strongest for teams who want to get out of the weeds of
        manual research, drafting, and repurposing, and who value consistency and speed over endless
        customization. If you need every post to look and sound like your business, and you want to avoid the
        cost and chaos of piecing together freelancers or agencies, Frase is a strong candidate.</p>
      <p className="text-base text-white shadow-text pt-3">
        When Geek @ Your Spot LLC helps a client weigh Frase, the team looks at your current bottlenecks, your
        publishing targets, and the real cost of your existing process. They help you run a side-by-side
        comparison: what does it take to get one article live today, and how does that change with Frase in
        place? They will also help you measure the impact of automation on your approval cycles, editing time,
        and brand consistency. The goal is to make sure Frase delivers on its promise: more output, less
        manual effort, and a system you can trust to run week in and week out.</p>
      <p className="text-base text-white shadow-text pt-3">
        For a small business in West Palm Beach, Broward, or Miami-Dade, judging Frase comes down to whether
        you want to move from a reactive, piecemeal content process to a proactive, automated workflow. If you
        want your business to look like it has a full in-house marketing team, without hiring one, Frase’s
        model is designed for you. The platform’s published pricing, transparent trial, and automation-first
        approach make it possible for small teams to compete with bigger players, keep their brand strong, and
        focus on what brings in revenue instead of what eats up hours.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-if-frase-is-the-right-fit-and-what-its-pricing-model-means-for-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Frase Is the Right Fit and What Its Pricing Model Means for Small Teams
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
              <h2 id="how-to-judge-if-frase-is-the-right-fit-and-what-its-pricing-model-means-for-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Frase Is the Right Fit and What Its Pricing Model Means for Small Teams
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
