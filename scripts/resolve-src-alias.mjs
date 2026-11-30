/**
 * Lets the scripts in this folder load the site's own modules. The app imports with the `@/` alias
 * and without file extensions, which Next.js resolves and Node does not, so without this a script
 * stops loading as soon as a module it reads gains such an import.
 *
 * Every script that imports from src runs with: node --import ./scripts/resolve-src-alias.mjs
 */
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC = new URL("../src/", import.meta.url);
const SUFFIXES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

registerHooks({
  resolve(specifier, context, nextResolve) {
    const fromSrc = context.parentURL?.startsWith(SRC.href) ?? false;
    const base = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), SRC)
      : fromSrc && specifier.startsWith(".")
        ? new URL(specifier, context.parentURL)
        : null;
    if (base === null) return nextResolve(specifier, context);

    const path = fileURLToPath(base);
    const found = SUFFIXES.map((suffix) => path + suffix).find((file) => /\.[a-z]+$/.test(file) && existsSync(file));
    return nextResolve(found ? pathToFileURL(found).href : specifier, context);
  },
});
