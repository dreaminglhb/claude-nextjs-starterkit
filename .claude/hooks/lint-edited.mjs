#!/usr/bin/env node
// PostToolUse (Edit|Write): 수정된 파일 하나만 ESLint로 검사합니다. 자동 수정은 하지 않습니다.
import { existsSync, readFileSync } from "node:fs";
import { extname, relative, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const file = input.tool_input?.file_path;
if (!file) process.exit(0);

const abs = resolve(root, file);
const rel = relative(root, abs).split(sep).join("/");
const lintable = [".ts", ".tsx", ".mjs", ".js"];
if (rel.startsWith("..") || !lintable.includes(extname(abs))) process.exit(0);
if (/^(node_modules|\.next)(\/|$)/.test(rel) || !existsSync(abs)) process.exit(0);

const eslint = resolve(root, "node_modules/.bin/eslint");
if (!existsSync(eslint)) process.exit(0);

const res = spawnSync(eslint, [abs], { cwd: root, encoding: "utf8", timeout: 25_000 });
if (res.status !== 0) {
  const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim().slice(0, 3000);
  console.error(`ESLint 오류 (\`${rel}\`). 수정한 뒤 다시 확인하세요:\n${out}`);
  process.exit(2);
}
process.exit(0);
