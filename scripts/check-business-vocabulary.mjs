// Core stays generic: no retired business word (any case) in a tracked file's name or content.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Split so this gate does not carry the word it forbids.
const word = new RegExp("soc" + "ial", "i");

const violations = [];
const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 })
  .split("\0")
  .filter(Boolean);
for (const file of files) {
  if (word.test(file)) violations.push(`${file}: file name`);
  let text;
  try {
    text = readFileSync(join(root, file), "utf8");
  } catch {
    continue; // deleted in the working tree, or a submodule
  }
  text.split("\n").forEach((line, index) => {
    if (word.test(line)) violations.push(`${file}:${index + 1}: ${line.trim()}`);
  });
}
if (violations.length) {
  console.error("Core carries no business vocabulary (use IM Server, IM SDK or business layer):");
  for (const violation of violations) console.error(`  ${violation}`);
  process.exit(1);
}
console.log(`OK: ${files.length} tracked files carry no business vocabulary`);
