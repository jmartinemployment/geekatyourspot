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
        Moosend is best suited for small businesses in Miami-Dade, Broward, and Palm Beach counties that need to
        automate personalized email campaigns without hiring a dedicated marketing team. The platform’s strengths
        are most visible for teams who already have a subscriber list, but struggle to send relevant follow-ups or
        segment their audience by interest, engagement, or buying stage. If your current process means sending the
        same email to everyone, or if you are losing track of who to follow up with and when, Moosend can turn that
        list into an active pipeline that runs itself.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that get the most value from Moosend are those with a clear need to scale their email
        marketing without adding staff or burning out the team. This includes eCommerce stores, SaaS providers,
        publishers, bloggers, and agencies, sectors where list growth and engagement are critical, but resources are
        limited. If you want to nurture leads, recover abandoned carts, or re-engage inactive contacts with minimal
        manual effort, Moosend’s automation and segmentation tools will save you hours each week and help you move
        beyond one-size-fits-all messaging.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend is also a strong fit for teams that want to experiment and iterate. Its pre-built automation
        recipes, templates, and AI writer mean you can test new campaigns, segmentations, or content variations
        quickly, without starting from scratch each time. If you are not sure what will resonate with each segment,
        Moosend’s analytics and reporting features make it easy to see what works and adjust your approach. For
        businesses where marketing is just one of many hats worn by a small team, this ability to try, learn, and
        refine is a practical advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Moosend is not the right solution for every business. If you need a full CRM with sales pipeline
        management, deep integration with in-house systems, or support for channels beyond email and landing pages,
        you may need to look at broader marketing suites or platforms with native CRM modules. For example,
        businesses that rely heavily on <GlossaryLink slug="sms-marketing">SMS</GlossaryLink>, social media
        automation, or advanced sales workflows may find that Moosend’s focus on email leaves gaps compared to tools
        like ActiveCampaign or Mailchimp. Similarly, if your team already uses a platform with robust integrations
        or you require highly customized reporting across multiple channels, Moosend may not cover every need out of
        the box.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another consideration is data structure and technical constraints. Moosend requires that imported lists be
        in CSV or Excel format, UTF-8 encoded, and free of special characters. If your data sources are messy or you
        rely on complex, multi-table exports, some upfront work will be needed to clean and import your contacts.
        For most small businesses, this is a one-time task, but for those with highly fragmented or legacy data, it
        can add time to deployment.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams that want to move quickly, Moosend’s setup is straightforward: connect your list, configure
        segments and triggers, and start automating follow-ups. The learning curve is manageable, especially with
        the help of a consultant who understands both the tool and your business context. Geek @ Your Spot
        specializes in guiding small businesses through this process, from mapping your current data to configuring
        automation that matches your real workflows. The goal is to get campaigns running with minimal disruption
        and to build a foundation that can grow as your business does.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are considering Moosend, the next step is to look at your current process and identify where manual
        effort is costing you most, whether that’s in sending follow-ups, segmenting lists, or drafting new
        campaigns. Moosend’s automation and AI features are designed to remove those bottlenecks, so your team can
        focus on strategy and customer relationships rather than repetitive tasks. For South Florida businesses who
        want to make every email count, Moosend offers a practical path to more consistent, effective, and scalable
        marketing.</p>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-right-fit-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/what-miami-businesses-miss-without-local-ai-automation" className="text-[#C83803] hover:underline">What Miami Businesses Miss Without Local AI Automation</Link> weighs what <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-right-fit-brevo${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/brevo" className="text-[#C83803] hover:underline">Brevo</Link>, Mailchimp, GetResponse, MailerLite and ActiveCampaign publish about personalized campaigns and sets out the conditions, clean contact data and segments that mean something, that decide whether any platform, Moosend included, delivers those numbers for your list.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a href="#consultationAppointment2xl" id={`tools-marketing-ai-personalized-email-campaigns-moosend-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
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
              <h2 id="who-benefits-most-from-moosend-who-should-look-elsewhere-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who benefits most from Moosend, who should look elsewhere, and what to do next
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
              <h2 id="who-benefits-most-from-moosend-who-should-look-elsewhere-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who benefits most from Moosend, who should look elsewhere, and what to do next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
