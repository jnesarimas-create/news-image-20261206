// main.ts — entrypoint for news-image-20261206.
//
// The entry is a single pre-rendered broadsheet image summing up the world
// news of Sunday 6 December 2026. This program checks that image against
// the gate — a whole PNG, 1024x1024, at most 1 MiB — and copies it to the
// output directory. No network, no timestamps, no randomness: two runs
// write identical bytes. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUT = join(OUT_DIR, "entry.png");

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

function u32be(bytes: Uint8Array, at: number): number {
  return (
    ((bytes[at]! << 24) |
      (bytes[at + 1]! << 16) |
      (bytes[at + 2]! << 8) |
      bytes[at + 3]!) >>>
    0
  );
}

function checkPNG(
  bytes: Uint8Array,
): { problems: string[]; width: number; height: number } {
  const problems: string[] = [];
  let width = 0;
  let height = 0;

  if (bytes.length < 24) {
    problems.push(`file too short to be a PNG (${bytes.length} bytes)`);
    return { problems, width, height };
  }
  if (!PNG_MAGIC.every((value, i) => bytes[i] === value)) {
    problems.push("bad PNG magic bytes");
  }
  if (String.fromCharCode(...bytes.subarray(12, 16)) !== "IHDR") {
    problems.push("first chunk is not IHDR");
    return { problems, width, height };
  }
  width = u32be(bytes, 16);
  height = u32be(bytes, 20);
  if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
    problems.push(
      `dimensions ${width}x${height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`,
    );
  }
  return { problems, width, height };
}

async function main(): Promise<void> {
  const problems: string[] = [];

  let info;
  try {
    info = await stat(SRC);
  } catch {
    console.error(`entry.png not found next to main.ts (${SRC})`);
    process.exit(1);
  }
  if (info.size > MAX_BYTES) {
    problems.push(
      `entry.png is ${info.size} bytes, over the ${MAX_BYTES} byte limit`,
    );
  }

  const bytes = await readFile(SRC);
  const { problems: pngProblems, width, height } = checkPNG(bytes);
  problems.push(...pngProblems);

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`entry.png rejected: ${problem}`);
    }
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });
  await copyFile(SRC, OUT);
  console.log(
    `entry.png OK (${width}x${height}, ${bytes.length} bytes) -> ${OUT}`,
  );
}

main();
