import { clsx } from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faBolt,
  faBullseye,
  faChartLine,
  faCircleCheck,
  faCircleQuestion,
  faCogs,
  faCompass,
  faFileLines,
  faGears,
  faLayerGroup,
  faLightbulb,
  faListCheck,
  faRocket,
  faShieldHalved,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import type { ArticleSection, BlockNode, InlineNode } from "@/lib/content-writer/article-sections";

import { ArticleBody } from "./article-body";
import { backgroundForSection, linkClassForBackground, textOnRight } from "./section-palette";

type ArticleSectionBlockProps = Readonly<{
  section: ArticleSection;
  /** Zero-based position; drives both the background colour and the text side. */
  index: number;
}>;

/*
 * The hand-coded pillar and tool sections, class for class: one block below lg and one from lg
 * up, the heading in seven of twelve columns beside an empty five-column spacer, and the FAQ as
 * a single full-width block with a rule above each question. These go through clsx, never cn():
 * tailwind-merge reads font-[var(--font-sora)] as a font weight and drops font-black.
 */
const H2_MOBILE =
  "text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text";
const H2_DESKTOP =
  "text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text";
const H2_SINGLE =
  "text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text";

/** Headings the exports give their question-and-answer section. */
const QUESTION_HEADINGS = new Set(["Frequently Asked Questions", "People Also Ask"]);

const SECTION_ICONS: IconDefinition[] = [
  faLightbulb,
  faChartLine,
  faGears,
  faCircleCheck,
  faRocket,
  faShieldHalved,
  faBullseye,
  faLayerGroup,
  faListCheck,
  faBolt,
  faUsers,
  faCompass,
  faCogs,
  faArrowsRotate,
  faFileLines,
];

function inlineText(nodes: InlineNode[]): string {
  return nodes
    .map((n) => (n.kind === "text" ? n.text : inlineText(n.children)))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateLabel(text: string, max = 56): string {
  const clean = text.replace(/[:.?!]+$/, "").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > 20 ? cut.slice(0, space) : cut).trim();
}

function buildSectionPoints(
  section: ArticleSection,
  background: string,
  sectionIndex: number,
): Array<{ icon: IconDefinition; color: string; label: string }> {
  const rawLabels: string[] = [];
  const seen = new Set<string>();

  const pushLabel = (text: string) => {
    const label = truncateLabel(text);
    if (label && !seen.has(label.toLowerCase())) {
      seen.add(label.toLowerCase());
      rawLabels.push(label);
    }
  };

  for (const block of section.blocks) {
    if (block.kind === "subheading") {
      pushLabel(block.text);
    } else if (block.kind === "list") {
      for (const item of block.items) {
        if (rawLabels.length >= 6) break;
        pushLabel(inlineText(item));
      }
    }
    if (rawLabels.length >= 6) break;
  }

  if (rawLabels.length < 4) {
    for (const block of section.blocks) {
      if (block.kind === "paragraph") {
        const firstSentence = inlineText(block.children).split(/(?<=[.!?])\s+/)[0] ?? "";
        if (firstSentence.length > 12) pushLabel(firstSentence);
      }
      if (rawLabels.length >= 5) break;
    }
  }

  if (rawLabels.length === 0 && section.heading) {
    pushLabel(section.heading);
  }

  const isNavy = background === "bg-[#023059]" || background === "bg-[#0B162A]";
  const palette = isNavy
    ? ["text-[#C83803]", "text-white", "text-[#BF5934]"]
    : ["text-white", "text-[#0B162A]"];

  return rawLabels.slice(0, 6).map((label, i) => ({
    icon: SECTION_ICONS[(sectionIndex * 3 + i) % SECTION_ICONS.length],
    color: palette[i % palette.length],
    label,
  }));
}

/**
 * One full-height section of an article. Colour and side come from the
 * position, which is what lets a post with two sections and a post with seven
 * use the same code.
 */
export function ArticleSectionBlock({
  section,
  index,
}: ArticleSectionBlockProps): React.JSX.Element {
  const background = backgroundForSection(index);
  const linkClassName = linkClassForBackground(background);
  const onRight = textOnRight(index);
  const questions = section.heading !== null && QUESTION_HEADINGS.has(section.heading);

  const body = (idSuffix = "") => (
    <ArticleBody
      blocks={section.blocks}
      linkClassName={linkClassName}
      sectionId={section.id}
      questions={questions}
      idSuffix={idSuffix}
    />
  );

  if (questions) {
    return (
      <section className={clsx("min-h-screen text-white py-5", background)}>
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-12">
              <h2 id={section.id} className={H2_SINGLE}>
                <FontAwesomeIcon
                  icon={faCircleQuestion}
                  className={clsx(
                    "mr-4 inline-block align-middle",
                    background === "bg-[#023059]" || background === "bg-[#024059]"
                      ? "text-[#C83803]"
                      : "text-[#0B162A]",
                  )}
                  style={{ width: "0.9em", height: "0.9em" }}
                />
                {section.heading}
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
    );
  }

  const spacer = <div className="col-span-5 flex items-center justify-center"></div>;
  const points = buildSectionPoints(section, background, index);
  const desktopIcons = (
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
  );

  return (
    <>
      <section className={clsx("min-h-screen text-white py-5 lg:hidden", background)}>
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            {onRight && spacer}
            <div className="col-span-7">
              {section.heading && (
                <h2 id={section.id} className={H2_MOBILE}>
                  {section.heading}
                </h2>
              )}
            </div>
            {!onRight && spacer}
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className={clsx("min-h-screen text-white py-5 hidden lg:block", background)}>
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            {onRight && desktopIcons}
            <div className="col-span-7">
              {section.heading && (
                <h2 id={`${section.id}-lg`} className={H2_DESKTOP}>
                  {section.heading}
                </h2>
              )}
              {body("-lg")}
            </div>
            {!onRight && desktopIcons}
          </div>
        </div>
      </section>
    </>
  );
}
