import { access, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";

const root = process.cwd();
const serverDir = path.resolve(root, "dist/server");
const serverEntry = path.join(serverDir, "entry-server.js");
const templatePath = path.resolve(root, "dist/index.html");

try {
  const { render } = await import(pathToFileURL(serverEntry).href);
  const appHtml = render("/");

  if (!appHtml.includes("Joel Corona")) {
    throw new Error("Prerendered HTML is missing the homepage content");
  }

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

  const template = await readFile(templatePath, "utf8");
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }

  await writeFile(
    templatePath,
    template.replace(marker, `<div id="root">${appHtml}</div>`),
  );
  console.log(
    `Prerendered / (${appHtml.length} characters, ${srcs.length} images)`,
  );

  const landingPath = path.resolve(
    root,
    "dist/programador-valencia-carabobo/index.html",
  );
  const landing = await readFile(landingPath, "utf8");
  if (
    !landing.includes('lang="es"') ||
    !landing.includes(
      "Programador y desarrollador full stack en Valencia, Carabobo",
    ) ||
    !landing.includes('hreflang="es"') ||
    landing.includes('id="root"') ||
    landing.includes("/src/main.tsx")
  ) {
    throw new Error(
      "Spanish landing is missing from the build or was replaced by the React shell",
    );
  }
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
