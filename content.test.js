import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { split } from "./content.js";
const profile = JSON.parse(readFileSync("portfolio.json", "utf8")).profile;
const project = {
  title: "Test",
  description: "Texte",
  tags: "Web",
  image: "cube.webp",
  url: "",
  draft: false,
};
test("Les brouillons sont séparés", () => {
  const draft = { ...project, draft: true };
  const [published, privateProjects] = split({
    profile,
    projects: [project, draft],
  });
  assert.deepEqual(published.projects, [project]);
  assert.deepEqual(privateProjects, [draft]);
});
test("Les liens des projets doivent utiliser HTTP ou HTTPS", () => {
  assert.throws(() =>
    split({ profile, projects: [{ ...project, url: "javascript:void(0)" }] }),
  );
});
test("Un portfolio peut démarrer sans projet", () => {
  assert.equal(split({ profile, projects: [] })[0].projects.length, 0);
});
