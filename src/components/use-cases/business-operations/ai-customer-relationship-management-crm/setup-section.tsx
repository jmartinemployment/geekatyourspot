import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faRoute,
  faShieldHalved,
  faGears,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function SetupSection() {
  const points = [
    { icon: faMagnifyingGlass, color: "text-white", label: "1. Check Demand & Job Value" },
    { icon: faRoute, color: "text-[#0B162A]", label: "2. Map Sales & Build Pipeline" },
    { icon: faShieldHalved, color: "text-white", label: "3. Register SMS & Auth Email" },
    { icon: faGears, color: "text-[#0B162A]", label: "4. Clean Contacts & Build Workflows" },
    { icon: faRocket, color: "text-white", label: "5. Test & Launch One Lead Source" },
  ];

  const body = () => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Before building anything, we check demand. For an air conditioning company that means looking at what homeowners actually search for, because replacement estimates, repairs and do-it-yourself instructions are different needs worth different amounts to the business. We also ask what a new job is worth after costs, how often an inquiry becomes a sale and whether you can handle more work.</p>
      <p className="text-base text-white shadow-text pt-3">
        Setting up a CRM starts with how you actually sell. We map where your leads come from, who replies, how long a typical sale takes and where leads go cold, then choose the platform that fits and build the pipeline around those steps.</p>
      <p className="text-base text-white shadow-text pt-3">
        We then register your texting, authenticate your email, import and clean your existing contacts, and build the first workflows: the instant reply to a new lead, appointment reminders and a review request. Each is tested before any customer sees it, including questions the assistant should not answer and the rule that stops invitations once someone has booked. We go live with one lead source first.</p>
      <p className="text-base text-white shadow-text pt-3">
        Once the CRM is live, it runs on its own. You see every conversation in one place, and the system tells you when something needs a person. Book a consultation below to talk through where your leads come from today and where they slip away.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-we-set-it-up-for-your-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How We Set It Up for Your Business
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-we-set-it-up-for-your-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How We Set It Up for Your Business
              </h2>
              {body()}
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
