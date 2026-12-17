import files from "virtual:assets";

const present = new Set<string>(files);
/** True if an optional file (resume, case-study image) exists in public/. Checked at build time. */
export const hasAsset = (src: string) => present.has(src);
