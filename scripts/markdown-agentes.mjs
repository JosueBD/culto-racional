// Tras `next build`: crea index.md junto a cada index.html de out/ (texto limpio para agentes de IA)
// y añade <link rel="alternate" type="text/markdown"> en el HTML. Sin dependencias.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SITIO = "https://culto-racional.store-esbdgg.com";
const OUT = "out";
const EXCLUIR = new Set(["404", "_not-found", "actualizar-password"]);

const entidades = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " };
const desescapar = (t) =>
  t.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1));
    return entidades[e] ?? m;
  });

function aMarkdown(html) {
  let b = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
  b = b.replace(/<(script|style|svg|noscript|template|button)[\s\S]*?<\/\1>/gi, "");
  b = b.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, txt) => {
    const t = txt.replace(/<[^>]+>/g, "").trim();
    if (!t) return "";
    const url = href.startsWith("/") ? SITIO + href : href;
    return `[${t}](${url})`;
  });
  b = b.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (m, n, t) => `\n\n${"#".repeat(+n)} ${t.replace(/<[^>]+>/g, "").trim()}\n\n`);
  b = b.replace(/<li[^>]*>/gi, "\n- ");
  b = b.replace(/<(strong|b)>([\s\S]*?)<\/\1>/gi, "**$2**");
  b = b.replace(/<br\s*\/?>/gi, "\n");
  b = b.replace(/<\/(p|div|section|article|ul|ol|header|footer|main|nav)>/gi, "\n\n");
  b = b.replace(/<[^>]+>/g, "");
  b = desescapar(b);
  return b
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function recorrer(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) {
      if (!EXCLUIR.has(n)) recorrer(p);
    } else if (n === "index.html") {
      const ruta = relative(OUT, dir).split(sep).join("/");
      const url = `${SITIO}/${ruta ? ruta + "/" : ""}`;
      let html = readFileSync(p, "utf8");
      const titulo = desescapar((html.match(/<title>([\s\S]*?)<\/title>/i) || [, "Culto Racional"])[1]);
      const md = `# ${titulo}\n\nFuente: ${url}\n\n${aMarkdown(html)}\n`;
      writeFileSync(join(dir, "index.md"), md, "utf8");
      if (!html.includes('type="text/markdown"')) {
        html = html.replace("</head>", `<link rel="alternate" type="text/markdown" href="${url}index.md"/></head>`);
        writeFileSync(p, html, "utf8");
      }
      console.log("markdown:", url + "index.md");
    }
  }
}

recorrer(OUT);
