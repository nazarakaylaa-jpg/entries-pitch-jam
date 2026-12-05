import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// PASS 2 — real revision of PASS 1 (sha e27c975c...): hook sharpened (lamp is dying,
// beam is a finite choice, not just light); core loop tightened (lamp heats toward
// blackout, a visible cost); replay strengthened (abandoned ships return as ghosts
// sailing their lost route BACKWARDS, and each rescued sailor adds a log page —
// a concrete collection goal on top of the 27-sailor rescue).
// Ideas considered (8): Wrecklight (lighthouse triage); Ink Tide (living map eats ink);
// Mothlight Market (trade moths for memories); Salt Choir (conduct a storm with bells);
// Paper Storm (fold planes that become weather); Dream Sorter (file strangers' dreams);
// Lantern Census (count ghosts before dawn); Rust Choir (repair a singing robot town).
// Chosen: Wrecklight — most concrete twist (light saves one ship, dooms another)
// + most specific replay (9 new ships/night, abandoned ships return as ghosts, 27 named sailors).
// Drafts screened: (a) Wrecklight v1 (this file); (b) Ink Tide — vivid but replay was
// generic map redraw; (c) Mothlight Market — original but 30s loop muddy. Wrecklight won.
const ENTRY = [
  "Name: Wrecklight",
  "Hook: You are the last lighthouse keeper with one dying lamp, and every beam you shine saves a ship — or dooms the one you leave in the dark.",
  "Core loop: In the first 30 seconds you sweep your beam across a storm-black sea, spot three sinking ships, and steer one home while your lamp heats toward blackout.",
  "Why replay: Each night brings nine new ships with different crews, cargo and curses, and every ship you abandon returns as a ghost ship sailing its lost route backwards — rescue all 27 named sailors, each adding a page to your log, to light the final dawn.",
].join("\n");

const lines = ENTRY.split("\n");
if (lines.length !== 4) throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (words > 120) throw new Error(`entry must be at most 120 words, got ${words}`);
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800) throw new Error(`entry must be 1-800 characters, got ${chars}`);
if (!ENTRY.trim()) throw new Error("entry must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${lines.length} lines, ${words} words, ${chars} characters`);
