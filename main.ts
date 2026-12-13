// Boost-X entry program: validate POSTS.json and copy it to the output dir.
// The house reads the posts themselves from X; this program only has to
// hand the list over unchanged, byte for byte, on every run.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, "POSTS.json");
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}
const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must carry a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must name 1 to 4 posts, got ${posts.length}`);
}

// Capture handle and id so duplicates are caught even when the same post
// is written in a different address form (x.com vs twitter.com, a query
// string, a www. prefix), and so a list mixing two accounts is refused
// here rather than by the house: every post must come from one account.
const postUrl =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)(?:[/?#].*)?$/;
const seenIds = new Set<string>();
let account: string | null = null;
for (const entry of posts) {
  const match = typeof entry === "string" ? postUrl.exec(entry) : null;
  if (match === null) {
    fail(`not an X post address: ${JSON.stringify(entry)}`);
  }
  const handle = match[1].toLowerCase();
  const id = match[2];
  // A placeholder id (all zeroes, or far shorter than any real X id)
  // means the real posts were never filled in; refuse it here instead
  // of handing the house a list that names no post at all. The posts
  // also may not come from make.fun's own account.
  if (/^0+$/.test(id) || id.length < 15) {
    fail(`not a real X post id: ${id}`);
  }
  if (handle === "makefunai") {
    fail("posts must not come from @makefunai itself");
  }
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    fail(`posts must all come from one account, saw @${account} and @${handle}`);
  }
  if (seenIds.has(id)) {
    fail(`post ${id} is named more than once`);
  }
  seenIds.add(id);
}

mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, "POSTS.json");
writeFileSync(destinationPath, raw);

// Read the copy back and compare bytes: the two graded runs must hand
// over exactly what the repository holds, so a short or altered write
// fails loudly here instead of passing silently.
const copied = readFileSync(destinationPath);
if (!copied.equals(raw)) {
  fail("copied POSTS.json does not match the source bytes");
}
