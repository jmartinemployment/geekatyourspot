import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBan,
  faCalendarCheck,
  faChartLine,
  faComments,
  faScaleBalanced,
  faServer,
} from "@fortawesome/free-solid-svg-icons";

export default function HowWeUseSection() {
  const points = [
    { icon: faCalendarCheck, color: "text-white", label: "Confirm & Prep Bookings" },
    { icon: faComments, color: "text-[#0B162A]", label: "Reply & Follow Up" },
    { icon: faChartLine, color: "text-white", label: "Improve Site Analytics" },
    { icon: faServer, color: "text-[#0B162A]", label: "Maintain Site Security" },
    { icon: faScaleBalanced, color: "text-white", label: "Meet Legal Obligations" },
    { icon: faBan, color: "text-[#0B162A]", label: "Never Sold or Shared" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        We use the information we collect for the purposes listed below, and for no others.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>We use your booking details to reserve your time on our calendar, send you a confirmation email, and prepare for the conversation.</li>
        <li>We use your contact details to reply when you reach out to us and to follow up about a consultation you booked.</li>
        <li>We use analytics data to learn which pages are useful, which ones confuse people, and how visitors find us, so that we can improve the site.</li>
        <li>We use the visit record the site keeps to send ourselves a report of the previous day&rsquo;s visitors each morning, and to notify ourselves when a visit from Florida shows strong interest in our services, so that we can follow up with people who want to hear from us.</li>
        <li>We use server logs to keep the site running, investigate errors, and protect the site against abuse.</li>
        <li>We use information when the law requires it, or when we need it to protect our rights or the safety of others.</li>
      </ul>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        What We Do Not Do
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        We do not sell your personal information, and we do not share it with other companies for their own
        marketing.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-we-use-your-information" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How We Use Your Information
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-we-use-your-information-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How We Use Your Information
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
