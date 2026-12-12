// Writes public/version.json: the version from package.json, the commit and the build time.
// Netlify runs this on every deploy (npm run build). The page footer reads the version from it.
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) { console.error(`package.json "version" must look like 1.2.3, got: ${version}`); process.exit(1); }

// Netlify sets COMMIT_REF; on your own machine, ask git.
let commit = process.env.COMMIT_REF;
if (!commit) { try { commit = execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { commit = "unknown"; } }

writeFileSync(new URL("../public/version.json", import.meta.url),
  JSON.stringify({ version, commit, buildTime: new Date().toISOString() }, null, 2) + "\n");
console.log(`Version ${version} (${commit.slice(0, 7)}).`);
