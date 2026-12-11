import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

it("keeps TypeScript checking on and explains intentional expected errors", () => {
  const problems = [];
  const files = readdirSync("src", { recursive: true, withFileTypes: true });
  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith(".ts")) continue;
    const path = join(file.parentPath, file.name);
    const lines = readFileSync(path, "utf8").split(/\r?\n/);
    for (const [index, line] of lines.entries()) {
      const directive = /^\s*(?:\/\/\/?|\/\*+|\*)\s*@ts-(nocheck|expect-error)\b(.*)/.exec(line);
      if (!directive) continue;
      const [, kind, description] = directive;
      if (kind === "nocheck" || description.replace(/\*\/$/, "").trim().length < 3)
        problems.push(`${path}:${index + 1}: ${line.trim()}`);
    }
  }
  expect(problems).toEqual([]);
});
