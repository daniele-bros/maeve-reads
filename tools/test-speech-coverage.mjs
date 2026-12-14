import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const context = { console, Progress: { data: { spin: 0, skills: {} }, isMastered() { return false; } } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8") + "\nthis.Session=Session; this.Deal=Deal; this.PICS=PICS;", context, { filename: "data.js" });
vm.runInContext(fs.readFileSync(path.join(root, "js/play.js"), "utf8") + "\nthis.PlaySets=PlaySets;", context, { filename: "play.js" });
vm.runInContext(fs.readFileSync(path.join(root, "js/voice-map.js"), "utf8") + "\nthis.VoiceClips=VoiceClips;", context, { filename: "voice-map.js" });

function key(text) {
  return String(text || "")
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

const clips = context.VoiceClips;
const core = new Map();
const extra = new Map();
function add(bucket, text, where) {
  const id = key(text);
  if (!id) return;
  if (!bucket.has(id)) bucket.set(id, where);
}

const lessons = ["rhyme", "first", "robot1", "robot2", "s", "a", "t", "p", "i", "n", "c", "k", "e", "h", "r", "m", "d", "b", "ck", "hr", "md", "sat", "words", "words1", "words2", "read", "spell", "stories"];
const playGames = Object.keys(context.PlaySets.pools).concat(["reader", "pizza", "sandwich", "sort"]);
const wordUses = new Set();

function take(step) {
  if (step.speech) add(core, step.speech, "prompt");
  if (step.voice && step.speech) add(core, step.speech + " You can say it, or tap.", "mic hint");
  if (step.skill === "rhyme" && step.type === "model" && step.speech) {
    add(core, "Hi Maeve! I am Pip. " + step.speech, "hello");
  }
  (step.clips || []).forEach((clip) => {
    if (String(clip).indexOf("w:") === 0) wordUses.add(clip.slice(2));
  });
}

for (let round = 0; round < 500; round += 1) {
  context.Progress.data.spin = round * 17;
  lessons.forEach((lesson) => context.Session.build(lesson).forEach(take));
  playGames.forEach((game) => context.PlaySets.build(game).forEach(take));
}

["js/game.js", "js/play.js"].forEach((file) => {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  Array.from(source.matchAll(/say: "([^"]+)"/g)).forEach((match) => add(core, match[1], "tile"));
  Array.from(source.matchAll(/AudioBus\.speak\("([^"]+)"\)/g)).forEach((match) => add(extra, match[1], "ui"));
  Array.from(source.matchAll(/finishPizza\("([^"]+)"\)/g)).forEach((match) => add(extra, match[1], "ui"));
});

const pendingFile = path.join(root, "audio/voice/pending.json");
const pending = fs.existsSync(pendingFile) ? JSON.parse(fs.readFileSync(pendingFile, "utf8")) : { lines: [] };
const pendingText = new Set((pending.lines || []).map((line) => key(line.text)));

function missingFrom(bucket) {
  const out = [];
  const waiting = [];
  bucket.forEach((where, text) => {
    const file = clips[text];
    if (file && fs.existsSync(path.join(root, file))) return;
    if (pendingText.has(text)) waiting.push(where + ": " + text);
    else out.push(where + ": " + text);
  });
  return { out, waiting };
}

const coreMiss = missingFrom(core);
const extraMiss = missingFrom(extra);
const covered = core.size - coreMiss.out.length - coreMiss.waiting.length;
const pct = core.size ? Math.round((covered / core.size) * 1000) / 10 : 100;
console.log("speech coverage " + pct + "% (" + covered + "/" + core.size + " core prompts have a Luna clip)");
if (coreMiss.waiting.length || extraMiss.waiting.length) {
  console.log("awaiting Luna clips:\n" + coreMiss.waiting.concat(extraMiss.waiting).join("\n"));
}
if (coreMiss.out.length) console.error("missing core clips:\n" + coreMiss.out.join("\n"));
if (extraMiss.out.length) console.log("still on browser TTS:\n" + extraMiss.out.join("\n"));

const missingWords = [];
wordUses.forEach((word) => {
  const file = path.join(root, "audio/voice/words", word + ".mp3");
  if (!fs.existsSync(file) && !pendingText.has(word)) missingWords.push(word);
});
if (missingWords.length) console.error("missing word clips: " + missingWords.join(", "));
if (coreMiss.out.length || missingWords.length) process.exit(1);
