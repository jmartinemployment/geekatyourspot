import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllGlossaryTerms } from "@/lib/glossary";
import {
  DEFAULT_LETTER,
  groupByLetter,
  letterFromSegment,
  letterSegment,
} from "@/lib/glossary-letters";
import { GlossaryIndex, glossaryIndexMetadata } from "../../glossary-index";

/**
 * Every letter past A, each built once with the site. A is /glossary itself. A letter with no terms
 * has no page, and any other address here answers 404 without running anything.
 */
export const dynamicParams = false;

type LetterPageProps = Readonly<{ params: Promise<{ letter: string }> }>;

export async function generateStaticParams(): Promise<Array<{ letter: string }>> {
  const groups = groupByLetter(await getAllGlossaryTerms());
  return [...groups.keys()]
    .filter((letter) => letter !== DEFAULT_LETTER)
    .map((letter) => ({ letter: letterSegment(letter) }));
}

async function activeLetter(params: LetterPageProps["params"]): Promise<string> {
  const { letter: segment } = await params;
  const letter = letterFromSegment(segment);
  const groups = groupByLetter(await getAllGlossaryTerms());
  if (letter === null || letter === DEFAULT_LETTER || !groups.has(letter)) notFound();
  return letter;
}

export async function generateMetadata({ params }: LetterPageProps): Promise<Metadata> {
  return glossaryIndexMetadata(await activeLetter(params));
}

export default async function GlossaryLetterPage({ params }: LetterPageProps) {
  return <GlossaryIndex active={await activeLetter(params)} />;
}
