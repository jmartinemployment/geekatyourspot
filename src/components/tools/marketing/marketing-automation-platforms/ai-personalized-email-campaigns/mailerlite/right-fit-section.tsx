import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faBullseye,
  faHandshake,
  faTriangleExclamation,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Ideal Team Profile" },
    { icon: faBullseye, color: "text-white", label: "Clear Growth Goals" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Sales & Marketing Alignment" },
    { icon: faTriangleExclamation, color: "text-white", label: "When To Wait" },
    { icon: faRocket, color: "text-[#C83803]", label: "Confident Next Steps" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        MailerLite is a strong fit for small businesses in South Florida that want to run professional, personalized
        email campaigns without hiring a full-time marketing manager or buying into a complex enterprise platform.
        It is built for teams that need automation, segmentation, and branded templates, but do not want to spend
        weeks on setup or rely on outside developers to make changes. If your goal is to send timely, relevant
        messages that convert leads and keep customers engaged, MailerLite delivers the tools to do that
        efficiently.</p>
      <p className="text-base text-white shadow-text pt-3">
        Businesses that benefit most from MailerLite are those with a clear need for automation and segmentation,
        but limited in-house marketing resources. If you are running a retail shop, local service, nonprofit, or
        professional practice and your email list is growing past what you can manage by hand, MailerLite lets you
        scale up without adding complexity. It is also suitable for teams that want to test and optimize their
        campaigns over time, using built-in reporting to track what works, so you can improve results without
        guessing.</p>
      <p className="text-base text-white shadow-text pt-3">
        On the other hand, MailerLite is not the right platform for every business. If you need deep CRM
        integration, advanced SMS or multi-channel automation, or highly customized workflows that span multiple
        business units, MailerLite’s focus on simplicity may feel limiting. Larger organizations or those with
        complex sales cycles might find its automation builder less flexible than the top-end enterprise suites. And
        if your team already relies on a platform that combines email, CRM, SMS, and <GlossaryLink slug="web-chat">web chat</GlossaryLink> in one, MailerLite’s
        email-first approach may not replace that stack.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that want to move forward with MailerLite, the next step is a focused implementation. This
        means starting with a clear objective, such as increasing lead follow-up, reducing manual workload, or
        improving campaign relevance, and mapping your existing contact data to MailerLite’s segmentation and
        automation structure. Geek @ Your Spot works with local teams to make this transition smooth: defining
        segments, setting up branded templates, configuring triggers, and integrating forms and ecommerce platforms
        where needed. The goal is to get you sending your first personalized email campaigns quickly, with all the
        reporting and automation in place to measure success.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are still weighing options, compare MailerLite directly to what you use now and what you are
        considering. Look at how each platform handles segmentation, automation, template management, and reporting,
        these are the areas where manual work and errors pile up fast. A good fit means your team spends less time
        managing lists and building emails, and more time acting on what your data tells you. If that is what you
        want from your email marketing, MailerLite is built for your scale and your week, not for an enterprise with
        a dedicated IT staff.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision comes down to what matters most for your business: if you need simple, reliable automation and
        personalization that fits your team and your budget, MailerLite is worth serious consideration. For South
        Florida small businesses ready to step up from generic batch emails to campaigns that actually drive
        results, it is a platform that delivers what it promises, without a learning curve that gets in the way.</p>
      <p className="text-base text-white shadow-text pt-3">
        For how MailerLite&apos;s automation builder and AI assistant compare with what <Link id={`tools-marketing-ai-personalized-email-campaigns-mailerlite-right-fit-brevo${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/brevo" className="text-[#C83803] hover:underline">Brevo</Link>, Mailchimp, GetResponse and ActiveCampaign report for personalized campaigns, and for the limits of those vendor figures, read our post <Link id={`tools-marketing-ai-personalized-email-campaigns-mailerlite-right-fit-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/what-miami-businesses-miss-without-local-ai-automation" className="text-[#C83803] hover:underline">What Miami Businesses Miss Without Local AI Automation</Link> before you commit a list to any of them.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a href="#consultationAppointment2xl" id={`tools-marketing-ai-personalized-email-campaigns-mailerlite-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many contacts are on your list?</li>
        <li>What should the emails get people to do: call, book or buy?</li>
        <li>Which email tool do you use now?</li>
      </ul>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-mailerlite-is-right-for-who-it-is-not-and-how-to-move-forward" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who MailerLite is right for, who it is not, and how to move forward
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
              <h2 id="who-mailerlite-is-right-for-who-it-is-not-and-how-to-move-forward-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who MailerLite is right for, who it is not, and how to move forward
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
