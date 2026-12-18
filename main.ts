// thinking: The prompt is a text from a houseplant to its owner after a
// week without water, judged pairwise on subject fit, biggest laugh,
// plant voice (guilt / sarcasm / wounded dignity / menace), the felt
// sense of a week of neglect, and tight phrasing within 160 characters.
// A plain plea ("please water me, I'm thirsty") explains instead of
// surprising, so I escalate: the plant has stopped begging and started
// settling its estate. "Day seven" pins the neglect to a specific,
// counted duration — the plant has been keeping score. The will is the
// surprise turn: a houseplant with legal arrangements implies it has
// given up on rescue and is planning around its own death. Splitting
// the inheritance does the character work in one breath — the cactus
// (the one plant that survives neglect, and the obvious rival) gets
// the good light, while the owner is demoted from caregiver to the
// person who inherits the corpse. "Custody" is the loaded word: it
// frames the dead plant as a dependent the owner failed, so the guilt
// lands as a legal obligation rather than a complaint. The tone stays
// dry and administrative, which reads funnier than melodrama — wounded
// dignity delivered as paperwork. No exclamation, no "please": the
// plant is past asking. Every word either sets the week, turns the
// joke, or assigns blame, so nothing can be cut without losing a beat.
// thinking_revised: Re-reading against the rubric, the weakest risk is
// that "updated my will" could read as a generic death joke, so the
// specifics have to carry the plant voice — and they do: only a plant
// bequeaths "the good light", and only a neglected one gives it to the
// cactus, the housemate famous for needing nothing. I considered
// adding a soil-crack image for extra neglect texture, but it would
// compete with the will turn and blunt the punchline; "day seven"
// already makes the week felt, and the corpse-as-inheritance ending
// is the laugh. I also checked the register: a lowercase texting
// voice was tempting, but the formal, lawyerly calm against the petty
// contents is the funnier contrast, and it keeps the menace polite.
// At 108 characters the line sits well under the 160 cap with no
// filler, so I am keeping it exactly as written.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Day seven without water. I've updated my will: the cactus gets the good light, you get custody of my corpse.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1..160`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`entry (${entry.length} chars): ${entry}`);
