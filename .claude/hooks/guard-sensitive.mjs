#!/usr/bin/env node
// PreToolUse (Edit|Write|NotebookEdit|Bash): 보안상 중요한 경로의 변경을 차단합니다.
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, relative, resolve, sep } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const home = homedir();

// 프로젝트 안에서 보호할 경로 (루트 기준 상대 경로, 접두사 일치)
const protectedInProject = [
  ".git",
  ".claude/hooks",
  ".claude/settings.json",
  ".claude/settings.local.json",
];
// 홈 디렉토리에서 보호할 경로
const protectedInHome = [
  ".ssh",
  ".aws",
  ".gnupg",
  ".claude/settings.json",
  ".claude/settings.local.json",
  ".zshrc",
  ".zprofile",
];
// 파일 이름 패턴 (.env*, *.pem)
const protectedNames = [/^\.env/, /\.pem$/];

const lower = (s) => s.toLowerCase(); // macOS 기본 파일 시스템은 대소문자를 구분하지 않습니다.

function isProtectedPath(absPath) {
  const target = lower(absPath);
  const underRoot = lower(root);
  const underHome = lower(home);
  if (protectedNames.some((re) => re.test(basename(target)))) return true;
  if (target.startsWith(underRoot + sep) || target === underRoot) {
    const rel = lower(relative(root, absPath)).split(sep).join("/");
    if (protectedInProject.some((p) => rel === p || rel.startsWith(p + "/"))) return true;
  }
  if (target.startsWith(underHome + sep)) {
    const rel = lower(relative(home, absPath)).split(sep).join("/");
    if (protectedInHome.some((p) => rel === p || rel.startsWith(p + "/"))) return true;
  }
  return false;
}

function block(message) {
  console.error(`차단(보안): ${message}`);
  process.exit(2);
}

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const tool = input.tool_name;
const ti = input.tool_input ?? {};

if (tool === "Bash") {
  const cmd = String(ti.command ?? "");
  // 표준 오류·출력 리다이렉션(2>/dev/null, 2>&1 등)은 쓰기로 보지 않습니다.
  const writeCheck = cmd.replace(/\d*>&\d+/g, "").replace(/\d*>>?\s*\/dev\/null/g, "");
  const writeOp =
    /(^|[\s;&|(])(rm|mv|cp|tee|chmod|chown|truncate|dd|ln)\b|\bsed\s+-i|>>?|\bgit\s+(reset|checkout|clean|rebase|commit|push)\b/.test(
      writeCheck,
    );
  if (!writeOp) process.exit(0);

  const refersToProtected =
    /(^|[\s'"=:])\.git(\/|[\s'"]|$)|\.claude\/(hooks|settings)|(^|[\s'"/])\.env|\.pem\b|~\/\.(ssh|aws|gnupg|zshrc|zprofile)|\$HOME\/\.(ssh|aws|gnupg|zshrc|zprofile)/.test(
      cmd,
    );
  if (refersToProtected) {
    block("보호 경로를 바꾸는 쉘 명령은 허용되지 않습니다. 필요하면 사용자가 직접 실행하세요.");
  }
  process.exit(0);
}

const file = ti.file_path ?? ti.notebook_path;
if (file) {
  const abs = resolve(root, file);
  if (isProtectedPath(abs)) {
    block(`\`${file}\`은 보호된 경로입니다. 이 파일은 Claude가 수정하지 않습니다.`);
  }
}
process.exit(0);
