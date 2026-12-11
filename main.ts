// Your Dog's One-Line Yelp Review of Living With You
//
// Writes one Yelp-style review, from the dog's point of view, to
// /output/entry.txt (UTF-8, 1-199 characters, no trailing newline).
// No dependencies; runs on Node 22+ with native type stripping.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "★★☆☆☆ She bought me a $90 orthopedic bed, then sleeps diagonally so I get the cold tile — would still rebook; she apologizes to my paws at 3 a.m.";

// Primary target required by the competition harness. The output
// directory is created if missing, but never removed or emptied.
try {
  mkdirSync("/output", { recursive: true });
} catch {
  // Directory may already exist or be provided by the harness.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Fall through to the relative fallback below.
}

// Relative fallback for local runs where /output is not writable.
// Kept in its own try/catch so a read-only working directory can
// never fail the program.
try {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
} catch {
  // Nothing more to do; the primary write is what counts.
}

process.exit(0);
