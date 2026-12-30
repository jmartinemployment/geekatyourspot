import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faHandshake, faWrench, faTriangleExclamation, faRocket } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Ideal for Small Teams" },
    { icon: faHandshake, color: "text-white", label: "Guided Local Setup" },
    { icon: faWrench, color: "text-[#C83803]", label: "Low Maintenance Overhead" },
    { icon: faTriangleExclamation, color: "text-white", label: "When Alternatives Fit Better" },
    { icon: faRocket, color: "text-[#C83803]", label: "Ready to Scale Content" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Jasper is built for small businesses that want to punch above their weight in digital marketing
        without adding headcount or hiring an outside agency. The platform fits best for teams in West Palm
        Beach, Broward, and Miami-Dade who need to produce steady, coordinated content across multiple
        channels, blogs, social posts, email campaigns, and landing pages, but cannot afford to dedicate a
        full-time marketer to the job.</p>
      <p className="text-base text-white shadow-text pt-3">
        The ideal user is an owner, office manager, or lean marketing lead who juggles real business
        operations with the pressure to keep the brand visible online. These are the people who feel the pain
        of the blank page, the endless editing loop, and the struggle to keep messaging consistent from one
        week to the next. If you have ever skipped a week of social updates because there simply was not time,
        or published a blog post that sounded nothing like your last email campaign, Jasper is engineered for
        you. The platform’s core strength is turning a single idea or campaign brief into a full set of
        on-brand, channel-ready assets, without manual rewriting or endless rounds of feedback.</p>
      <p className="text-base text-white shadow-text pt-3">
        Jasper is not the right fit for every business. If your content needs are highly specialized, such as
        technical whitepapers that require deep subject-matter expertise, or creative assets that lean heavily
        on visual design, Jasper can support the workflow but will not replace a human expert. The platform is
        also not built for companies that want to hand off all creative control; Jasper automates the heavy
        lifting, but it relies on your real brand voice, guidance, and business facts to deliver quality. For
        teams that want generic, one-click content with no review or oversight, there are simpler tools that
        may seem faster but will not deliver the credibility or consistency that Jasper can.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another case where Jasper may not be the best choice is for businesses that are not ready to invest in
        setting up their brand voice, knowledge base, and campaign structure. The upfront work, defining style
        guides, uploading product details, mapping out approval workflows, pays off in weeks of saved effort
        and higher-quality output, but it is not a zero-setup solution. Teams looking for a pure plug-and-play
        tool with no configuration will find Jasper’s approach more hands-on at first, though the payoff is a
        system that scales with them rather than falling apart as needs grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that run all their marketing through a single channel, say, only Facebook posts or only
        a monthly newsletter, Jasper’s multi-channel orchestration may be more than they need. In these cases,
        a lighter, channel-specific tool could handle the job with less setup. But for any team trying to
        maintain a presence across several platforms, keep messaging aligned, and avoid the cost or chaos of
        agency outsourcing, Jasper’s structure is a real advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        When Jasper is a match, the next step is not to buy software and hope for the best. Geek @ Your Spot LLC’s
        method starts with a free consultation, then runs through a four-phase plan: define business
        objectives, assess&nbsp;<GlossaryLink slug="data-quality">data quality</GlossaryLink>, choose the
        right AI technologies, and build an implementation strategy tailored to your operations. This is not
        an off-the-shelf rollout. It is a guided process that ensures Jasper is configured to your real
        business and delivers the results that matter, more leads, less wasted time, and a brand presence that
        holds up against companies with much bigger budgets. For teams who fit this profile, Jasper is more
        than a tool: it is a system that lets them finally break the cycle of content burnout and inconsistent
        results.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-generation-jasper-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What do you need written: blog posts, ads, social posts or marketing emails?</li>
        <li>Who writes it now?</li>
        <li>About how many pieces a month do you publish now, and what is your goal?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-jasper-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> sets out what Jasper’s evidence supports, brand governance that enforces voice and compliance rules in real time, Canvas campaigns that keep emails, landing pages and social posts aligned in tone and facts, and approval chains that restrict who can publish. It is just as clear that none of this invents a positioning or beats a human expert on a high-stakes press release or legal update. The first week or two of configuration in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-jasper-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-generation" className="text-[#C83803] hover:underline">AI Content Generation</Link> guide, setting up brand voice profiles and training the system on your service lines, is the upfront work Jasper’s results depend on.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-gets-the-most-from-jasper-and-when-another-solution-makes-more-sense" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Gets the Most from Jasper and When Another Solution Makes More Sense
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
              <h2 id="who-gets-the-most-from-jasper-and-when-another-solution-makes-more-sense-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Gets the Most from Jasper and When Another Solution Makes More Sense
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
