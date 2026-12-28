#!/usr/bin/env node
// Stop: 커밋되지 않은 TypeScript 변경이 있으면 tsc --noEmit을 실행합니다. 실패하면 종료를 막습니다.
import { readFileSync } from "node:fs";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const input = JSON.parse(readFileSync(0, "utf8") || "{}");
// 이미 이 훅 때문에 이어서 실행 중이면 무한 반복을 막기 위해 통과시킵니다.
if (input.stop_hook_active) process.exit(0);

const status = spawnSync("git", ["status", "--porcelain", "--untracked-files=all"], {
  cwd: root,
  encoding: "utf8",
});
if (status.status !== 0) process.exit(0);

const changedTs = status.stdout
  .split("\n")
  .map((line) => line.slice(3).trim())
  .filter((p) => /\.(ts|tsx)$/.test(p));
if (changedTs.length === 0) process.exit(0);

const tsc = resolve(root, "node_modules/.bin/tsc");
if (!existsSync(tsc)) process.exit(0);

const res = spawnSync(tsc, ["--noEmit"], { cwd: root, encoding: "utf8", timeout: 120_000 });
if (res.status !== 0) {
  const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
  console.error(`타입 오류가 있어 종료할 수 없습니다. 아래 오류를 고치세요:\n${out.slice(-3000)}`);
  process.exit(2);
}
process.exit(0);
