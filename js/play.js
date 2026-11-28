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
    ],
    bubble: [
      { speech: "Catch the bubble with this sound.", clips: ["t"], answer: "t", options: ["t", "p", "d"] },
      { speech: "Catch the bubble with this sound.", clips: ["e"], answer: "e", options: ["e", "a", "i"] },
      { speech: "Catch the bubble with this sound.", clips: ["h"], answer: "h", options: ["h", "n", "r"] },
      { speech: "Catch the bubble with this sound.", clips: ["d"], answer: "d", options: ["d", "t", "p"] },
    ],
    feed: [
      { speech: "Feed the monster this word.", clips: ["w:cat"], answer: "cat", options: ["cat", "cap", "can"], picture: "cat" },
      { speech: "Feed the monster this word.", clips: ["w:hen"], answer: "hen", options: ["hen", "hat", "pen"], picture: "hen" },
      { speech: "Feed the monster this word.", clips: ["w:sat"], answer: "sat", options: ["sat", "sit", "mat"], picture: "sat" },
      { speech: "Feed the monster this word.", clips: ["w:map"], answer: "map", options: ["map", "mat", "mad"], picture: "map" },
    ],
    train: [
      { speech: "Build the word on the train.", clips: ["w:mat"], word: "mat", letters: ["m", "a", "t"], bank: ["m", "s", "a", "p", "t"] },
      { speech: "Build the word on the train.", clips: ["w:hen"], word: "hen", letters: ["h", "e", "n"], bank: ["n", "h", "a", "e", "t"] },
      { speech: "Build the word on the train.", clips: ["w:cap"], word: "cap", letters: ["c", "a", "p"], bank: ["p", "t", "c", "a", "i"] },
      { speech: "Build the word on the train.", clips: ["w:red"], word: "red", letters: ["r", "e", "d"], bank: ["d", "e", "a", "r", "n"] },
    ],
    hop: [
      { speech: "Listen. Now drag the sounds.", word: "sat", letters: ["s", "a", "t"], picture: "sat", clips: ["w:sat"] },
      { speech: "Listen. Now drag the sounds.", word: "pin", letters: ["p", "i", "n"], picture: "pin", clips: ["w:pin"] },
      { speech: "Listen. Now drag the sounds.", word: "hen", letters: ["h", "e", "n"], picture: "hen", clips: ["w:hen"] },
      { speech: "Listen. Now drag the sounds.", word: "map", letters: ["m", "a", "p"], picture: "map", clips: ["w:map"] },
    ],
    fish: [
      { speech: "Catch the word that matches.", clips: ["w:rat"], answer: "rat", options: ["rat", "hat", "ran"], picture: "rat" },
      { speech: "Catch the word that matches.", clips: ["w:hit"], answer: "hit", options: ["hit", "hat", "sit"], picture: "hit" },
      { speech: "Catch the word that matches.", clips: ["w:sip"], answer: "sip", options: ["sip", "sit", "sat"], picture: "sip" },
      { speech: "Catch the word that matches.", answer: "dad", options: ["dad", "sad", "mad"], picture: "dad", clips: ["w:dad"] },
    ],
    mystery: [
      { speech: "This word matches one picture.", word: "cat", letters: ["c", "a", "t"], answer: "cat", options: ["cat", "cap", "can"], clips: ["w:cat"] },
      { speech: "This word matches one picture.", word: "map", letters: ["m", "a", "p"], answer: "map", options: ["map", "mat", "mad"], clips: ["w:map"] },
      { speech: "This word matches one picture.", word: "hen", letters: ["h", "e", "n"], answer: "hen", options: ["hen", "hat", "pen"], clips: ["w:hen"] },
      { speech: "This word matches one picture.", word: "hat", letters: ["h", "a", "t"], answer: "hat", options: ["hat", "hit", "rat"], clips: ["w:hat"] },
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
    return ["cat", "hat", "ham", "pin", "pen", "map", "can", "hen", "rat", "cap", "pan", "sip", "tin", "mat", "tap", "nap"];
  },

  friends() {
    return [
      { id: "pat", name: "Pat", animal: "horse" },
      { id: "sam", name: "Sam", animal: "teddy" },
      { id: "cap", name: "Cap", animal: "pony" },
      { id: "ham", name: "Ham", animal: "unicorn" },
      { id: "rat", name: "Rat", animal: "robot" },
      { id: "ram", name: "Ram", animal: "bunny" },
      { id: "kid", name: "Kid", animal: "puppy" },
      { id: "dad", name: "Dad", animal: "dino" },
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
        const foils = "satpinmehdr".split("").filter((letter) => letter !== first && letter !== skip[first]);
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
    Deal.rounds(pals.map((friend) => ({ answer: friend.id, friend })), 4).forEach((item) => {
      add("feed", "Give a slice.", {
        answer: item.answer,
        word: item.answer,
        picture: item.answer,
        friend: item.friend,
        options: pals.map((friend) => friend.id),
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
    else if (this.reading(step.game) && step.game !== "pizza") this.armHint();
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
    };
    return marks[word] || `<circle r="8" fill="#fff" opacity="0.9"/>`;
  },

  friendSVG(animal) {
    const ears = {
      horse: `<ellipse cx="18" cy="28" rx="6" ry="14" fill="#c47a3a"/><ellipse cx="54" cy="28" rx="6" ry="14" fill="#c47a3a"/>`,
      teddy: `<circle cx="16" cy="22" r="10" fill="#e0a15a"/><circle cx="56" cy="22" r="10" fill="#e0a15a"/>`,
      pony: `<ellipse cx="18" cy="26" rx="6" ry="12" fill="#f3b6c8"/><ellipse cx="54" cy="26" rx="6" ry="12" fill="#f3b6c8"/>`,
      unicorn: `<ellipse cx="18" cy="26" rx="6" ry="12" fill="#d7c6f5"/><path d="M36 8 L40 24 L32 24" fill="#ffe08a"/>`,
      robot: `<rect x="16" y="16" width="40" height="34" rx="8" fill="#7ec8c3"/><circle cx="30" cy="32" r="4" fill="#17343a"/><circle cx="44" cy="32" r="4" fill="#17343a"/>`,
      bunny: `<ellipse cx="22" cy="16" rx="6" ry="16" fill="#f7e7ea"/><ellipse cx="50" cy="16" rx="6" ry="16" fill="#f7e7ea"/>`,
      puppy: `<ellipse cx="16" cy="28" rx="8" ry="12" fill="#e7b56a"/><ellipse cx="56" cy="28" rx="8" ry="12" fill="#e7b56a"/>`,
      dino: `<circle cx="22" cy="20" r="6" fill="#7dbe7a"/><circle cx="34" cy="14" r="5" fill="#7dbe7a"/><circle cx="46" cy="16" r="5" fill="#7dbe7a"/>`,
    };
    const body = animal === "robot"
      ? `<rect x="18" y="28" width="36" height="30" rx="8" fill="#9ad7d2"/>`
      : `<ellipse cx="36" cy="46" rx="22" ry="18" fill="${animal === "pony" ? "#f7c5d4" : animal === "unicorn" ? "#efe4ff" : animal === "bunny" ? "#fff5f7" : animal === "puppy" ? "#f0c48a" : animal === "dino" ? "#8dcc8a" : animal === "horse" ? "#d8924e" : "#f0b56a"}"/>`;
    return `<svg class="pal-svg" viewBox="0 0 72 72" aria-hidden="true">${ears[animal] || ""}${body}<circle cx="30" cy="44" r="1.6" fill="#3d2b24"/><circle cx="42" cy="44" r="1.6" fill="#3d2b24"/><path d="M32 50 Q36 54 40 50" stroke="#3d2b24" fill="none" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  },

  ovenSVG(on) {
    return `<svg class="oven-svg${on ? " on" : ""}" viewBox="0 0 280 220" aria-hidden="true">
      <rect x="30" y="24" width="220" height="176" rx="28" fill="#f7efe6"/>
      <rect x="48" y="44" width="184" height="110" rx="16" fill="${on ? "#ffb35c" : "#243044"}"/>
      <rect x="70" y="168" width="140" height="14" rx="7" fill="#e7d3bf"/>
      <circle cx="226" cy="78" r="8" fill="${on ? "#7dce6a" : "#c9b8a6"}"/>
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
    const order = this.choiceOrder(step);
    const byId = {};
    this.friends().forEach((friend) => { byId[friend.id] = friend; });
    const pals = order.map((id) => {
      const friend = byId[id];
      const on = id === step.answer ? " now" : "";
      return `<button type="button" class="pizza-tap pal${on}" data-act="feed" data-key="${esc(id)}" aria-label="${esc(friend.name)}">${this.friendSVG(friend.animal)}<span>${esc(friend.name)}</span></button>`;
    }).join("");
    return `<p class="prompt" id="prompt">${esc(step.speech)}</p>
      <div class="word-queue"><span class="queue-word now">${esc(byId[step.answer].name)}</span><button type="button" id="hint" class="hint" aria-label="Hear the word">🔊</button></div>
      <div class="pizza-world share" data-phase="feed">
        <button type="button" class="piece slice-bit" data-act="feed" data-key="${esc(step.answer)}" aria-label="A slice">${this.pieSVG(state)}</button>
        <div class="pals">${pals}</div>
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
      if (button.dataset.key !== step.answer && !button.classList.contains("slice-bit")) {
        this.misses += 1;
        button.classList.add("wiggle");
        this.goofy();
        return;
      }
      const pal = document.querySelector('.pal[data-key="' + step.answer + '"]');
      if (pal) pal.classList.add("happy");
      confetti(false);
      this.finishPizza();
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
      if ((pal && pal.dataset.key === step.answer) || !moved) {
        if (pal) pal.classList.add("happy");
        confetti(false);
        this.finishPizza();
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
