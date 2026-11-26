// Core stays generic: no business word "social" (any case) in a tracked file's name or content.
// Allowed: the plugin-protocol names renamed in a later wave, and this gate.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const allowedTokens = [
  "FLARE_PLUGIN_RESOURCE_SOCIAL_GROUP_URL",
  "social_group_authority",
  "social.group.member.read",
  "SocialGroupMemberRead",
];
const allowedFiles = new Set(["scripts/check-business-vocabulary.mjs"]);

const violations = [];
const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 })
  .split("\0")
  .filter((file) => file && !allowedFiles.has(file));
for (const file of files) {
  if (/social/i.test(file)) violations.push(`${file}: file name`);
  let text;
  try {
    text = readFileSync(join(root, file), "utf8");
  } catch {
    continue; // deleted in the working tree, or a submodule
  }
  text.split("\n").forEach((line, index) => {
    const stripped = allowedTokens.reduce((rest, token) => rest.replaceAll(token, ""), line);
    if (/social/i.test(stripped)) violations.push(`${file}:${index + 1}: ${line.trim()}`);
  });
}
if (violations.length) {
  console.error("Core carries no business vocabulary (use IM Server, IM SDK or business layer):");
  for (const violation of violations) console.error(`  ${violation}`);
  process.exit(1);
}
console.log(`OK: ${files.length} tracked files carry no business vocabulary`);
