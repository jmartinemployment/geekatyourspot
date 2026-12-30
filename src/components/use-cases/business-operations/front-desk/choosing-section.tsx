import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faComments,
  faPhone,
  faScaleBalanced,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";

export default function ChoosingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Target Missed Contacts" },
    { icon: faPhone, color: "text-[#0B162A]", label: "Voice First for Callers" },
    { icon: faComments, color: "text-white", label: "Chat First for DMs" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "One Platform or Two" },
    { icon: faSliders, color: "text-white", label: "Control Human Involvement" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">Start where your business loses the most contacts. If most new customers call you, and those calls go to voicemail while you are on a job, begin with the AI receptionist. If most of them message you on Instagram, WhatsApp, or your website, begin with the chatbot.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">If both happen every week, decide whether you want one platform or two. One platform, such as Dapta or My AI Front Desk, keeps calls and messages on the same timeline with one set of answers to maintain. Two specialist tools, such as Smith.ai on the phone and Manychat on Instagram, go deeper on each channel but leave you two systems to keep in step.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">Decide also how much a person should stay involved. Smith.ai and Tidio are built around a member of staff taking over part of the work. The others are designed to handle the whole conversation and bring a person in only when one of your rules says so.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="voice-chat-or-both" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Voice, Chat, or Both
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
              <h2 id="voice-chat-or-both-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Voice, Chat, or Both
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
