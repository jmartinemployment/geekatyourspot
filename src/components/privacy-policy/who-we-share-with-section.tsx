import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faCloud,
  faDatabase,
  faGavel,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

export default function WhoWeShareWithSection() {
  const points = [
    { icon: faCalendarCheck, color: "text-white", label: "Google Calendar & Analytics" },
    { icon: faPaperPlane, color: "text-[#0B162A]", label: "Resend Email Delivery" },
    { icon: faPhone, color: "text-white", label: "Twilio Voice & SMS" },
    { icon: faCloud, color: "text-[#0B162A]", label: "Vercel & Railway Hosting" },
    { icon: faDatabase, color: "text-white", label: "Supabase Visit Database" },
    { icon: faGavel, color: "text-[#0B162A]", label: "Legal Disclosures Only" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        We share personal information only with the companies that help us run the site, the booking
        process, and our phone line, and only so that they can do that work for us.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li><strong>Google</strong> provides Google Calendar, where your appointment is saved with your name and email address. Google also provides Google Analytics, which processes the visit data described above.</li>
        <li><strong>Resend</strong> delivers the confirmation email we send when you book.</li>
        <li><strong>Twilio</strong> carries calls to our business line and delivers our text messages.</li>
        <li><strong>Vercel</strong> hosts the site and handles the requests your browser makes to it.</li>
        <li><strong>Railway</strong> runs the servers that receive the visit record and prepare our daily report.</li>
        <li><strong>Supabase</strong> hosts the database where the visit record is stored.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        We may also disclose information when a law, a court order, or a government request requires it, or
        when we need to protect our rights, our clients, or the public. If Geek @ Your Spot LLC is ever sold
        or merged with another company, the information we hold may transfer to the new owner, who will remain
        bound by this policy for the information collected under it.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-we-share-it-with" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who We Share It With
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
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
              <h2 id="who-we-share-it-with-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who We Share It With
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
