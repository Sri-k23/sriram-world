import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

/** Lists which optional files exist in public/ (resume, case-study images, art from ASSETS.md) so missing ones never 404. */
function assetManifest(): Plugin {
  const ID = "virtual:assets";
  const list = () => {
    const pub = join(process.cwd(), "public");
    const out: string[] = [];
    const walk = (dir: string) => {
      if (!existsSync(dir)) return;
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        if (statSync(p).isDirectory()) walk(p);
        else out.push("/" + relative(pub, p).split("\\").join("/"));
      }
    };
    walk(join(pub, "projects"));
    walk(join(pub, "art"));
    if (existsSync(join(pub, "og.png"))) out.push("/og.png");
    if (existsSync(join(pub, "resume.pdf"))) out.push("/resume.pdf");
    return out;
  };
  return {
    name: "asset-manifest",
    resolveId: (id) => (id === ID ? "\0" + ID : null),
    load: (id) => (id === "\0" + ID ? `export default ${JSON.stringify(list())};` : null),
  };
}

export default defineConfig({ plugins: [react(), assetManifest()] });
