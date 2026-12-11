// Tests for .github/workflows/codeql.yml, the CodeQL code scanning workflow
// from issue #73. It is a workflow file (the advanced setup), because the
// default setup is a repository setting, and agents don't change those.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const FILE = new URL("../.github/workflows/codeql.yml", import.meta.url);
const yml = () => readFileSync(FILE, "utf8");

test("the CodeQL workflow scans the JavaScript on pull requests, on main, and once a week", () => {
  assert.ok(existsSync(FILE), "the workflow file exists");
  const text = yml();
  assert.match(text, /^ {2}pull_request:\n {4}branches: \[main\]$/m);
  assert.match(text, /^ {2}push:\n {4}branches: \[main\]$/m);
  assert.equal([...text.matchAll(/^ {4}- cron: '[\d*]+ [\d*]+ \* \* [0-6]'$/gm)].length, 1, "one weekly run");
  assert.match(text, /uses: github\/codeql-action\/init@v4/);
  assert.match(text, /uses: github\/codeql-action\/analyze@v4/);
  assert.match(text, /languages: javascript-typescript/);
  assert.match(text, /build-mode: none/, "the app has no build step");
});

test("the CodeQL workflow asks only for the permissions that it needs", () => {
  const text = yml();
  assert.match(text, /^permissions:\n {2}contents: read$/m, "read-only by default");
  assert.match(text, /^ {6}security-events: write$/m, "the scan job uploads its results");
  assert.doesNotMatch(text, /write-all/);
  const writes = text.split("\n").filter((l) => /:\s*write\s*$/.test(l)).map((l) => l.trim());
  assert.deepEqual(writes, ["security-events: write"], "no other write permission");
});

test("the CodeQL workflow installs nothing and keeps event data out of commands", () => {
  const text = yml();
  assert.doesNotMatch(text, /npm (?:install|ci)|setup-node/, "the scan needs no packages");
  const exprLines = text.split("\n").filter((l) => l.includes("${{"));
  assert.deepEqual(exprLines.filter((l) => !/^\s+(?:group: [-\w${}.|| ]+|cancel-in-progress: \$\{\{ github\.event_name == 'pull_request' \}\})$/.test(l)), []);
});

test("only a new push to a pull request cancels a running scan", () => {
  // On main, a merge or the weekly run would cancel a scan and leave a failed mark.
  assert.match(yml(), /^ {2}cancel-in-progress: \$\{\{ github\.event_name == 'pull_request' \}\}$/m);
});

test("the CodeQL workflow is separate from the three required checks", () => {
  const check = readFileSync(new URL("../.github/workflows/check.yml", import.meta.url), "utf8");
  assert.doesNotMatch(check, /codeql/i);
  assert.match(yml(), /^name: CodeQL$/m);
});
