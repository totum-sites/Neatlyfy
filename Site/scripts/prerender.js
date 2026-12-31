// Third step of `npm run build`: writes one HTML file per public route into dist/.
import { access, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const serverDir = new URL("../node_modules/.prerender/", import.meta.url);

// React 19 puts title, meta and link tags at the start of the string.
const HEAD_TAG = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)/;

function splitHead(html) {
  const tags = [];
  let body = html;
  for (let match; (match = body.match(HEAD_TAG)); ) {
    // The mark lets src/main.jsx remove these tags when it cannot hydrate.
    tags.push(match[0].replace(/^<\w+/, '$& data-prerender=""'));
    body = body.slice(match[0].length);
  }
  return { tags, body };
}

function fill(template, pattern, value) {
  if (!pattern.test(template)) throw new Error(`index.html has no ${pattern}`);
  return template.replace(pattern, () => value);
}

function page(template, tags, root) {
  const withHead = fill(template, /<title>[^<]*<\/title>/, tags.join("\n    "));
  return fill(withHead, /<div id="root"><\/div>/, root);
}

async function save(file, html) {
  const url = new URL(file, dist);
  await mkdir(new URL(".", url), { recursive: true });
  await writeFile(url, html);
}

async function check(path, tags, body) {
  const head = tags.join("");
  const missing = [
    [/<h1[\s>]/, body, "h1"],
    [/<title[^>]*>[^<]+</, head, "title"],
    [/name="description" content="[^"]+"/, head, "description"],
    [/property="og:image" content="[^"]+"/, head, "og:image"],
  ].filter(([pattern, text]) => !pattern.test(text));
  if (missing.length) throw new Error(`no ${missing.map((m) => m[2]).join(", ")}`);
  if (body.includes("<!--$!-->")) throw new Error("a Suspense boundary did not render");
  // Both builds must agree on the hashed file names.
  for (const [asset] of (head + body).matchAll(/(?<=["\s,])\/assets\/[^"\s,]+/g)) {
    await access(new URL(`.${asset}`, dist));
  }
}

try {
  const server = await import(new URL("entry-server.js", serverDir).href);
  const template = await readFile(new URL("index.html", dist), "utf8");

  const shell = splitHead(await server.renderShellHead());
  await save("app.html", page(template, shell.tags, '<div id="root"></div>'));

  const pages = server.PUBLIC_ROUTES.map((path) => ({
    path,
    madeFor: path,
    file: path === "/" ? "index.html" : `${path.slice(1)}/index.html`,
  }));
  // Any path without a route renders the NotFound page.
  pages.push({ path: "/404", madeFor: "404", file: "404.html" });

  for (const { path, madeFor, file } of pages) {
    try {
      const { tags, body } = splitHead(await server.renderPage(path));
      await check(path, tags, body);
      await save(file, page(template, tags, `<div id="root" data-path="${madeFor}">${body}</div>`));
    } catch (error) {
      throw new Error(`Prerender of ${path} failed: ${error.message}`, { cause: error });
    }
  }
  console.log(`Prerendered ${pages.length} pages and app.html`);
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
