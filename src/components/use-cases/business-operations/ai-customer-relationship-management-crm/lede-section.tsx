import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDatabase,
  faBolt,
  faCalendarCheck,
  faStar,
  faUserCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function LedeSection() {
  const points = [
    { icon: faDatabase, color: "text-[#C83803]", label: "Unified Customer Records" },
    { icon: faBolt, color: "text-white", label: "One-Minute Lead Replies" },
    { icon: faCalendarCheck, color: "text-[#BF5934]", label: "Auto-Booked Appointments" },
    { icon: faStar, color: "text-[#C83803]", label: "Reminders & Review Requests" },
    { icon: faUserCheck, color: "text-white", label: "Human Handoff Ready" },
  ];

  const body = () => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        An AI customer relationship management system, or AI CRM, keeps every customer, conversation and appointment in one record and uses rules and AI to handle the routine parts of follow-up. It answers a new lead within a minute, books the appointment, sends the reminder and asks for the review, while a person steps in whenever a conversation needs one.</p>
      <p className="text-base text-white shadow-text pt-3">
        Picture an air conditioning company in Palm Beach County. A homeowner searches for a replacement estimate, lands on a page with one clear request button, asks a question and sends the form. A reply goes out within a minute, an assistant answers routine questions from approved information, the office sees the homeowner’s details, and an appointment is booked. The follow-up stops as soon as the appointment exists. Plumbers, roofers and other trades work the same way.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida, this matters because leads arrive from forms, calls, texts and social messages at all hours, and customers often contact several companies at once. A business that replies first and stays organized tends to win the job. A CRM makes that reply happen even when the owner is on a job site.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC sets up and configures AI CRM platforms for small businesses in Miami-Dade, Broward and Palm Beach counties, so the pipeline, the texting rules and the automations match how your business actually sells.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="what-is-ai-customer-relationship-management-crm" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What Is AI Customer Relationship Management (CRM)?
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
              <h2 id="what-is-ai-customer-relationship-management-crm-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What Is AI Customer Relationship Management (CRM)?
              </h2>
              {body()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
