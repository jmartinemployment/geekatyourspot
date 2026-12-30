import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBan,
  faCheckDouble,
  faComments,
  faPhoneSlash,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";

export default function TextMessagesSection() {
  const points = [
    { icon: faComments, color: "text-white", label: "Appointment Confirmations" },
    { icon: faCheckDouble, color: "text-[#0B162A]", label: "Double Opt-In (Reply YES)" },
    { icon: faBan, color: "text-white", label: "No Marketing Texts" },
    { icon: faPhoneSlash, color: "text-[#0B162A]", label: "Reply STOP to Opt Out" },
    { icon: faShieldHalved, color: "text-white", label: "Phone Number Privacy" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        <strong>Appointment confirmation text messages.</strong> When you book an appointment with Geek @ Your Spot LLC by calling <a id={`terms-and-conditions-sms-tel${idSuffix}`} href="tel:+15618656990" className="text-[#0B162A] hover:underline">(561)
        865-6990</a>, our AI receptionist asks whether you would like a text message confirming it. If you
        agree, we send one text from (561) 865-6990 asking you to reply YES, and we send the confirmation
        only after you do. You do not have to agree to texts to book an appointment. These are informational
        messages about your appointment; we send no marketing texts.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li><strong>Frequency:</strong> message frequency varies. We send one request and one confirmation for each appointment you ask us to confirm by text.</li>
        <li><strong>Cost:</strong> message and data rates may apply.</li>
        <li><strong>Opt out:</strong> reply <strong>STOP</strong>, UNSUBSCRIBE, CANCEL, END, or QUIT and you will receive no further texts. Reply START to resubscribe.</li>
        <li><strong>Help:</strong> reply <strong>HELP</strong>, or call us at (561) 865-6990.</li>
        <li>Carriers are not liable for any delayed or undelivered messages.</li>
        <li>How we handle your phone number is described in our <a id={`terms-and-conditions-sms-privacy${idSuffix}`} href="/privacy-policy#text-messages" className="text-[#0B162A] hover:underline">Privacy Policy</a>.</li>
      </ul>
    </>
  );

  return (
    <div id="text-messages">
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Text Messages (SMS)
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Text Messages (SMS)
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
    </div>
  );
}
