import { copyFile, readFile, writeFile } from "node:fs/promises";
const url =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);
let robots = "User-agent: *\nAllow: /\n";
if (url) {
  const origin = new URL(url).origin;
  if (!/^https?:\/\//.test(origin))
    throw Error("SITE_URL must be an HTTP(S) origin");
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      origin +
      "/</loc></url><url><loc>" + origin + "/privacy/</loc></url><url><loc>" + origin + "/terms/</loc></url></urlset>",
  );
  const html = (await readFile("dist/index.html", "utf8"))
    .replace('content="/social.webp"', 'content="' + origin + '/social.webp"')
    .replace(
      "</head>",
      '<link rel="canonical" href="' + origin + '/"/></head>',
    );
  await writeFile("dist/index.html", html);
  robots += "Sitemap: " + origin + "/sitemap.xml\n";
}
await writeFile("dist/robots.txt", robots);
await copyFile("dist/index.html", "dist/404.html");
