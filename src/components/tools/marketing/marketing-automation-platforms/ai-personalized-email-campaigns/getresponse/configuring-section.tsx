import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCogs,
  faUserCheck,
  faComments,
  faWrench,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function ConfiguringSection() {
  const points = [
    { icon: faCogs, color: "text-[#C83803]", label: "Custom Workflow Rules" },
    { icon: faUserCheck, color: "text-white", label: "Lead Scoring Thresholds" },
    { icon: faComments, color: "text-[#C83803]", label: "Dynamic Email Content" },
    { icon: faWrench, color: "text-white", label: "Sender Domain Setup" },
    { icon: faEye, color: "text-[#C83803]", label: "Live Testing & QA" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Setting up GetResponse for personalized email campaigns means configuring automation rules, segmentation
        logic, and data flows that match how your business actually works. GetResponse is a configuration-driven
        platform: you set up workflows, triggers, and segments using its own interface, not by writing code. For
        small businesses in South Florida, this means you can automate complex follow-up and nurture sequences
        without needing a developer, but the real power comes from getting the details right at setup.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first step is mapping where your leads come from. GetResponse connects directly with website forms,
        Facebook Lead Ads, and landing pages built on its own platform. When a lead submits a form, their data
        enters your GetResponse account instantly, ready for segmentation and automated follow-up. If you already
        have forms on your site, Geek @ Your Spot will configure the integration so every new contact is routed to
        the right list or segment in GetResponse, not lost in a spreadsheet or siloed in another tool.</p>
      <p className="text-base text-white shadow-text pt-3">
        Segmentation is the core of how GetResponse personalizes campaigns. You can create custom segments based on
        any data you collect, source, location, activity, or tags applied by the system. The platform supports
        unlimited tags for profiling, so you can track what each contact has done (clicked a link, downloaded a lead
        magnet, abandoned a cart) and use that to trigger different journeys. GetResponse’s rules engine lets you
        set up automated actions: when a contact meets certain conditions, they move into a new segment or receive a
        specific message. This is real-time and automatic, so your list stays organized and your follow-up always
        fits the moment.</p>
      <p className="text-base text-white shadow-text pt-3">
        Automation workflows in GetResponse are built visually. You define what triggers an action (like a form
        submission, a tag being added, or a purchase), then set the sequence of emails or other messages to follow.
        For example, a new subscriber can be greeted with a welcome email, then a series of nurture messages spaced
        over several days. If they click a link or make a purchase, the workflow can branch, sending them different
        content or offers. This logic can be as simple or detailed as your process requires. Geek @ Your Spot works
        with you to map out these sequences, ensuring each type of lead receives the right path, avoiding the trap
        of squeezing everyone into a single generic flow.</p>
      <p className="text-base text-white shadow-text pt-3">
        GetResponse also supports advanced automation like abandoned cart recovery, product recommendations, and
        behavior-triggered messages. For ecommerce, you can set up workflows to remind visitors about items left in
        their cart, or send offers based on browsing history. These automations use real-time data from your site
        and contact list, updating segments and triggering messages without manual steps. Geek @ Your Spot
        configures these flows for you, connecting your store or CRM where needed and testing each scenario to make
        sure nothing slips through the cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        Personalization in GetResponse goes beyond first names. The platform uses dynamic content blocks, so you can
        display different text, images, or offers to each segment within a single campaign. If you want to show a
        different product or call-to-action based on a contact’s interests or past actions, you set the rules once
        and GetResponse handles the rest. Geek @ Your Spot helps you define these rules and set up the templates, so
        your emails always feel relevant without you having to build dozens of separate campaigns.</p>
      <p className="text-base text-white shadow-text pt-3">
        The extension mechanism in GetResponse is integration-driven, not open scripting. You can connect with
        outside tools using prebuilt integrations (like Facebook Lead Ads or Leadpages), but the platform does not
        expose custom scripting or an <GlossaryLink slug="software-development-kit" className="text-[#0B162A] hover:underline">SDK</GlossaryLink> for deep custom logic. Where you need to connect GetResponse to other
        systems, your CRM, ecommerce store, or analytics, Geek @ Your Spot handles the data mapping and integration
        setup, using the platform’s supported connectors. This keeps your stack simple and avoids the maintenance
        burden of custom code.</p>
      <p className="text-base text-white shadow-text pt-3">
        One area where configuration matters is automation limits by plan. The Starter tier supports one automation
        workflow, while higher tiers allow unlimited workflows. For businesses with several distinct customer
        journeys (for example, new leads, repeat buyers, and lapsed customers), Geek @ Your Spot will advise whether
        your requirements fit within a single workflow or if you need a higher tier for full flexibility. This
        prevents you from outgrowing your plan too soon or paying for features you will not use.</p>
      <p className="text-base text-white shadow-text pt-3">
        List management is another core configuration step. GetResponse lets you create multiple lists and segments,
        and you can automate contact movement between them based on behavior or data changes. For example, a lead
        who moves from prospect to customer can be automatically removed from one nurture sequence and added to a
        post-purchase flow. Geek @ Your Spot sets up these transitions so your messaging always matches where the
        contact is in their journey, reducing manual list cleanup and the risk of sending the wrong message at the
        wrong time.</p>
      <p className="text-base text-white shadow-text pt-3">
        GetResponse’s campaign builder includes a drag-and-drop editor for emails and landing pages. You do not need
        to know HTML to design professional messages, but you can access the source code if you want deeper
        customization. Geek @ Your Spot typically sets up a library of branded templates so your team can launch new
        campaigns quickly, with all personalization and dynamic content rules already built in. This means less time
        spent on formatting and more on strategy and testing.</p>
      <p className="text-base text-white shadow-text pt-3">
        Analytics and reporting are part of the configuration process as well. GetResponse tracks opens, clicks,
        conversions, and list growth for every campaign, and you can set up dashboards to monitor what matters most
        to your business. Geek @ Your Spot works with you to define the right metrics and reporting views, so you
        always know which campaigns are working and where to optimize next.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, configuring GetResponse is about setting up the automation, segmentation, and integration rules
        that match your real business needs. Geek @ Your Spot brings experience in mapping these flows, connecting
        your lead sources, and building out the logic so your campaigns run themselves. The end result is a system
        that delivers personalized follow-up at scale, with no manual chasing required, and a setup that grows with
        your business instead of holding it back.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="configuring-getresponse" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Configuring GetResponse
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
              <h2 id="configuring-getresponse-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Configuring GetResponse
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
