import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createMatch, rosterForSetup } from "./match.ts";
import { modeName, roleName, STRINGS } from "./strings.ts";

const MODES = ["hidden-hasami", "luzhanqi-mini", "salpakan", "stratego-lite", "gunjin-shogi"];
const ROLES = [...new Set(MODES.flatMap((mode) => rosterForSetup(createMatch(mode), 0)))].sort();
const flat = (table, prefix = "") =>
  Object.entries(table).flatMap(([key, value]) =>
    typeof value === "string" ? [[prefix + key, value]] : flat(value, `${prefix}${key}.`),
  );

describe("the words, in English, Japanese, Simplified Chinese and French", () => {
  for (const [code, name] of [
    ["ja", "Japanese"],
    ["zh", "Simplified Chinese"],
    ["fr", "French"],
  ]) {
    it(`${name} has every English string, and none is empty`, () => {
      expect(flat(STRINGS[code]).map(([key]) => key)).toEqual(flat(STRINGS.en).map(([key]) => key));
      for (const [key, line] of flat(STRINGS[code])) expect(line.trim(), key).not.toBe("");
    });

    it(`${name} names every piece of every game`, () => {
      for (const role of ROLES) expect(roleName(code, role), role).not.toBe(role);
      for (const mode of MODES) expect(modeName(code, mode)).toBe(STRINGS[code].modeNames[mode]);
    });

    it(`docs/strings-${code}.md lists every string and piece beside its English`, () => {
      const rows = [
        ...flat(STRINGS.en).map(
          ([key, line]) => `| \`${key}\` | ${line} | ${flat(STRINGS[code]).find(([k]) => k === key)[1]} |`,
        ),
        ...ROLES.map((role) => `| \`role.${role}\` | ${roleName("en", role)} | ${roleName(code, role)} |`),
      ];
      const made = `# Gunjin's words, in English and ${name}

Made from \`src/strings.ts\` by \`UPDATE_DOCS=1 pnpm test\`; a test fails if the two differ, so this list is never out of date.

**The ${name} has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please open
an issue with the string's name.

| Name | English | ${name} |
| --- | --- | --- |
${rows.join("\n")}
`;
      if (process.env.UPDATE_DOCS === "1") writeFileSync(`docs/strings-${code}.md`, made);
      expect(readFileSync(`docs/strings-${code}.md`, "utf8")).toBe(made);
    });
  }

  it("French keeps its punctuation and leaves no English behind", () => {
    for (const [key, line] of flat(STRINGS.fr)) {
      expect(line, key).not.toMatch(/\S[:;?!]/u);
      expect(line, key).not.toMatch(/\s{2}/u);
    }
    expect(roleName("fr", "lieutenant-general")).toBe("Lieutenant-général");
    expect(roleName("fr", "no-such-piece")).toBe("no-such-piece");
  });
});
