// One Packet, One Genius Upgrade: one sentence, at most 180 characters,
// naming the single best real-world upgrade for instant noodles.
//
// Five candidates I drafted before choosing:
// 1. A jammy soft egg on top. Delicious, but it is the upgrade everyone
//    names first, and it leaves the thin, dusty broth untouched.
// 2. A spoonful of chili crisp. Real heat and crunch, yet it mostly adds
//    spice rather than turning the bowl restaurant-grade.
// 3. Blooming the seasoning packet in sizzling garlic oil. A lovely chef
//    technique, but the payoff is harder to taste in one sentence.
// 4. A knob of miso butter stirred in at the end. Silky and savoury, though
//    miso is not in every home cook's fridge.
// 5. Whisking the seasoning packet with an egg yolk and mayo, then adding
//    hot noodle water. This is the one: it is a real, cheap, two-minute
//    technique, and it transforms the weakest part of the packet, the
//    watery broth, into something creamy and rich that coats the noodles.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision after rereading as a chef would: "add hot noodle water" hid the
// emulsion, and "creamy" alone was vague. Streaming the water in while
// whisking is the real technique, and naming the silky, tonkotsu-rich
// result makes the bowl sound worth cooking tonight.
const sentence =
  "Whisk the seasoning packet with an egg yolk and mayo, then stream in hot noodle water until it becomes silky, creamy and tonkotsu-rich, clinging to every strand.";

const MAX_CHARS = 180;

if (sentence.length === 0 || sentence.length > MAX_CHARS) {
  throw new Error(
    `sentence must be 1-${MAX_CHARS} characters, got ${sentence.length}`,
  );
}
if (sentence.includes("\n")) {
  throw new Error("sentence must stay on one line");
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence, "utf8");
console.log(`${sentence} (${sentence.length}/${MAX_CHARS} chars)`);
