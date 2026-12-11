import { test } from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { person, projects } from "../src/data/portfolio.ts";
import { answer, command, mailto } from "../src/utils/answers.ts";
test("terminal normalizes input and rejects inherited and arbitrary commands", () => {
  assert.match(command(" HELP "), /projects/);
  for (const x of ["constructor", "ls -la", "__proto__"])
    assert.match(command(x), /Unknown/);
  assert.equal(command("clear"), "");
});
test("assistant provides known facts and handles unmatched questions", () => {
  assert.equal(answer("How can I contact him?"), person.email);
  assert.match(answer("Is he available for internships?"), /Yes/);
  assert.match(answer("unknown"), /Try/);
  for (const p of projects) assert.ok(answer(p.title).includes(p.description));
});
test("email draft preserves punctuation and multiline messages", () => {
  const u = new URL(mailto("Yash", "x@example.org", "A & B", "Hello\n+1"));
  assert.equal(u.searchParams.get("subject"), "A & B");
  assert.equal(u.searchParams.get("body"), "Hello\n+1\n\nYash\nx@example.org");
});
test("every configured cover, screenshot and resume exists", async () => {
  for (const path of [
    person.resume,
    "/art/hero.webp",
    ...projects.flatMap((p) => [
      p.cover || "/art/" + p.art + ".webp",
      ...(p.gallery || []).map((image) => image.src),
    ]),
  ])
    await access("public" + path);
});
