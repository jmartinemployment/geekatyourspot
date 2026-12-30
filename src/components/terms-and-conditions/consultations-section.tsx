import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClipboardCheck,
  faClock,
  faFileContract,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

export default function ConsultationsSection() {
  const points = [
    { icon: faCalendarCheck, color: "text-white", label: "Free Consultations" },
    { icon: faClock, color: "text-[#0B162A]", label: "Eastern Time Zone" },
    { icon: faPhone, color: "text-white", label: "Call to Cancel or Change" },
    { icon: faFileContract, color: "text-[#0B162A]", label: "Signed Paid Agreements" },
    { icon: faClipboardCheck, color: "text-white", label: "Clear Scope & Fees" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        You can book a free consultation through the scheduler on the site. Booking a consultation does not
        obligate you to hire us, and it does not obligate us to take on your project. Appointment times are
        shown and kept in Eastern Time.</p>
      <p className="text-base text-white shadow-text pt-3">
        Please give accurate contact details when you book, and do not book times you do not plan to keep. If
        you need to change or cancel an appointment, call us at <a id={`terms-and-conditions-consultations-tel${idSuffix}`} href="tel:+15618656990" className="text-[#0B162A] hover:underline">(561)
        865-6990</a>. We may cancel appointments that appear to be false or abusive.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Paid Engagements
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Any paid work we do for you, such as an <Link id={`terms-and-conditions-consultations-audit${idSuffix}`} href="/architectural-infrastructure-audit" className="text-[#0B162A] hover:underline">Architectural
        Infrastructure Audit</Link>, an implementation, or ongoing support, is governed by a separate written
        agreement that both of us sign. That agreement describes the scope, fees, and responsibilities of the
        work. If it conflicts with these terms, the signed agreement controls for that work.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="consultations-and-client-work" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Consultations and Client Work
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
              <h2 id="consultations-and-client-work-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Consultations and Client Work
              </h2>
              {body("-lg")}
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
