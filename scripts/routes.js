// GitHub Pages serves files, so give each React route an entry for direct visits.
const fs = require("node:fs");
const path = require("node:path");
const pages = require("../src/pages.json");
const build = path.resolve(process.env.BUILD_PATH || "build");
const index = fs.readFileSync(path.join(build, "index.html"), "utf8");
for (const [route, label] of Object.entries(pages)) {
  if (route === "/") continue;
  const dir = path.join(build, route);
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, "index.html"), index.replace("<title>", "<title>" + label + " | "));
}
