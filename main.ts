// A checkable call, not a vibe: one exact number, one reason.
// The number sits just above spot so the squeeze story has to earn it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "$48,215 by next Friday: ETF desks are net buyers again while perp shorts stay crowded, so one thin-liquidity squeeze clears the ask stack above $48k.";

function fail(message: string): never {
  throw new Error(message);
}

function checkLength(text: string): void {
  if (text.length < 60) fail("line is too thin to carry a reason");
  if (text.length > 199) fail(`line is ${text.length} chars, over the 199 cap`);
}

function checkShape(text: string): void {
  if (text.includes("\n") || text.includes("\r")) fail("must be one line");
  if (text !== text.trim()) fail("no leading or trailing spaces");
  if (text.includes("  ")) fail("no double spaces");
  if (!text.endsWith(".")) fail("must end with a period");
}

function checkAscii(text: string): void {
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 32 || code > 126) fail(`non-ASCII character: ${ch}`);
  }
}

function checkCall(text: string): void {
  // One exact dollar figure, comma-grouped, not a round thousand.
  const amounts = text.match(/\$[0-9]{2},[0-9]{3}\b/g) ?? [];
  if (amounts.length !== 1) fail("need exactly one exact price call");
  if (amounts[0].endsWith(",000")) fail("round thousands are a cop-out");
  if (!text.includes("next Friday")) fail("the call needs its deadline");
}

function checkReason(text: string): void {
  // The single reason: flows plus crowded positioning, named plainly.
  const anchors = ["ETF", "net buyers", "shorts", "squeeze"];
  for (const word of anchors) {
    if (!text.includes(word)) fail(`reason is missing: ${word}`);
  }
}

function checkNoRange(text: string): void {
  // A range or a hedge would dodge the call; the line must commit.
  if (/\b(between|around|roughly|maybe|probably)\b/i.test(text)) {
    fail("no ranges or hedges: one number, stated plainly");
  }
  if (text.includes("-$") || text.includes(" to $")) {
    fail("a price band is not a price call");
  }
}

checkLength(line);
checkNoRange(line);
checkShape(line);
checkAscii(line);
checkCall(line);
checkReason(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") fail("entry.txt does not match the line");

process.stdout.write(line + "\n");
