import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function FaqSection() {
  return (
    <section className="min-h-screen bg-[#024059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="frequently-asked-questions" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What languages are supported?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic transcribes in over 60 languages. It automatically detects the language, so you can
              use it with most major languages, not just English.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do you only transcribe audio?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No. Castmagic works with both audio and video recordings. You can upload a file, use a YouTube
              or Vimeo link, connect RSS feeds, Reels, Zapier, Zoom, Drive, and more. Once you have your
              transcript, you can use prompts or Magic Chat to create other written content tailored to your
              needs.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How accurate is AI note taking?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic uses AI to generate precise transcriptions. Your audio is converted to text with high
              accuracy, so you get reliable notes.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How accurate is AI transcription compared to human transcribers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              With clear audio, Castmagic delivers 90-99% accuracy. This matches the level of human
              transcribers but is much faster and more affordable.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do AI transcription services remove filler words automatically?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic automatically removes filler words like &quot;um,&quot; &quot;uh,&quot; and
              repeated phrases. You get clean text that is ready to use without extra editing.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is there a free trial?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. You can try Castmagic for free with a few episodes to see how it works before you commit.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How much does podcast transcription cost?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Manual transcription can cost $60 to $180 per hour-long episode. Castmagic is priced at $19 for
              300 minutes of transcription, and you also get automatic show notes, social posts, newsletters,
              and more from the same transcript. This makes it much more cost-effective than traditional
              services.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What&#39;s the fastest and easiest way to get a podcast transcript?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              With Castmagic, you can transcribe any podcast in under 60 seconds. Just upload your file or
              paste a URL. You get a 98% accurate transcript with automatic speaker detection and timestamps,
              all in one click.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Why should I add a transcript to my podcast?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Transcripts make your podcast searchable on Google, help deaf or hard-of-hearing listeners
              access your show, and let you easily turn episodes into blog posts or social media content. This
              expands your reach beyond just podcast platforms.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How do I turn a StreamYard recording into content?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Export your StreamYard recording and drag it into Castmagic. It transcribes in minutes. Then
              pick a content preset or set your own prompt, and Castmagic drafts content in your voice. Edit,
              add your links, and publish. The whole process takes minutes, not hours.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Will the content sound like me?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic drafts content using your actual words. You can set custom prompts for your tone,
              structure, and rules. Save your prompt for future use and every episode stays on-brand. You
              remain the editor, and Castmagic helps you skip the blank page.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I repurpose my whole back-catalog at once?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              For a single recording, use the Castmagic app. If you want to work with your entire library,
              like making a lead magnet, book, or course, connect Castmagic to Claude with the MCP connector.
              Claude can search and build from every recording you have.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How accurate is the transcription it builds from?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic uses advanced speech models with support for over 60 languages, automatic <GlossaryLink slug="language-detection">language
              detection</GlossaryLink>, and speaker labeling. Clear audio usually transcribes at over 95% accuracy. You can
              also use a custom vocabulary list to keep names, products, and jargon spelled correctly.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Where do I get the file from StreamYard?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Download your recording from the StreamYard dashboard after your broadcast. Then drag it into
              Castmagic. Local recordings work best, but any clean export will transcribe the same way.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can it handle a long webinar or multi-guest live show?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic can handle multi-hour streams and panels. It applies speaker labels so each host
              and guest is separated, and timestamps make it easy to find specific segments.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is Castmagic?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic is an AI content-repurposing platform that turns audio and video recordings into
              transcripts, blog drafts, newsletters, social posts, show notes, and other content assets. Its
              main use is to help businesses reuse ideas from existing recordings in many different formats.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Who is Castmagic for?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic is for podcasters, video creators, marketing agencies, internal content teams, and
              businesses that regularly produce recorded material. Its official FAQ highlights podcast hosts,
              video streamers, and long-form content creators who want to get more value from their
              recordings.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does Castmagic work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You upload a recording, paste a supported media link, or connect a source. Castmagic transcribes
              the material and uses the transcript to generate content. You can set up recurring prompts so
              each new recording automatically produces a consistent set of drafts, like show notes,
              newsletters, and social posts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What kinds of content can Castmagic create?
            </h3>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
              <li>Blog articles, newsletters, and show notes.</li>
              <li>LinkedIn posts, X threads, and Instagram captions.</li>
              <li>YouTube descriptions, chapters, and scripts.</li>
              <li>Quotes, highlights, and how-to guides.</li>
              <li>Captioned video clips, image carousels, and audiograms.</li>
              <li>Meeting recaps, action items, and follow-up emails.</li>
            </ul>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Castmagic turn a podcast or video into a blog post?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic can draft a long-form article from a recording. It also supports long-form pieces
              developed across several recordings, so you can use more than one interview or episode.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Castmagic create social media posts?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. It generates platform-oriented drafts, including LinkedIn posts, X threads, Instagram
              captions, and short-form video scripts. You can use brand voice settings and custom prompts to
              shape the tone and structure of those drafts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Castmagic create short video clips?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic’s Studio can create captioned clips in vertical, square, and landscape formats:
              9:16, 1:1, and 16:9. It supports multi-clip timelines and captions that highlight the active
              spoken word.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Castmagic create carousels and audiograms?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic can draft carousel slides and captions from a recording, with styling options and
              numbered-slide exports. For audio-only material, it can create audiograms, waveform videos
              designed for social sharing.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I make Castmagic content sound like my brand?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Castmagic lets you set brand voice options, edit templates, and use custom prompts. You can
              control the tone, vocabulary, length, and structure of your content instead of using only the
              default settings.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Castmagic free, and how does pricing work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Castmagic offers a free trial. Paid plans are usage-based, so your cost depends on how much
              transcription and content you process. The vendor publishes its pricing, but the official FAQ
              does not list exact subscription prices or trial limits.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
