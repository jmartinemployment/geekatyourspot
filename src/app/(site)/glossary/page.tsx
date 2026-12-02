import type { Metadata } from "next";
import { DEFAULT_LETTER } from "@/lib/glossary-letters";
import { GlossaryIndex, glossaryIndexMetadata } from "./glossary-index";

/** The glossary's first page: the terms under A, and every term by name. */
export const metadata: Metadata = glossaryIndexMetadata(DEFAULT_LETTER);

export default function GlossaryPage() {
  return <GlossaryIndex active={DEFAULT_LETTER} />;
}
