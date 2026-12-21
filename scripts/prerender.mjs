import { access, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";

const root = process.cwd();
const serverDir = path.resolve(root, "dist/server");
const serverEntry = path.join(serverDir, "entry-server.js");

async function assertPrerenderedImages(appHtml) {
  const srcs = [...appHtml.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map(
    (match) => match[1],
  );
  if (srcs.length === 0) {
    throw new Error("Prerendered HTML has no images");
  }

  for (const src of srcs) {
    if (
      src.startsWith("data:") ||
      src.startsWith("https://") ||
      src.startsWith("http://")
    ) {
      continue;
    }
    if (!src.startsWith("/assets/")) {
      throw new Error(`Unexpected prerendered image URL: ${src}`);
    }
    await access(path.resolve(root, "dist", src.slice(1)));
  }

  return srcs.length;
}

async function injectAppHtml(templatePath, appHtml) {
  const template = await readFile(templatePath, "utf8");
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error(`Could not find <div id="root"></div> in ${templatePath}`);
  }

  await writeFile(
    templatePath,
    template.replace(marker, `<div id="root">${appHtml}</div>`),
  );
}

try {
  const { render } = await import(pathToFileURL(serverEntry).href);

  const englishHtml = render("/");
  if (
    !englishHtml.includes("Joel Corona") ||
    !englishHtml.includes("Full-Stack Software Developer")
  ) {
    throw new Error("Prerendered English HTML is missing the homepage content");
  }
  const englishImages = await assertPrerenderedImages(englishHtml);
  const englishPath = path.resolve(root, "dist/index.html");
  await injectAppHtml(englishPath, englishHtml);
  console.log(
    `Prerendered / (${englishHtml.length} characters, ${englishImages} images)`,
  );

  const spanishHtml = render("/programador-valencia-carabobo/");
  if (
    !spanishHtml.includes("Joel Corona") ||
    !spanishHtml.includes("Hola, soy") ||
    !spanishHtml.includes("Desarrollador de software full stack")
  ) {
    throw new Error("Prerendered Spanish HTML is missing the homepage content");
  }
  const spanishImages = await assertPrerenderedImages(spanishHtml);
  const spanishPath = path.resolve(
    root,
    "dist/programador-valencia-carabobo/index.html",
  );
  await injectAppHtml(spanishPath, spanishHtml);

  const spanishDocument = await readFile(spanishPath, "utf8");
  if (
    !spanishDocument.includes('lang="es"') ||
    !spanishDocument.includes(
      "Joel Corona | Desarrollador full stack en Valencia, Carabobo",
    ) ||
    !spanishDocument.includes('hreflang="es"') ||
    !spanishDocument.includes('hreflang="en"') ||
    !spanishDocument.includes('hreflang="x-default"') ||
    !spanishDocument.includes(
      "https://joelcoronah.com/programador-valencia-carabobo/",
    ) ||
    !spanishDocument.includes('rel="canonical"') ||
    !spanishDocument.includes('id="root"') ||
    spanishDocument.includes("/src/main.tsx")
  ) {
    throw new Error(
      "Spanish homepage is missing from the build or lost its SEO tags",
    );
  }

  console.log(
    `Prerendered /programador-valencia-carabobo/ (${spanishHtml.length} characters, ${spanishImages} images)`,
  );
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
