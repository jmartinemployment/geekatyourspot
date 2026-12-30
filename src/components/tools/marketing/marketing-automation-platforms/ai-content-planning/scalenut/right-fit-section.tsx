import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faRocket,
  faScaleBalanced,
  faUserCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Growth-Focused SMB Teams" },
    { icon: faRocket, color: "text-white", label: "Consistent SEO Publishing" },
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Clear Fit Boundaries" },
    { icon: faUserCheck, color: "text-white", label: "Dedicated Review Owner" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Pilot Setup" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Scalenut is designed for small to mid-sized teams who need to do the work of a full content department
        without the overhead. If you are a business in Miami-Dade, Broward, or West Palm Beach counties, and
        your team is stretched thin, Scalenut delivers the most value when you face the classic bottlenecks:
        not enough staff to plan or publish, no time for manual SEO audits, and no way to track your brand’s
        presence across the new AI-driven search engines. It is especially suited for organizations that want
        to see results fast, teams that cannot afford to wait months for a traditional agency or in-house
        build-out to pay off.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your workflow depends on a handful of people wearing many hats, Scalenut’s automation closes the
        gap. The platform’s ability to run research, content creation, optimization, and AI monitoring in
        parallel means you do not have to choose between quality and speed. Teams that have used Scalenut,
        like Jobscan or Phoenix Rifle Club, have seen the payoff in both traffic and visibility, because the
        system is built to execute, not just recommend. For a local business, this means you can move from
        being invisible in AI answers to being the cited source, without hiring a new team or learning a new
        stack.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Scalenut is not for everyone. If your organization already has a large, specialized content
        or SEO team and prefers to keep all execution in-house, you may find more value in tools that focus on
        granular, manual control. Some enterprise features, like SSO
        or&nbsp;API&nbsp;access, are gated to higher-tier plans, so
        very large teams with strict IT requirements may need to look at the Enterprise tier or consider other
        platforms. If your main focus is traditional SEO for a global site, and AI-driven discovery is not a
        priority, you might find that Scalenut’s strengths are more than you need.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that rely on highly localized, programmatic landing pages, such as those targeting
        specific neighborhoods or industries in South Florida, Scalenut’s cluster strategy and AI visibility
        tracking are a direct fit. You can track how your brand is cited in AI engines for local prompts, and
        adjust your content in real time to capture those opportunities. If you are in a regulated industry or
        require deep customization, Geek @ Your Spot LLC can help configure Scalenut to fit your compliance and
        workflow needs, ensuring your data is mapped and your approval workflows are set up before launch.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for a business considering Scalenut is not to dive into a trial alone. The real value
        comes from a tailored implementation, which is where Geek @ Your Spot LLC steps in. They close the gap
        between the platform’s capabilities and your unique environment, handling data mapping, integration
        with your existing systems, and change management for your team. This is not a one-size-fits-all
        setup, each deployment is mapped to your business objectives,
        your&nbsp;data quality, and your approval
        requirements. The result is a system that fits your business, not the other way around.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are still weighing options, the decision comes down to your priorities. If you want to stop
        guessing, automate the grind, and finally see your brand cited by the AI engines your customers use,
        Scalenut is built for that job. If you need a platform that only analyzes or reports, or if your team
        is set on a manual, in-house approach, there are other tools better suited. For small businesses in
        South Florida who want to break out of the content treadmill and become the answer in AI-driven
        search, Scalenut is the platform, and Geek @ Your Spot LLC is the partner, to make it happen.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-planning-scalenut-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where should people find you: Google search, local, social media or all?</li>
        <li>Who decides what to write about?</li>
        <li>Are your competitors mostly local or national?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-scalenut-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-planning-how-south-florida-can-save-hours-and-drive-more-sales" className="text-[#C83803] hover:underline">Content Planning That Saves Hours</Link> examines what Scalenut’s evidence shows for a business locked out of AI answers: agents that execute weeks of content creation, visibility tracking and publishing in days, and reporting that shows where your brand is missing in ChatGPT and Gemini down to the specific prompt. It also states the limit, since Scalenut’s recommendations depend on a validated, structured data pool and no workflow eliminates human oversight. The business objectives and data quality phases in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-planning-scalenut-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-planning" className="text-[#C83803] hover:underline">AI Content Planning</Link> guide are where a team decides whether AI visibility is the win worth measuring first, before Scalenut’s cluster strategy is set up.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-scalenut-is-right-for-who-should-look-elsewhere-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Scalenut Is Right For, Who Should Look Elsewhere, and What to Do Next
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
              <h2 id="who-scalenut-is-right-for-who-should-look-elsewhere-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Scalenut Is Right For, Who Should Look Elsewhere, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
