import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faCalendarCheck,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

export default function ContactSection() {
  const points = [
    { icon: faArrowsRotate, color: "text-white", label: "Policy Updates Posted" },
    { icon: faCalendarCheck, color: "text-[#0B162A]", label: "Effective Date Updated" },
    { icon: faPhone, color: "text-white", label: "Call (561) 865-6990" },
    { icon: faEnvelope, color: "text-[#0B162A]", label: "Write to Delray Beach" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        We may update this policy when our site or our services change. When we do, we will post the new
        version on this page and change the effective date in the first section. The version posted when you
        use the site is the version that applies to that visit.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you have a question about this policy or want to make a request about your information, call us at <a id={`privacy-policy-contact-tel${idSuffix}`} href="tel:+15618656990" className="text-[#0B162A] hover:underline">(561)
        865-6990</a> or write to us at the address below.</p>
      <p className="text-base text-white shadow-text pt-3">
        <strong>Geek @ Your Spot LLC</strong><br />2025 NW 18th Street<br />Delray Beach, FL 33445</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="changes-and-how-to-reach-us" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Changes and How to Reach Us
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="changes-and-how-to-reach-us-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Changes and How to Reach Us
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
