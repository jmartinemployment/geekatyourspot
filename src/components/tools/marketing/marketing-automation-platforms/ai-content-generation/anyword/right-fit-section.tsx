import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faRocket,
  faDatabase,
  faGaugeHigh,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Right for Lean Teams" },
    { icon: faRocket, color: "text-white", label: "Scale Without Hires" },
    { icon: faGaugeHigh, color: "text-[#C83803]", label: "Pre-Spend Scoring" },
    { icon: faDatabase, color: "text-white", label: "Needs Current Data" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Book Free Consultation" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Anyword is designed for small business teams who need to produce and optimize content at scale without
        adding headcount or agency fees. It is a strong fit if you are a business owner, office manager, or
        marketing lead in Miami-Dade, Broward, or West Palm Beach counties who faces the same Friday afternoon
        as the story above: too many channels to fill, too little time, and no budget for a full-service
        agency. If your team is already stretched thin and the thought of producing another month’s worth of
        posts or emails feels impossible, Anyword is built for you.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is especially effective for companies that generate regular marketing content, blog
        posts, social updates, landing pages, and email campaigns, and need every piece to be both on-brand
        and tuned for results. If you have struggled with inconsistent messaging, wasted ad spend on copy that
        did not convert, or simply do not have the hours to test every idea in-market, Anyword’s predictive
        scoring and automated optimization address these pain points directly. It is not a tool for one-off
        projects or teams who want to handcraft every word; it is for those who want a repeatable, scalable
        workflow that delivers measurable outcomes.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Anyword is not for everyone. If your business operates in a highly regulated field where
        every word must be approved by legal, or if you require bespoke creative concepts for every campaign,
        the automation and data-driven approach may not give you the control you want. The platform excels at
        optimizing for performance and consistency, but it is not a substitute for a full creative agency when
        you need original branding, custom illustration, or high-concept campaigns. If your content needs are
        sporadic or limited to a single channel, a simpler, single-purpose tool might serve you just as well
        at a lower cost.</p>
      <p className="text-base text-white shadow-text pt-3">
        Anyword also assumes you have some clarity on your audience and business goals. Its predictive scores
        and optimization features are powerful, but they work best when you can define who you are trying to
        reach and what you want them to do. If you have not yet mapped your customer personas or set clear
        marketing objectives, you will get less from the platform. This is where working with a specialist
        like Geek @ Your Spot LLC matters: the right implementation ensures your data, brand voice, and audience
        segments are set up from the start, so Anyword’s automation delivers real value instead of generic
        output.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams ready to move beyond manual content creation, the next step is not to buy a license and hope
        for the best. The value of Anyword comes from how it is set up and integrated into your workflow. Geek @ Your Spot LLC’s approach, define objectives, assess data, select the right tools, and map out the
        implementation, ensures you do not just add another subscription to your stack. Instead, you get a
        system that slots into your existing processes, automates the busywork, and lets your team focus on
        what drives revenue.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are on the fence, start with the free trial. Use it to see how Anyword handles your actual
        content needs, real posts, real emails, real campaigns. Pay attention to how much time you get back,
        whether the predictive scores match your own results, and how well the platform fits with your current
        systems. The right fit is not just about features; it is about whether the tool changes your week for
        the better. If it does, you will see it in the hours you save, the consistency of your messaging, and
        the results of your next campaign. If it does not, you will know before you spend a dollar.</p>
      <p className="text-base text-white shadow-text pt-3">
        The landscape for AI Content Generation is crowded, but few platforms are built with the
        realities of a small South Florida business in mind. Anyword is one of them. The teams that get the
        most from it are those who know what they need to say, want to say it more often, and cannot afford to
        waste time or budget on guesswork. For those teams, Anyword is not just another tool, it is the
        difference between falling behind and pulling ahead, one post at a time.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-generation-anyword-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What do you need written: blog posts, ads, social posts or marketing emails?</li>
        <li>Who writes it now?</li>
        <li>About how many pieces a month do you publish now, and what is your goal?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-anyword-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> tests Anyword’s core claim, that it can predict which ad or email version will perform before you spend a dollar on clicks, using audience data, automated A/B tests and live engagement feedback, and it states the limit the vendor’s own case rests on: it optimizes what you already do and cannot make a weak offer or irrelevant campaign profitable. The post also notes that Anyword depends on current data, so old or scattered inputs only amplify the gaps. The objectives and data quality phases in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-anyword-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-generation" className="text-[#C83803] hover:underline">AI Content Generation</Link> guide are where those audience segments get defined before scoring means anything.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-anyword-is-right-for-who-should-look-elsewhere-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Anyword Is Right For, Who Should Look Elsewhere, and What to Do Next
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
              <h2 id="who-anyword-is-right-for-who-should-look-elsewhere-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Anyword Is Right For, Who Should Look Elsewhere, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
