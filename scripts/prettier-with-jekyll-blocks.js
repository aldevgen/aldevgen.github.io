const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const args = process.argv.slice(2);
const markdownFiles = args.filter((arg) => /\.(md|markdown)$/i.test(arg) && fs.existsSync(arg));
const blockAttribute = /^(?:>\s*)?(\{:\s*\.block-[^}\r\n]*\}\s*)$/;

for (const file of markdownFiles) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  const insertBefore = new Set();

  for (let attributeIndex = 0; attributeIndex < lines.length; attributeIndex++) {
    const attribute = lines[attributeIndex].match(blockAttribute);
    if (!attribute) {
      continue;
    }

    let start = attributeIndex - 1;
    let hasBlockquote = false;
    while (start >= 0 && (/^>/.test(lines[start]) || /^[ \t]{2,}\S/.test(lines[start]) || /^[ \t]{2,}$/.test(lines[start]))) {
      hasBlockquote ||= /^>/.test(lines[start]);
      start--;
    }

    const blockStart = start + 1;
    if (!hasBlockquote) {
      continue;
    }

    lines[attributeIndex] = attribute[1].trimEnd();
    if (lines[blockStart - 1]?.trim() === "<!-- prettier-ignore -->") {
      continue;
    }

    insertBefore.add(blockStart);
  }

  if (insertBefore.size > 0) {
    const protectedLines = [];
    lines.forEach((line, index) => {
      if (insertBefore.has(index)) {
        protectedLines.push("<!-- prettier-ignore -->");
      }
      protectedLines.push(line);
    });
    fs.writeFileSync(file, protectedLines.join("\n"));
  }
}

const prettier = path.resolve("node_modules/.bin/prettier");
const result = spawnSync(prettier, args, { stdio: "inherit" });

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
