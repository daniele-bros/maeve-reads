/* Short playful rounds. Every tap or drag is still a reading rep. */
const PlaySets = {
  has(id) {
    return id === "reader" || id === "pizza" || id === "sandwich" || id === "sort" || !!this.pools[id];
  },

  reading(game) {
    return game === "reader" || game === "pizza" || game === "sandwich" || game === "sort";
  },

  pools: {
    pop: [
      { speech: "Pop the balloon with this sound.", clips: ["s"], answer: "s", options: ["s", "m", "t"] },
      { speech: "Pop the balloon with this sound.", clips: ["a"], answer: "a", options: ["a", "e", "i"] },
      { speech: "Pop the balloon with this sound.", clips: ["m"], answer: "m", options: ["m", "n", "s"] },
      { speech: "Pop the balloon with this sound.", clips: ["k"], answer: "c", options: ["c", "t", "p"] },
      { speech: "Pop the balloon with this sound.", clips: ["b"], answer: "b", options: ["b", "d", "p"] },
    ],
    bubble: [
      { speech: "Catch the bubble with this sound.", clips: ["t"], answer: "t", options: ["t", "p", "d"] },
      { speech: "Catch the bubble with this sound.", clips: ["e"], answer: "e", options: ["e", "a", "i"] },
      { speech: "Catch the bubble with this sound.", clips: ["h"], answer: "h", options: ["h", "n", "r"] },
      { speech: "Catch the bubble with this sound.", clips: ["d"], answer: "d", options: ["d", "t", "p"] },
      { speech: "Catch the bubble with this sound.", clips: ["b"], answer: "b", options: ["b", "d", "t"] },
    ],
    feed: [
      { speech: "Feed the monster this word.", clips: ["w:cat"], answer: "cat", options: ["cat", "cap", "can"], picture: "cat" },
      { speech: "Feed the monster this word.", clips: ["w:hen"], answer: "hen", options: ["hen", "hat", "pen"], picture: "hen" },
      { speech: "Feed the monster this word.", clips: ["w:sat"], answer: "sat", options: ["sat", "sit", "mat"], picture: "sat" },
      { speech: "Feed the monster this word.", clips: ["w:map"], answer: "map", options: ["map", "mat", "mad"], picture: "map" },
      { speech: "Feed the monster this word.", clips: ["w:bat"], answer: "bat", options: ["bat", "hat", "bed"], picture: "bat" },
      { speech: "Feed the monster this word.", clips: ["w:cab"], answer: "cab", options: ["cab", "cat", "can"], picture: "cab" },
    ],
    train: [
      { speech: "Build the word on the train.", clips: ["w:mat"], word: "mat", letters: ["m", "a", "t"], bank: ["m", "s", "a", "p", "t"] },
      { speech: "Build the word on the train.", clips: ["w:hen"], word: "hen", letters: ["h", "e", "n"], bank: ["n", "h", "a", "e", "t"] },
      { speech: "Build the word on the train.", clips: ["w:cap"], word: "cap", letters: ["c", "a", "p"], bank: ["p", "t", "c", "a", "i"] },
      { speech: "Build the word on the train.", clips: ["w:red"], word: "red", letters: ["r", "e", "d"], bank: ["d", "e", "a", "r", "n"] },
      { speech: "Build the word on the train.", clips: ["w:bat"], word: "bat", letters: ["b", "a", "t"], bank: ["b", "s", "a", "t", "i"] },
      { speech: "Build the word on the train.", clips: ["w:bed"], word: "bed", letters: ["b", "e", "d"], bank: ["b", "e", "d", "a", "n"] },
    ],
    hop: [
      { speech: "Listen. Now drag the sounds.", word: "sat", letters: ["s", "a", "t"], picture: "sat", clips: ["w:sat"] },
      { speech: "Listen. Now drag the sounds.", word: "pin", letters: ["p", "i", "n"], picture: "pin", clips: ["w:pin"] },
      { speech: "Listen. Now drag the sounds.", word: "hen", letters: ["h", "e", "n"], picture: "hen", clips: ["w:hen"] },
      { speech: "Listen. Now drag the sounds.", word: "map", letters: ["m", "a", "p"], picture: "map", clips: ["w:map"] },
      { speech: "Listen. Now drag the sounds.", word: "bat", letters: ["b", "a", "t"], picture: "bat", clips: ["w:bat"] },
      { speech: "Listen. Now drag the sounds.", word: "bin", letters: ["b", "i", "n"], picture: "bin", clips: ["w:bin"] },
    ],
    fish: [
      { speech: "Catch the word that matches.", clips: ["w:rat"], answer: "rat", options: ["rat", "hat", "ran"], picture: "rat" },
      { speech: "Catch the word that matches.", clips: ["w:hit"], answer: "hit", options: ["hit", "hat", "sit"], picture: "hit" },
      { speech: "Catch the word that matches.", clips: ["w:sip"], answer: "sip", options: ["sip", "sit", "sat"], picture: "sip" },
      { speech: "Catch the word that matches.", answer: "dad", options: ["dad", "sad", "mad"], picture: "dad", clips: ["w:dad"] },
      { speech: "Catch the word that matches.", clips: ["w:cab"], answer: "cab", options: ["cab", "cap", "can"], picture: "cab" },
      { speech: "Catch the word that matches.", clips: ["w:crab"], answer: "crab", options: ["crab", "cab", "rat"], picture: "crab" },
    ],
    mystery: [
      { speech: "This word matches one picture.", word: "cat", letters: ["c", "a", "t"], answer: "cat", options: ["cat", "cap", "can"], clips: ["w:cat"] },
      { speech: "This word matches one picture.", word: "map", letters: ["m", "a", "p"], answer: "map", options: ["map", "mat", "mad"], clips: ["w:map"] },
      { speech: "This word matches one picture.", word: "hen", letters: ["h", "e", "n"], answer: "hen", options: ["hen", "hat", "pen"], clips: ["w:hen"] },
      { speech: "This word matches one picture.", word: "hat", letters: ["h", "a", "t"], answer: "hat", options: ["hat", "hit", "rat"], clips: ["w:hat"] },
      { speech: "This word matches one picture.", word: "bat", letters: ["b", "a", "t"], answer: "bat", options: ["bat", "bed", "hat"], clips: ["w:bat"] },
      { speech: "This word matches one picture.", word: "crab", letters: ["c", "r", "a", "b"], answer: "crab", options: ["crab", "cab", "rat"], clips: ["w:crab"] },
    ],
  },

  lengthFor(id) {
    if (id === "reader" || id === "feed" || id === "train" || id === "hop" || id === "fish" || id === "mystery" || id === "pizza" || id === "sandwich" || id === "sort") return 11;
    return 9;
  },

  build(id) {
    if (id === "reader") return this.buildReader();
    if (id === "pizza") return this.buildPizza();
    if (id === "sandwich") return this.buildKitchen(id);
    if (id === "sort") return this.buildSort();
    const items = Deal.rounds(this.pools[id], this.lengthFor(id));
    return items.map((item) => ({
      type: "play",
      game: id,
      score: true,
      skill: id,
      voice: item.clips && String(item.clips[0]).indexOf("w:") === 0 ? "word" : (item.answer && item.answer.length === 1 ? "phoneme" : "word"),
      phoneme: item.answer && String(item.answer).length === 1 ? item.answer : null,
      accept: item.word ? [item.word] : [item.answer],
      speech: item.speech,
      clips: item.clips || [],
      answer: item.answer || item.word,
      options: item.options || item.letters,
      picture: item.picture || item.answer || item.word,
      word: item.word,
      letters: item.letters,
      bank: item.bank,
    }));
  },

  buildReader() {
    const bank = [
      "cat", "hat", "mat", "sat", "pat", "pan", "pin", "map", "cap", "can",
      "hen", "pen", "rat", "ham", "red", "hit", "sip", "sit", "tap", "nap", "mad", "dad", "ran", "tin",
      "bat", "bed", "bin", "cab", "crab",
    ];
    const words = Deal.rounds(bank.map((id) => ({ answer: id })), 12).map((item) => item.answer);
    const groups = [
      [words[0]], [words[1]], [words[2]],
      [words[3], words[4]], [words[5], words[6]], [words[7], words[8]],
      [words[9], words[10], words[11]],
    ];
    let done = 0;
    return groups.map((queue) => {
      const extras = Deal.shuffle(bank.filter((id) => queue.indexOf(id) === -1)).slice(0, queue.length === 1 ? 2 : 1);
      const step = {
        type: "play",
        game: "reader",
        score: true,
        skill: "reader",
        speech: "Read the word. Pop its picture.",
        clips: [],
        queue,
        answer: queue[0],
        word: queue[0],
        picture: queue[0],
        options: queue.concat(extras),
        doneWords: done,
        totalWords: 12,
        accept: queue.slice(),
      };
      done += queue.length;
      return step;
    });
  },

  choiceOrder(step) {
    const options = (step.options || []).concat([step.answer]);
    if (step.game === "reader" || step.phase === "feed") return Deal.place(Deal.unique(options), step.answer);
    return Deal.withAnswer(step.answer, step.options || []);
  },

  boxOrder(step) {
    return Deal.place((step.boxOptions || []).slice(), step.box);
  },

  kitchenBank() {
    return ["cat", "hat", "ham", "pin", "pen", "map", "can", "hen", "rat", "cap", "pan", "sip", "tin", "mat", "tap", "nap", "bat", "bed", "bin", "cab", "crab"];
  },

  friends() {
    return [
      { id: "horse", name: "Horse", say: "Feed the horse.", need: true },
      { id: "teddy", name: "Teddy", say: "Feed the teddy bear.", need: true },
      { id: "pony", name: "Pony", say: "Feed the pony.", need: true },
      { id: "unicorn", name: "Unicorn", say: "Feed the unicorn.", need: true },
      { id: "robot", name: "Robot", say: "Feed the robot.", need: true },
      { id: "bunny", name: "Bunny", say: "Feed the bunny." },
      { id: "puppy", name: "Puppy", say: "Feed the puppy." },
      { id: "dino", name: "Dinosaur", say: "Feed the dinosaur." },
    ];
  },

  buildPizza() {
    const steps = [];
    const add = (phase, speech, extra) => {
      steps.push(Object.assign({
        type: "play",
        game: "pizza",
        score: true,
        skill: "pizza",
        speech,
        clips: [],
        phase,
        accept: [phase],
      }, extra || {}));
    };
    add("dough", "Pat the dough.");
    add("sauce", "Spread the sauce.");
    add("cheese", "Add the cheese.");
    const bank = this.kitchenBank();
    const rounds = Deal.rounds(bank.map((id) => ({ answer: id })), 9);
    const soundAt = { 2: 1, 6: 1 };
    rounds.forEach((item, index) => {
      if (soundAt[index]) {
        const first = item.answer.charAt(0);
        const skip = { c: "k", k: "c" };
        const foils = "satpinmehdrb".split("").filter((letter) => letter !== first && letter !== skip[first]);
        add("sound", "Tap the sound that starts it.", {
          answer: first,
          word: item.answer,
          picture: item.answer,
          options: [first].concat(Deal.shuffle(foils).slice(0, 2)),
        });
      }
      const foils = Deal.shuffle(bank.filter((word) => word !== item.answer)).slice(0, 2);
      add("top", "Read the word. Drag it onto the pizza.", {
        answer: item.answer,
        word: item.answer,
        picture: item.answer,
        options: [item.answer].concat(foils),
      });
    });
    add("power", "Tap the oven. Grown-ups help with real ovens.");
    add("heat", "Make it hot.");
    add("in", "Slide the pizza in.");
    add("timer", "Tap the timer.");
    add("out", "Slide the pizza out.");
    add("slice", "Tap the pizza to slice it.");
    const pals = this.friends();
    const plates = ["ham", "hat", "cat", "map", "sip"];
    const lastTop = rounds[rounds.length - 1].answer;
    if (plates[0] === lastTop) plates.push(plates.shift());
    pals.filter((friend) => friend.need).forEach((friend, index) => {
      const plate = plates[index];
      add("feed", friend.say, {
        answer: plate,
        word: plate,
        picture: plate,
        friend: friend.id,
        lineup: pals.map((pal) => pal.id),
      });
    });
    return steps;
  },

  buildKitchen(game) {
    const bank = this.kitchenBank();
    const speech = game === "pizza"
      ? "Read the word. Drag it onto the pizza."
      : "Read the word. Drag it onto the sandwich.";
    return Deal.rounds(bank.map((id) => ({ answer: id })), 11).map((item) => {
      const foils = Deal.shuffle(bank.filter((word) => word !== item.answer)).slice(0, 2);
      return {
        type: "play",
        game,
        score: true,
        skill: game,
        speech,
        clips: [],
        answer: item.answer,
        word: item.answer,
        picture: item.answer,
        options: [item.answer].concat(foils),
        accept: [item.answer],
      };
    });
  },

  buildSort() {
    const groups = {
      at: ["cat", "hat", "mat", "sat", "pat", "rat"],
      ap: ["map", "cap", "tap", "nap"],
    };
    const cards = [];
    Object.keys(groups).forEach((box) => {
      groups[box].forEach((word) => cards.push({ answer: word, box }));
    });
    return Deal.rounds(cards, 11).map((item) => ({
      type: "play",
      game: "sort",
      score: true,
      skill: "sort",
      speech: "Read the word. Drag it to the matching ending.",
      clips: [],
      answer: item.answer,
      word: item.answer,
      picture: item.answer,
      box: item.box,
      boxOptions: ["at", "ap"],
      accept: [item.answer],
    }));
  },

  present(step) {
    this.step = step;
    this.filled = [];
    this.misses = 0;
    this.cursor = 0;
    this.busy = false;
    clearTimeout(this.bakeTimer);
    if (step.game === "pizza") this.syncPizza();
    else this.made = (this.made || []).slice(0, Game.index);
    const view = this["view_" + step.game];
    const held = Game.shot ? "" : " hold";
    const theme = step.game === "pizza" ? " pizza-mode" : "";
    const pips = step.game === "reader" ? "" : `<div class="pips">${pipsHTML()}</div>`;
    main.innerHTML = `<div class="play mini${held}${theme}">${pips}${view.call(this, step)}${skipHTML()}</div>`;
    updateMic(step);
    this.combo = step.game === "reader" && step.doneWords ? this.combo || 0 : 0;
    if (step.game === "pizza" && (step.phase === "top" || step.phase === "feed")) this.armHint();
    else     if (this.reading(step.game) && step.game !== "pizza") this.armHint();
    if (step.phase === "feed") {
      const asked = document.querySelector(".pal.now");
      if (asked && asked.scrollIntoView) asked.scrollIntoView({ inline: "center", block: "nearest" });
    }
  },

  pileHTML(box) {
    return (this.made || []).filter((item) => !box || item.box === box).map((item) => {
      return `<span class="topping">${PICS[item.word] || ""}</span>`;
    }).join("");
  },

  syncPizza() {
    const state = { dough: false, sauce: false, cheese: false, toppings: [], baked: false, sliced: false };
    (Game.steps || []).slice(0, Game.index).forEach((step) => {
      if (!step || step.game !== "pizza") return;
      if (step.phase === "dough") state.dough = true;
      if (step.phase === "sauce") state.sauce = true;
      if (step.phase === "cheese") state.cheese = true;
      if (step.phase === "top") state.toppings.push(step.answer);
      if (step.phase === "out" || step.phase === "slice" || step.phase === "feed") state.baked = true;
      if (step.phase === "slice" || step.phase === "feed") state.sliced = true;
    });
    this.pizza = state;
  },

  pieSVG(state) {
    const spots = [[70, 78], [112, 74], [92, 108], [128, 104], [58, 108], [100, 132], [78, 96], [118, 120], [86, 78]];
    const tops = (state.toppings || []).map((word, index) => {
      const spot = spots[index % spots.length];
      return `<g class="top-bit" transform="translate(${spot[0]} ${spot[1]})">${this.toppingArt(word)}</g>`;
    }).join("");
    return `<svg class="pie-svg" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="crustG" cx="50%" cy="38%" r="62%"><stop offset="0" stop-color="#ffe0a3"/><stop offset="1" stop-color="#e08a3c"/></radialGradient>
        <radialGradient id="sauceG" cx="42%" cy="38%" r="60%"><stop offset="0" stop-color="#ff7a5c"/><stop offset="1" stop-color="#c83b32"/></radialGradient>
        <radialGradient id="cheeseG" cx="40%" cy="32%" r="68%"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#f0c14a"/></radialGradient>
      </defs>
      <ellipse cx="100" cy="168" rx="70" ry="10" fill="rgba(90,50,20,0.18)"/>
      <circle cx="100" cy="100" r="90" fill="#f3c98a"/>
      <circle cx="100" cy="100" r="80" fill="url(#crustG)"/>
      ${state.sauce ? `<circle class="sauce-layer" cx="100" cy="100" r="68" fill="url(#sauceG)"/>` : ""}
      ${state.cheese ? `<circle class="cheese-layer" cx="100" cy="100" r="64" fill="url(#cheeseG)"/>` : ""}
      ${tops}
      ${state.sliced ? `<path d="M100 36 V164 M36 100 H164 M52 52 L148 148 M148 52 L52 148" stroke="rgba(255,255,255,0.7)" stroke-width="3" fill="none"/>` : ""}
    </svg>`;
  },

  toppingArt(word) {
    const marks = {
      cat: `<circle cx="0" cy="2" r="9" fill="#f6b34b"/><path d="M-8 -2 L-10 -12 L-2 -6 M8 -2 L10 -12 L2 -6" fill="#e0903a"/>`,
      hat: `<ellipse cx="0" cy="6" rx="12" ry="3" fill="#3d2b24"/><rect x="-7" y="-8" width="14" height="12" rx="2" fill="#3d2b24"/>`,
      ham: `<ellipse cx="0" cy="0" rx="11" ry="7" fill="#e07a6a"/><circle cx="-3" cy="0" r="1.4" fill="#f4c7b0"/>`,
      pin: `<circle cx="0" cy="-2" r="5" fill="#e23b3b"/><path d="M0 3 L0 12" stroke="#c0c6ce" stroke-width="2"/>`,
      pen: `<rect x="-3" y="-12" width="6" height="20" rx="2" fill="#3d6ea8"/><path d="M-3 8 L0 14 L3 8" fill="#e8c56b"/>`,
      map: `<rect x="-11" y="-8" width="22" height="16" rx="2" fill="#f4e2b0"/><path d="M-6 -4 L2 2 L8 -6" stroke="#d25b4a" fill="none" stroke-width="2"/>`,
      can: `<rect x="-7" y="-10" width="14" height="20" rx="3" fill="#d4534a"/><rect x="-7" y="-10" width="14" height="5" fill="#f0d278"/>`,
      hen: `<circle cx="0" cy="1" r="8" fill="#f2f2f2"/><path d="M6 0 L12 2 L6 5" fill="#f0a030"/>`,
      rat: `<ellipse cx="0" cy="2" rx="10" ry="6" fill="#8d8f98"/><circle cx="8" cy="-2" r="3.5" fill="#f2a3b0"/>`,
      cap: `<path d="M-12 4 Q0 -8 12 4" fill="#2f6fad"/><rect x="-4" y="-8" width="8" height="6" rx="1" fill="#2f6fad"/>`,
      pan: `<ellipse cx="0" cy="0" rx="9" ry="4" fill="#4b5563"/><path d="M8 0 H16" stroke="#4b5563" stroke-width="3"/>`,
      sip: `<rect x="-6" y="-8" width="12" height="16" rx="2" fill="#7ec8e3"/><path d="M6 -2 H12" stroke="#7ec8e3" stroke-width="2"/>`,
      tin: `<rect x="-8" y="-6" width="16" height="14" rx="2" fill="#c5ced6"/><rect x="-8" y="-6" width="16" height="4" fill="#e23b3b"/>`,
      mat: `<rect x="-10" y="-7" width="20" height="14" rx="2" fill="#d98b6a"/>`,
      tap: `<circle cx="0" cy="0" r="7" fill="#5aa6d6"/><path d="M0 7 V12" stroke="#8d6a45" stroke-width="2"/>`,
      nap: `<path d="M-10 4 Q0 -8 10 4 Q0 10 -10 4" fill="#6b7fd7"/>`,
      bat: `<path d="M0 4 L-12 -6 L-4 2 L0 -8 L4 2 L12 -6 Z" fill="#5c4a6a"/>`,
      bed: `<rect x="-12" y="-2" width="24" height="10" rx="2" fill="#f4e2c4"/><rect x="-12" y="-8" width="6" height="10" fill="#d7c4a4"/>`,
      bin: `<path d="M-8 -6 H8 L6 10 H-6 Z" fill="#7f8c99"/>`,
      cab: `<rect x="-12" y="-2" width="24" height="10" rx="2" fill="#f0c14a"/><rect x="-6" y="-8" width="10" height="6" fill="#8ecaf0"/>`,
      crab: `<circle r="6" fill="#e05a3c"/><path d="M-6 0 L-12 -6 M6 0 L12 -6 M-4 4 L-8 10 M4 4 L8 10" stroke="#e05a3c" stroke-width="2"/>`,
    };
    return marks[word] || `<circle r="8" fill="#fff" opacity="0.9"/>`;
  },

  friendSVG(kind) {
    const gid = "fur-" + kind;
    const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x + 1}" cy="${y}" r="3.4" fill="#3d2b24"/><circle cx="${x + 2}" cy="${y - 1.4}" r="1.3" fill="#fff"/>`;
    const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.4" fill="#f4a6b5" opacity="0.85"/>`;
    const bodies = {
      horse: `<path d="M46 150 Q18 150 22 188" stroke="#6b3e22" stroke-width="10" fill="none" stroke-linecap="round"/>
        <rect x="48" y="150" width="16" height="48" rx="8" fill="#c98445"/><rect x="70" y="154" width="16" height="44" rx="8" fill="#b87338"/>
        <ellipse cx="86" cy="132" rx="40" ry="30" fill="url(#${gid})"/>
        <path d="M58 130 H112" stroke="#a86a34" stroke-dasharray="4 3" fill="none"/>
        <rect x="108" y="150" width="16" height="48" rx="8" fill="#c98445"/><rect x="126" y="154" width="14" height="42" rx="7" fill="#b87338"/>
        <path d="M112 118 Q138 78 132 52 Q112 78 108 120" fill="#d39252"/>
        <path d="M128 48 Q150 78 136 112 Q158 86 132 44" fill="#6b3e22"/>
        <ellipse cx="140" cy="50" rx="24" ry="16" fill="#e2a864"/>
        <ellipse cx="158" cy="56" rx="12" ry="8" fill="#f3d2a4"/><circle cx="164" cy="56" r="1.6" fill="#7a4e2c"/>
        <path d="M124 40 L116 18 L136 38" fill="#c47a3a"/>
        ${eye(136, 46)}${blush(148, 56)}`,
      teddy: `<circle cx="42" cy="58" r="16" fill="#c4844a"/><circle cx="118" cy="58" r="16" fill="#c4844a"/>
        <circle cx="42" cy="58" r="8" fill="#e7b98a"/><circle cx="118" cy="58" r="8" fill="#e7b98a"/>
        <ellipse cx="80" cy="150" rx="36" ry="28" fill="url(#${gid})"/>
        <ellipse cx="80" cy="156" rx="18" ry="14" fill="#f3d7b4"/>
        <path d="M62 150 H98" stroke="#a86a34" stroke-dasharray="3 3" fill="none"/>
        <ellipse cx="48" cy="128" rx="12" ry="18" fill="#d39252"/><ellipse cx="112" cy="128" rx="12" ry="18" fill="#d39252"/>
        <rect x="62" y="168" width="14" height="22" rx="7" fill="#d39252"/><rect x="84" y="168" width="14" height="22" rx="7" fill="#d39252"/>
        <circle cx="80" cy="96" r="34" fill="#e7a15c"/>
        <ellipse cx="80" cy="108" rx="14" ry="10" fill="#f3d7b4"/><circle cx="74" cy="108" r="2" fill="#7a4e2c"/><circle cx="86" cy="108" r="2" fill="#7a4e2c"/>
        ${eye(68, 90)}${eye(92, 90)}${blush(62, 102)}${blush(98, 102)}
        <path d="M70 70 L80 58 L90 70 L80 66 Z" fill="#e23b4a"/><path d="M80 58 L92 48 L86 70" fill="#e23b4a"/>`,
      pony: `<path d="M36 148 Q16 156 24 184" stroke="#f48fb1" stroke-width="8" fill="none" stroke-linecap="round"/>
        <rect x="46" y="150" width="12" height="36" rx="6" fill="#f7c5d4"/><rect x="64" y="154" width="12" height="32" rx="6" fill="#f3b0c4"/>
        <ellipse cx="78" cy="140" rx="32" ry="22" fill="url(#${gid})"/>
        <rect x="96" y="150" width="12" height="36" rx="6" fill="#f7c5d4"/><rect x="110" y="154" width="10" height="30" rx="5" fill="#f3b0c4"/>
        <path d="M96 128 Q118 100 112 78 Q98 100 94 130" fill="#f7d0dc"/>
        <path d="M108 76 Q128 96 116 120 Q136 100 110 72" fill="#f48fb1"/>
        <ellipse cx="118" cy="74" rx="18" ry="12" fill="#fde7ef"/>
        <path d="M104 66 L98 50 L114 64" fill="#f3b0c4"/>
        ${eye(114, 70)}${blush(124, 78)}`,
      unicorn: `<path d="M40 150 Q18 150 24 186" stroke="#c9b6f0" stroke-width="8" fill="none" stroke-linecap="round"/>
        <rect x="50" y="152" width="14" height="42" rx="7" fill="#f7f1ff"/><rect x="70" y="156" width="14" height="38" rx="7" fill="#e6d9fb"/>
        <ellipse cx="84" cy="136" rx="36" ry="26" fill="url(#${gid})"/>
        <rect x="104" y="152" width="14" height="42" rx="7" fill="#f7f1ff"/>
        <path d="M108 122 Q130 86 124 58 Q108 84 104 124" fill="#fff"/>
        <path d="M118 56 Q142 80 128 118" stroke="#ff8fb3" stroke-width="6" fill="none"/>
        <path d="M122 64 Q146 90 132 122" stroke="#ffd36b" stroke-width="5" fill="none"/>
        <path d="M114 70 Q136 98 124 128" stroke="#8fd4ff" stroke-width="5" fill="none"/>
        <ellipse cx="132" cy="56" rx="20" ry="14" fill="#fff"/>
        <path d="M124 40 L132 12 L140 40" fill="#ffe08a"/>
        <path d="M118 48 L112 30 L130 46" fill="#efe4ff"/>
        ${eye(128, 52)}${blush(140, 62)}`,
      robot: `<rect x="58" y="168" width="22" height="16" rx="4" fill="#5f6b76"/><rect x="96" y="168" width="22" height="16" rx="4" fill="#5f6b76"/>
        <rect x="46" y="86" width="78" height="84" rx="16" fill="url(#${gid})"/>
        <circle cx="62" cy="104" r="3" fill="#d7dee6"/><circle cx="108" cy="104" r="3" fill="#d7dee6"/>
        <rect x="62" y="98" width="46" height="36" rx="8" fill="#16323a"/>
        <circle cx="76" cy="116" r="5" fill="#7dffe1"/><circle cx="96" cy="116" r="5" fill="#7dffe1"/>
        <path d="M74 128 Q86 136 98 128" stroke="#7dffe1" fill="none" stroke-width="3"/>
        <rect x="28" y="108" width="18" height="40" rx="8" fill="#8fd0cb"/><rect x="124" y="108" width="18" height="40" rx="8" fill="#8fd0cb"/>
        <path d="M84 86 V48" stroke="#8fd0cb" stroke-width="6"/><circle cx="84" cy="42" r="8" fill="#ffd36b"/>`,
      bunny: `<ellipse cx="58" cy="48" rx="12" ry="36" fill="#f7e7ea"/><ellipse cx="102" cy="48" rx="12" ry="36" fill="#f7e7ea"/>
        <ellipse cx="58" cy="48" rx="6" ry="24" fill="#f4a6b5"/><ellipse cx="102" cy="48" rx="6" ry="24" fill="#f4a6b5"/>
        <ellipse cx="80" cy="150" rx="34" ry="30" fill="url(#${gid})"/>
        <circle cx="112" cy="156" r="10" fill="#fff"/>
        <ellipse cx="52" cy="132" rx="10" ry="16" fill="#fff5f7"/><ellipse cx="108" cy="132" rx="10" ry="16" fill="#fff5f7"/>
        <circle cx="80" cy="104" r="30" fill="#fff"/>
        ${eye(70, 100)}${eye(92, 100)}${blush(64, 112)}${blush(98, 112)}
        <ellipse cx="80" cy="112" rx="5" ry="3" fill="#f4a6b5"/>`,
      puppy: `<ellipse cx="46" cy="78" rx="14" ry="22" fill="#e7b56a"/><ellipse cx="114" cy="78" rx="14" ry="22" fill="#e7b56a"/>
        <ellipse cx="80" cy="148" rx="36" ry="28" fill="url(#${gid})"/>
        <ellipse cx="58" cy="150" rx="10" ry="8" fill="#f7f1e4"/>
        <rect x="58" y="168" width="16" height="20" rx="8" fill="#e7b56a"/><rect x="88" y="168" width="16" height="20" rx="8" fill="#e7b56a"/>
        <circle cx="80" cy="104" r="32" fill="#f0c48a"/>
        <ellipse cx="80" cy="116" rx="12" ry="8" fill="#f7f1e4"/><ellipse cx="80" cy="122" rx="5" ry="3" fill="#e07a8a"/>
        ${eye(68, 98)}${eye(94, 98)}${blush(60, 110)}${blush(100, 110)}
        <path d="M118 140 Q140 150 124 168" stroke="#c98445" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      dino: `<path d="M36 150 Q16 170 40 188" stroke="#5e9a5c" stroke-width="12" fill="none" stroke-linecap="round"/>
        <rect x="58" y="156" width="16" height="32" rx="8" fill="#7dbe7a"/><rect x="96" y="156" width="16" height="32" rx="8" fill="#7dbe7a"/>
        <ellipse cx="86" cy="140" rx="38" ry="26" fill="url(#${gid})"/>
        <circle cx="48" cy="118" r="7" fill="#8dcc8a"/><circle cx="64" cy="104" r="7" fill="#8dcc8a"/><circle cx="82" cy="98" r="7" fill="#8dcc8a"/>
        <ellipse cx="118" cy="108" rx="28" ry="22" fill="#8dcc8a"/>
        <rect x="96" y="124" width="8" height="16" rx="4" fill="#6aaa68"/>
        ${eye(124, 102)}${blush(136, 112)}
        <path d="M136 108 H152" stroke="#5e9a5c" stroke-width="3"/>`,
    };
    const fur = kind === "pony" ? "#f7c5d4,#f48fb1" : kind === "unicorn" ? "#fff,#e6d9fb" : kind === "robot" ? "#b7e6e2,#6eb8b2" : kind === "bunny" ? "#fff,#f7e7ea" : kind === "puppy" ? "#f6d7a8,#e7b56a" : kind === "dino" ? "#b7e2b4,#6aaa68" : kind === "horse" ? "#f0c48a,#c98445" : "#f0b56a,#d39252";
    const stops = fur.split(",");
    return `<svg class="pal-svg" viewBox="0 0 170 210" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${stops[0]}"/><stop offset="1" stop-color="${stops[1]}"/></linearGradient></defs>
      <ellipse cx="85" cy="198" rx="48" ry="8" fill="rgba(80,50,20,0.18)"/>
      ${bodies[kind] || bodies.teddy}
    </svg>`;
  },

  ovenSVG(on) {
    const glow = on ? "#ffb35c" : "#1c2838";
    return `<svg class="oven-svg${on ? " on" : ""}" viewBox="0 0 360 280" aria-hidden="true">
      <defs>
        <linearGradient id="ovenBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7ee"/><stop offset="1" stop-color="#e7d3bf"/></linearGradient>
        <radialGradient id="ovenGlow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="${glow}"/></radialGradient>
      </defs>
      <rect x="40" y="28" width="280" height="220" rx="36" fill="url(#ovenBody)" stroke="#e0c4a8" stroke-width="4"/>
      <rect x="64" y="52" width="232" height="140" rx="18" fill="#2a211c"/>
      <rect x="76" y="64" width="208" height="116" rx="12" fill="${on ? "url(#ovenGlow)" : "#1c2838"}"/>
      <g class="steam" opacity="${on ? 0.8 : 0}"><circle cx="120" cy="40" r="6" fill="#fff"/><circle cx="180" cy="28" r="8" fill="#fff"/><circle cx="230" cy="42" r="5" fill="#fff"/></g>
      <rect x="150" y="168" width="70" height="10" rx="5" fill="#c4a484"/>
      <rect x="78" y="214" width="36" height="12" rx="6" fill="#d7c4ae"/><rect x="246" y="214" width="36" height="12" rx="6" fill="#d7c4ae"/>
    </svg>`;
  },

  view_pizza(step) {
    const phase = step.phase;
    if (phase === "top") return this.viewPizzaTop(step);
    if (phase === "sound") return this.viewPizzaSound(step);
    if (phase === "power" || phase === "heat" || phase === "in" || phase === "timer" || phase === "out") return this.viewPizzaOven(step);
    if (phase === "slice" || phase === "feed") return this.viewPizzaShare(step);
    return this.viewPizzaMake(step);
  },

  viewPizzaMake(step) {
    const state = Object.assign({}, this.pizza || {});
    if (step.phase === "sauce") state.sauce = true;
    if (step.phase === "cheese") state.cheese = true;
    const tool = step.phase === "dough"
      ? `<button type="button" class="piece pizza-tool dough-tool" data-act="dough" aria-label="Pat the dough"></button>`
      : step.phase === "sauce"
        ? `<button type="button" class="piece pizza-tool sauce-tool" data-act="sauce" aria-label="Spread the sauce"></button>`
        : `<button type="button" class="piece pizza-tool cheese-tool" data-act="cheese" aria-label="Add the cheese"></button>`;
    const pie = state.dough || step.phase !== "dough" ? this.pieSVG(state) : `<div class="empty-pan"></div>`;
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="pizza-world ${esc(step.phase)}-step" data-phase="${esc(step.phase)}">
        <div class="pan">${pie}</div>
        <div class="pieces">${tool}</div>
      </div>`;
  },

  viewPizzaTop(step) {
    const cards = this.choiceOrder(step).map((word) => {
      return `<button type="button" class="piece word-card" data-key="${esc(word)}">${esc(word)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="word-queue"><span class="queue-word now">${esc(step.answer)}</span>${targetButton(PICS[step.picture])}<button type="button" id="hint" class="hint" aria-label="Hear the word">🔊</button></div>
      <div class="pizza-world" data-phase="top"><div class="pan maker" data-accept="${esc(step.answer)}">${this.pieSVG(this.pizza || {})}</div>
      <div class="pieces">${cards}</div></div>`;
  },

  viewPizzaSound(step) {
    const keys = this.choiceOrder(step);
    const buttons = keys.map((letter) => {
      return `<button type="button" class="pizza-tap sound-key" data-act="sound" data-key="${esc(letter)}">${esc(letter)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="word-queue"><span class="queue-word now">${esc(step.word)}</span>${targetButton(PICS[step.picture])}</div>
      <div class="pizza-world" data-phase="sound"><div class="pan">${this.pieSVG(this.pizza || {})}</div>
      <div class="pieces">${buttons}</div></div>`;
  },

  viewPizzaOven(step) {
    const state = Object.assign({}, this.pizza || {}, { dough: true, sauce: true, cheese: true });
    const inside = step.phase === "in" || step.phase === "timer";
    const power = step.phase === "power"
      ? `<button type="button" class="pizza-tap power" data-act="power" aria-label="Turn the oven on"></button>`
      : "";
    const heat = step.phase === "heat"
      ? `<div class="heat-track"><div class="hot-zone" data-accept="hot"></div><button type="button" class="piece dial-knob" data-act="heat" data-key="hot" aria-label="Drag to hot"></button></div>`
      : "";
    const peel = step.phase === "in" || step.phase === "out"
      ? `<button type="button" class="piece peel" data-act="${esc(step.phase)}" aria-label="Slide the pizza">${this.pieSVG(state)}</button>`
      : "";
    const timer = step.phase === "timer"
      ? `<button type="button" class="pizza-tap timer-btn" data-act="timer" aria-label="Start the timer"><span id="count">▶</span></button>`
      : "";
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <p class="safe">Grown-ups help with real ovens.</p>
      <div class="pizza-world oven-scene${inside ? " baking" : ""}" data-phase="${esc(step.phase)}">
        <div class="oven">${this.ovenSVG(step.phase !== "power")}${inside ? `<div class="oven-pie">${this.pieSVG(state)}</div>` : ""}</div>
        ${power}${heat}${peel}${timer}
      </div>`;
  },

  viewPizzaShare(step) {
    const state = Object.assign({}, this.pizza || {}, { dough: true, sauce: true, cheese: true, sliced: step.phase === "feed" || (this.pizza && this.pizza.sliced) });
    if (step.phase === "slice") {
      return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
        <div class="pizza-world" data-phase="slice">
          <button type="button" class="pizza-tap pie-btn" data-act="slice" aria-label="Slice the pizza">${this.pieSVG(state)}</button>
        </div>`;
    }
    const order = Deal.place((step.lineup || []).slice(), step.friend);
    const byId = {};
    this.friends().forEach((friend) => { byId[friend.id] = friend; });
    const pals = order.map((id) => {
      const friend = byId[id];
      const on = id === step.friend ? " now" : "";
      return `<button type="button" class="pizza-tap pal${on}" data-act="feed" data-key="${esc(id)}" aria-label="${esc(friend.name)}">${this.friendSVG(id)}<span class="pal-name">${esc(friend.name)}</span></button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="pizza-world share" data-phase="feed">
        <button type="button" class="piece slice-bit" data-act="feed" data-key="${esc(step.friend)}" aria-label="A slice">
          ${this.pieSVG(state)}
          <span class="plate-word">${esc(step.word)}</span>
        </button>
        <div class="rug">${pals}</div>
      </div>`;
  },

  view_sandwich(step) {
    const cards = this.choiceOrder(step).map((word) => {
      return `<button type="button" class="piece word-card" data-key="${esc(word)}">${esc(word)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="word-queue"><span class="queue-word now">${esc(step.answer)}</span><button type="button" id="hint" class="hint" aria-label="Hear the word">🔊</button></div>
      <div class="maker sandwich" data-accept="${esc(step.answer)}">
        <div class="bread">🍞</div>
        <div class="pile">${this.pileHTML()}</div>
        <div class="bread">🍞</div>
      </div>
      <div class="pieces">${cards}</div>`;
  },

  view_sort(step) {
    const samples = { at: "hat", ap: "map" };
    const boxes = this.boxOrder(step).map((box) => {
      return `<button type="button" class="sort-box" data-accept="${esc(box)}">
        <span class="sample">${PICS[samples[box]] || ""}</span>
        <span class="ending">${esc(box)}</span>
        <span class="pile">${this.pileHTML(box)}</span>
      </button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="word-queue"><button type="button" id="hint" class="hint" aria-label="Hear the word">🔊</button></div>
      <div class="sort-row">${boxes}</div>
      <div class="pieces"><button type="button" class="piece word-card big-piece" data-key="${esc(step.answer)}">${esc(step.answer)}</button></div>`;
  },

  unlock() {
    Game.ready = true;
    const board = document.querySelector(".mini");
    if (board) board.classList.remove("hold");
  },

  piece(label, extra) {
    return `<button type="button" class="piece ${extra || ""}" ${extra || ""}>${label}</button>`;
  },

  view_reader(step) {
    const keys = this.choiceOrder(step);
    const bubbles = keys.map((word, index) => {
      return `<button type="button" class="bubble reader-bubble b${index % 4}" data-key="${esc(word)}" style="animation-delay:${(index * 1.1).toFixed(1)}s" aria-label="${esc(word)}">${PICS[word] || ""}</button>`;
    }).join("");
    const queue = (step.queue || [step.answer]).map((word, index) => {
      return `<span class="queue-word${index === 0 ? " now" : ""}">${esc(word)}</span>`;
    }).join("");
    const pips = Array.from({ length: step.totalWords || 12 }, (_, index) => {
      return `<i class="${index < (step.doneWords || 0) ? "on" : ""}"></i>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="track">${pips}</div>
      <div class="word-queue">${queue}<button type="button" id="hint" class="hint" aria-label="Hear the word">🔊</button></div>
      <div class="streak" id="streak"></div>
      <div class="tank">
        <div class="reef far"></div>
        <div class="reef near"></div>
        ${bubbles}
      </div>`;
  },

  view_pop(step) {
    const balls = this.choiceOrder(step).map((letter, i) => {
      return `<button type="button" class="balloon b${i}" data-key="${esc(letter)}" aria-label="${esc(letter)}">${esc(letter)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p><div class="sky-play">${balls}</div>`;
  },

  view_bubble(step) {
    const balls = this.choiceOrder(step).map((letter, i) => {
      return `<button type="button" class="bubble b${i}" data-key="${esc(letter)}" aria-label="${esc(letter)}">${esc(letter)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p><div class="pond">${balls}</div>`;
  },

  view_feed(step) {
    const cards = this.choiceOrder(step).map((word) => {
      return `<button type="button" class="piece word-card" data-key="${esc(word)}">${esc(word)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="monster" data-slot="mouth" data-accept="${esc(step.answer)}">
        <div class="munch">👾</div>
        <div class="want">${PICS[step.picture] || ""}</div>
      </div>
      <div class="pieces">${cards}</div>`;
  },

  view_train(step) {
    const cars = step.letters.map((letter, index) => `<div class="car" data-slot="${index}"></div>`).join("");
    const bits = shuffled(step.bank).map((letter) => {
      return `<button type="button" class="piece" data-letter="${esc(letter)}">${esc(letter)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      ${targetButton(PICS[step.word])}
      <div class="train"><span class="engine">🚂</span>${cars}</div>
      <div class="pieces">${bits}</div>`;
  },

  view_hop(step) {
    const stones = step.letters.map((letter, index) => `<div class="stone" data-slot="${index}"></div>`).join("");
    const bits = shuffled(step.letters.slice()).map((letter) => {
      return `<button type="button" class="piece" data-letter="${esc(letter)}">${esc(letter)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      ${targetButton(PICS[step.picture])}
      <div class="path">${stones}</div>
      <div class="pieces">${bits}</div>`;
  },

  view_fish(step) {
    const fish = this.choiceOrder(step).map((word, i) => {
      return `<button type="button" class="piece fish f${i}" data-key="${esc(word)}">${esc(word)}</button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="sea">
        ${fish}
        <div class="net" data-slot="net" data-accept="${esc(step.answer)}">${PICS[step.picture] || ""}</div>
      </div>`;
  },

  view_mystery(step) {
    const boxes = this.choiceOrder(step).map((word) => {
      return `<div class="gift pic-target" data-slot="${esc(word)}" data-accept="${esc(word)}">${PICS[word] || ""}</div>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <button type="button" class="piece word-card big-piece" data-key="${esc(step.answer)}">${esc(step.word)}</button>
      <div class="gifts">${boxes}</div>`;
  },

  near(el, x, y, reach) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return Math.hypot(x - cx, y - cy) < reach;
  },

  goofy() {
    const pip = document.getElementById("pip");
    if (!pip) return;
    pip.classList.remove("goofy");
    void pip.offsetWidth;
    pip.classList.add("goofy");
    setTimeout(() => pip.classList.remove("goofy"), 650);
  },

  back(piece) {
    piece.classList.remove("snapped");
    piece.classList.add("wiggle");
    this.goofy();
    setTimeout(() => piece.classList.remove("wiggle"), 400);
  },

  hitSlot(x, y, selector) {
    const under = document.elementFromPoint(x, y);
    const direct = under && under.closest(selector);
    if (direct) return direct;
    let best = null;
    let bestDistance = 120;
    document.querySelectorAll(selector).forEach((el) => {
      const rect = el.getBoundingClientRect();
      const dist = Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
      if (dist < bestDistance) {
        best = el;
        bestDistance = dist;
      }
    });
    return best;
  },

  drop(piece, event, moved) {
    const step = this.step;
    if (!step || Game.lock || !Game.ready || piece.disabled) return;
    const x = event.clientX;
    const y = event.clientY;
    if (step.game === "pizza" && step.phase !== "top") return this.dropPizza(piece, event, moved);
    if (step.game === "pizza" || step.game === "sandwich" || step.game === "sort") {
      return this.dropKitchen(piece, event, moved);
    }
    if (step.game === "train" || step.game === "hop") {
      const index = this.filled.length;
      const need = step.letters[index];
      const slot = document.querySelector('[data-slot="' + index + '"]');
      const aimed = this.hitSlot(x, y, '[data-slot="' + index + '"]');
      if (piece.dataset.letter === need && (aimed === slot || this.near(slot, x, y, 110))) {
        slot.textContent = need;
        slot.classList.add("snapped");
        piece.disabled = true;
        piece.classList.add("used");
        this.filled.push(need);
        AudioBus.playClip(soundId(need));
        if (this.filled.length === step.letters.length) {
          AudioBus.playClip("w:" + step.word);
          confetti(true);
          succeed(step, { spoken: false, clean: this.misses === 0 });
        }
        return;
      }
      this.misses += 1;
      const hint = document.querySelector('.piece[data-letter="' + need + '"]:not(.used)');
      if (hint) hint.classList.add("show-me");
      AudioBus.playClip(soundId(need));
      this.back(piece);
      return;
    }
    const mouth = this.hitSlot(x, y, "[data-accept]");
    const key = piece.dataset.key;
    if (mouth && key && key === mouth.dataset.accept && key === step.answer) {
      mouth.classList.add("snapped");
      piece.classList.add("used");
      if (step.game === "mystery") {
        mouth.textContent = PICS[step.answer] || "🌟";
      }
      succeed(step, { spoken: false, clean: true });
      return;
    }
    if (step.game === "mystery") {
      const gift = this.hitSlot(x, y, ".gift");
      if (gift && gift.dataset.slot === step.answer) {
        gift.textContent = PICS[step.answer] || "🌟";
        gift.classList.add("snapped");
        succeed(step, { spoken: false, clean: true });
        return;
      }
    }
    this.back(piece);
  },

  cheerFriend() {
    const step = this.step;
    const pal = document.querySelector('.pal[data-key="' + step.friend + '"]');
    if (pal) {
      pal.classList.add("happy");
      const hearts = document.createElement("i");
      hearts.className = "hearts";
      hearts.textContent = "♥ ♥";
      pal.appendChild(hearts);
    }
    AudioBus.pop();
    confetti(false);
    const last = Game.index >= Game.steps.length - 1;
    this.finishPizza(last ? "Everyone is full. Great job!" : "Yum yum!");
  },

  finishPizza(extra) {
    if (this.busy || !this.step) return;
    this.busy = true;
    const said = extra ? AudioBus.speak(extra) : Promise.resolve();
    Promise.resolve(said).then(() => {
      if (!this.step) return;
      succeed(this.step, { spoken: false, clean: this.misses === 0 });
    });
  },

  paintLayer(name) {
    const layer = document.querySelector("." + name);
    if (layer) layer.classList.add("spread");
  },

  pizzaTap(button) {
    const step = this.step;
    if (!step || step.game !== "pizza" || Game.lock || !Game.ready || this.busy) return;
    const act = button.dataset.act;
    if (act === "sound") {
      if (button.dataset.key === step.answer) {
        AudioBus.playClip(soundId(step.answer));
        button.classList.add("popped");
        this.finishPizza();
        return;
      }
      this.misses += 1;
      button.classList.add("wiggle");
      AudioBus.playClip(soundId(step.answer));
      this.goofy();
      return;
    }
    if (act === "power") {
      const oven = document.querySelector(".oven-svg");
      if (oven) oven.classList.add("on");
      this.finishPizza();
      return;
    }
    if (act === "heat") return this.finishPizza("Hot hot!");
    if (act === "timer") return this.startBake();
    if (act === "slice") {
      const pie = document.querySelector(".pie-svg");
      if (pie) pie.classList.add("sliced");
      this.finishPizza();
      return;
    }
    if (act === "feed") {
      if (button.dataset.key !== step.friend && !button.classList.contains("slice-bit")) {
        this.misses += 1;
        button.classList.add("wiggle");
        this.goofy();
        return;
      }
      this.cheerFriend();
      return;
    }
    if (act === "dough" || act === "sauce" || act === "cheese" || act === "in" || act === "out") {
      this.finishPizza();
    }
  },

  startBake() {
    if (this.busy) return;
    this.busy = true;
    const scene = document.querySelector(".oven-scene");
    if (scene) scene.classList.add("baking");
    let left = 3;
    const tick = () => {
      const count = document.getElementById("count");
      if (!count || !this.step || this.step.phase !== "timer") return;
      if (left < 1) {
        count.textContent = "";
        AudioBus.speak("Ding! It is done.");
        confetti(true);
        succeed(this.step, { spoken: false, clean: this.misses === 0 });
        return;
      }
      count.textContent = String(left);
      left -= 1;
      this.bakeTimer = setTimeout(tick, 650);
    };
    tick();
  },

  dropPizza(piece, event, moved) {
    const step = this.step;
    if (!step || this.busy) return;
    const act = piece.dataset.act || step.phase;
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const pan = document.querySelector(".pan, .oven, .hot-zone, .pals");
    const onTarget = under && (under.closest(".pan") || under.closest(".oven") || under.closest(".hot-zone") || under.closest(".pal"));
    if (step.phase === "feed") {
      const pal = under && under.closest(".pal");
      if ((pal && pal.dataset.key === step.friend) || !moved) {
        this.cheerFriend();
        return;
      }
      if (pal) {
        this.misses += 1;
        pal.classList.add("wiggle");
        this.goofy();
      }
      this.back(piece);
      return;
    }
    if (step.phase === "heat" && (onTarget || !moved || (pan && this.near(document.querySelector(".hot-zone"), event.clientX, event.clientY, 90)))) {
      return this.finishPizza("Hot hot!");
    }
    if (!moved || onTarget || (pan && this.near(pan, event.clientX, event.clientY, 140))) {
      if (step.phase === "sauce" || step.phase === "cheese") this.paintLayer(step.phase === "sauce" ? "sauce-layer" : "cheese-layer");
      this.finishPizza();
      return;
    }
    this.back(piece);
  },

  dropKitchen(piece, event, moved) {
    const step = this.step;
    if (this.busy) return;
    const key = piece.dataset.key;
    if (step.game === "sort") {
      const under = document.elementFromPoint(event.clientX, event.clientY);
      const box = under && under.closest(".sort-box");
      if (box && key === step.answer && box.dataset.accept === step.box) return this.landKitchen(piece, step);
      if (moved) {
        this.misses += 1;
        if (box) box.classList.add("wiggle");
        this.back(piece);
      }
      return;
    }
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const board = document.querySelector(".maker");
    const maker = under && under.closest(".maker");
    const close = board && this.near(board, event.clientX, event.clientY, 120);
    if (key === step.answer && (maker || close || !moved)) return this.landKitchen(piece, step);
    if (key !== step.answer) {
      this.misses += 1;
      this.back(piece);
      return;
    }
    if (moved) this.back(piece);
  },

  landKitchen(piece, step) {
    if (this.busy) return;
    this.busy = true;
    piece.disabled = true;
    piece.classList.add("morph");
    piece.textContent = PICS[step.answer] || "";
    const box = step.box || step.game;
    this.made = (this.made || []).concat([{ word: step.answer, box }]);
    const pile = step.game === "sort"
      ? document.querySelector('.sort-box[data-accept="' + step.box + '"] .pile')
      : document.querySelector(".maker .pile");
    if (pile) {
      const bit = document.createElement("span");
      bit.className = "topping";
      bit.textContent = PICS[step.answer] || "";
      pile.appendChild(bit);
    }
    const said = AudioBus.playClip("w:" + step.answer);
    const last = Game.index >= Game.steps.length - 1;
    const board = document.querySelector(".maker, .sort-row");
    if ((this.made || []).length === 6) confetti(false);
    const finish = () => succeed(step, { spoken: false, clean: this.misses === 0 });
    if (last && step.game !== "pizza" && board) {
      board.classList.add("bake");
      Promise.resolve(said).then(() => {
        board.classList.add("eaten");
        confetti(true);
        setTimeout(finish, 700);
      });
      return;
    }
    Promise.resolve(said).then(finish);
  },

  tapSort(button) {
    const step = this.step;
    if (!step || step.game !== "sort" || Game.lock || !Game.ready || this.busy) return;
    if (button.dataset.accept !== step.box) {
      this.misses += 1;
      button.classList.add("wiggle");
      this.goofy();
      return;
    }
    const piece = document.querySelector('.piece[data-key="' + step.answer + '"]');
    if (piece) this.landKitchen(piece, step);
  },

  armHint() {
    clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => {
      const hint = document.getElementById("hint");
      if (hint && Game.step && PlaySets.reading(Game.step.game)) hint.classList.add("show");
    }, 4500);
  },

  stopHint() {
    clearTimeout(this.hintTimer);
  },

  sayHint() {
    const step = this.step;
    if (!step || !this.reading(step.game)) return;
    const word = step.game === "reader" ? step.queue[this.cursor] : step.answer;
    if (!word) return;
    if (step.phase === "sound") AudioBus.playClip(soundId(word));
    else AudioBus.playClip("w:" + word);
  },

  popReader(button) {
    const step = this.step;
    if (!step || Game.lock || !Game.ready) return;
    const want = step.queue[this.cursor];
    if (button.dataset.key !== want) {
      button.classList.add("away");
      this.goofy();
      setTimeout(() => button.classList.remove("away"), 700);
      return;
    }
    button.classList.add("popped");
    AudioBus.pop();
    this.combo = (this.combo || 0) + 1;
    const streak = document.getElementById("streak");
    if (streak) {
      streak.textContent = this.combo > 1 ? this.combo + " ✨" : "";
      streak.classList.toggle("on", this.combo > 1);
    }
    const track = document.querySelectorAll(".track i");
    this.cursor += 1;
    const mark = (step.doneWords || 0) + this.cursor;
    track.forEach((pip, index) => pip.classList.toggle("on", index < mark));
    document.querySelectorAll(".queue-word").forEach((el, index) => {
      el.classList.toggle("now", index === this.cursor);
      el.classList.toggle("done", index < this.cursor);
    });
    const hint = document.getElementById("hint");
    if (hint) hint.classList.remove("show");
    if (mark === 6) confetti(true);
    const finished = this.cursor >= step.queue.length;
    const finale = mark >= step.totalWords;
    if (finale) {
      const tank = document.querySelector(".tank");
      if (tank) tank.classList.add("finale");
      confetti(true);
    }
    const said = AudioBus.playClip("w:" + want);
    if (finished) {
      Promise.resolve(said).then(() => succeed(step, { spoken: false, clean: true }));
      return;
    }
    this.armHint();
  },

  tap(button) {
    const step = this.step;
    if (!step || Game.lock || !Game.ready) return;
    if (step.game === "reader") return this.popReader(button);
    if (button.dataset.key === step.answer) {
      button.classList.add("popped");
      confetti(false);
      succeed(step, { spoken: false, clean: this.misses === 0 });
      return;
    }
    this.misses += 1;
    button.classList.add("wiggle");
    document.querySelectorAll(".balloon, .bubble").forEach((el) => {
      el.classList.toggle("show-me", el.dataset.key === step.answer);
    });
    if (step.clips && step.clips[0]) AudioBus.playClip(step.clips[0]);
    this.goofy();
    if (this.misses >= 2) {
      const good = document.querySelector('.balloon[data-key="' + step.answer + '"], .bubble[data-key="' + step.answer + '"]');
      if (good) good.classList.add("popped");
      succeed(step, { spoken: false, clean: false });
    }
  },
};
