// Paper Crane for the Moon — pure game logic (no DOM).
// A point-and-click barter adventure: trade a paper crane up, stall by stall,
// until the Moonkeeper trades you the moon. Six scenes, 36 hotspots,
// 12 inventory treasures, 3 endings. Every rule lives here so the same code
// runs in the browser and in the Node playthrough test.

export const GAME_TITLE = "Paper Crane for the Moon";
export const GAME_SUBTITLE = "Trade a paper crane for the moon: 6 stalls, 36 hotspots, 12 treasures, 3 endings";

// ---------------------------------------------------------------- items
export const ITEMS = {
  crane:    { name: "Paper Crane",     blurb: "Folded from a bus ticket. It smells faintly of rain." },
  tea:      { name: "Moonlight Tea",   blurb: "A tin of tea that glows pale blue when the lid opens." },
  kite:     { name: "Phoenix Kite",    blurb: "Red and gold, with a tail longer than you are tall." },
  mask:     { name: "Fox Mask",        blurb: "Painted white and rust-red, with a sly little smile." },
  flute:    { name: "Silver Flute",    blurb: "Cold as river water. It hums when the moon is near." },
  moon:     { name: "The Moon",        blurb: "Small enough to hold. Warm as a fresh rice ball." },
  coin:     { name: "Copper Coin",     blurb: "One copper coin, green at the edges, lucky side up." },
  riceball: { name: "Sweet Rice Ball", blurb: "Sesame and sugar, still warm from the cart." },
  ribbon:   { name: "Red Ribbon",      blurb: "A long red ribbon, soft from a cat's naps." },
  fireflies:{ name: "Firefly Jar",     blurb: "A jar of fireflies, blinking like slow stars." },
  button:   { name: "Jade Button",     blurb: "A pale green button, carved with a tiny crescent." },
  boat:     { name: "Paper Boat",      blurb: "Folded from a festival flyer. It floats true." },
};

export const CHAIN = ["crane", "tea", "kite", "mask", "flute", "moon"];

// ---------------------------------------------------------------- scenes
// Hotspot coordinates are percents across the 1280x720 scene.
export const SCENES = {
  gate: {
    name: "Market Gate",
    tag: "The night market wakes up.",
    hotspots: [
      { id: "gatekeeper", label: "Old Gatekeeper Bao", x: 20, y: 58, kind: "npc", npc: "bao" },
      { id: "notice", label: "Festival Notice Board", x: 80, y: 42, kind: "take", item: "boat", once: "boatTaken",
        takeText: "You peel a spare flyer off the board and fold it into a neat paper boat.",
        doneText: "The board lists tonight's stalls: tea, kites, masks, music — and, at the far end, the jade pond." },
      { id: "pond", label: "Wishing Pond", x: 50, y: 84, kind: "pond" },
      { id: "cat", label: "Stray Cat", x: 32, y: 86, kind: "cat" },
      { id: "arch", label: "Lantern Arch", x: 50, y: 16, kind: "examine",
        text: "A hundred red lanterns sway over the gate, each one painted with a different moon: full, half, thin as a nail clipping." },
      { id: "cart", label: "Rice-Ball Cart", x: 86, y: 68, kind: "cart" },
    ],
  },
  tea: {
    name: "Tea Stall",
    tag: "Steam, osmanthus, and a hundred paper cranes.",
    hotspots: [
      { id: "mei", label: "Tea Lady Mei", x: 30, y: 58, kind: "npc", npc: "mei" },
      { id: "table", label: "Tea Table", x: 55, y: 72, kind: "take", item: "button", once: "buttonTaken",
        takeText: "Under a loose floorboard by the table leg: a pale green button, carved with a tiny crescent. Someone lost it long ago.",
        doneText: "The table is scrubbed clean. The kettle ticks as it cools." },
      { id: "jars", label: "Tea Jars", x: 75, y: 45, kind: "examine",
        text: "Jars labelled in a careful hand: osmanthus, jasmine, smoked plum — and one unlabelled jar that glows faintly blue." },
      { id: "kettle", label: "Steaming Kettle", x: 45, y: 52, kind: "examine",
        text: "The kettle sings a low note. The steam smells of osmanthus and rain." },
      { id: "lantern", label: "Paper Lantern", x: 15, y: 25, kind: "examine",
        text: "A round paper lantern, warm as a small sun. Moths circle it like slow planets." },
      { id: "cranes", label: "Crane Collection", x: 85, y: 30, kind: "examine",
        text: "Hundreds of paper cranes hang from the stall roof on red thread, turning slowly. Every one of them was folded by a traveller." },
    ],
  },
  kites: {
    name: "Kite Stall",
    tag: "The sky here is full of paper wings.",
    hotspots: [
      { id: "bo", label: "Kite-maker Bo", x: 25, y: 60, kind: "npc", npc: "bo" },
      { id: "display", label: "Phoenix Kite Display", x: 60, y: 25, kind: "examine",
        text: "A phoenix kite hangs against the dusk, red and gold, its tail longer than you are tall. It looks ready to fly off the stall on its own." },
      { id: "bench", label: "Workbench", x: 50, y: 75, kind: "examine",
        text: "Bamboo spars, rice paper, a pot of glue, and a half-finished swallow. Bo builds every kite by hand, and it shows." },
      { id: "sock", label: "Wind Sock", x: 88, y: 20, kind: "examine",
        text: "The wind sock points up the hill, toward the jade pond. Good flying weather — if you had a kite." },
      { id: "spool", label: "String Spool", x: 70, y: 70, kind: "examine",
        text: "A spool of kite string, wound tight as a secret. Bo's string never snaps; he says the wind respects good knots." },
      { id: "dog", label: "Sleeping Dog", x: 40, y: 88, kind: "dog" },
    ],
  },
  masks: {
    name: "Mask Stall",
    tag: "A wall of painted faces, all of them smiling.",
    hotspots: [
      { id: "yun", label: "Mask-maker Yun", x: 30, y: 58, kind: "npc", npc: "yun" },
      { id: "yu", label: "Xiao Yu", x: 55, y: 70, kind: "npc", npc: "yu" },
      { id: "wall", label: "Mask Wall", x: 70, y: 35, kind: "examine",
        text: "Foxes, tigers, opera generals, one very smug rabbit. The fox mask in the middle is painted white and rust-red, with a sly little smile." },
      { id: "paints", label: "Paint Pots", x: 85, y: 65, kind: "examine",
        text: "Pots of paint in every festival colour. Yun's brushes are worn to nubs — she paints a hundred masks a night and never repeats a face." },
      { id: "mirror", label: "Cracked Mirror", x: 12, y: 45, kind: "mirror" },
      { id: "scraps", label: "Paper Scraps", x: 45, y: 88, kind: "examine",
        text: "A basket of paper scraps, all folded once and abandoned. Someone here has been trying to fold a crane and failing." },
    ],
  },
  river: {
    name: "Riverside",
    tag: "The river carries the moon's reflection home.",
    hotspots: [
      { id: "shen", label: "Musician Shen", x: 28, y: 58, kind: "npc", npc: "shen" },
      { id: "ferryman", label: "Ferryman Old Du", x: 72, y: 66, kind: "npc", npc: "du" },
      { id: "fireflies", label: "Firefly Bush", x: 88, y: 45, kind: "fireflies" },
      { id: "drum", label: "Festival Drum", x: 50, y: 72, kind: "examine",
        text: "A festival drum as wide as a cartwheel. You tap it once: the sound rolls down the river like a stone skipping." },
      { id: "river", label: "The River", x: 50, y: 88, kind: "examine",
        text: "The river runs black and silver. Somewhere upstream, the moon is missing from the sky — but its reflection still shivers here." },
      { id: "lanternboat", label: "Lantern Boat", x: 15, y: 85, kind: "examine",
        text: "A little paper boat with a lantern in it drifts past, carrying someone's wish downstream. You wonder whose." },
    ],
  },
  moon: {
    name: "Moon Pond",
    tag: "The jade pond holds the moon like a secret.",
    hotspots: [
      { id: "keeper", label: "The Moonkeeper", x: 30, y: 56, kind: "npc", npc: "keeper" },
      { id: "moonpond", label: "The Moon in the Pond", x: 62, y: 78, kind: "examine",
        text: "The moon lies in the jade pond, small and bright and warm as a fresh rice ball. It ripples when you breathe on it." },
      { id: "willow", label: "Silver Willow", x: 85, y: 35, kind: "examine",
        text: "A silver willow trails its branches in the pond. Its leaves chime faintly, like wind through small bells." },
      { id: "stonelantern", label: "Stone Lantern", x: 12, y: 70, kind: "examine",
        text: "A mossy stone lantern, unlit for a hundred years. It waits, patient as a mountain, for the moon to come home." },
      { id: "buttonbox", label: "Button Box", x: 45, y: 82, kind: "examine",
        text: "A small wooden box beside the pond, full of buttons — wood, bone, brass. One slot is empty, button-shaped, pale green." },
      { id: "sky", label: "The Empty Sky", x: 50, y: 15, kind: "examine",
        text: "The sky above the pond is missing its moon. The stars look embarrassed about it." },
    ],
  },
};

export const SCENE_ORDER = ["gate", "tea", "kites", "masks", "river", "moon"];
export const ALL_HOTSPOTS = SCENE_ORDER.flatMap((s) => SCENES[s].hotspots.map((h) => ({ ...h, scene: s })));

// ---------------------------------------------------------------- state
export function createGame() {
  return {
    scene: "gate",
    inv: ["crane"],
    flags: {},
    selected: null,
    dlg: null,
    line: "Festival night. You came to the night market with one thing: a paper crane folded from a bus ticket. The moon has gone missing from the sky — and the Moonkeeper at the jade pond will trade it for a song.",
    ending: null,
    moves: 0,
  };
}

export function hasItem(state, item) { return state.inv.includes(item); }
function giveItem(state, item) { if (!hasItem(state, item)) state.inv.push(item); }
function takeItem(state, item) { state.inv = state.inv.filter((i) => i !== item); }
function say(state, text) { state.line = text; state.moves += 1; }
export function hotspotById(id) { return ALL_HOTSPOTS.find((h) => h.id === id) || null; }

// ---------------------------------------------------------------- dialogue
// Each NPC's talk is a small tree. Nodes are chosen by the player's flags,
// so every NPC remembers what you did — trade with them once and their
// greeting changes forever.
function tradeChoice(state, npc, want, give, flag, doneNode) {
  return {
    label: `Offer the ${ITEMS[want].name}`,
    when: () => hasItem(state, want) && !state.flags[flag],
    run: () => {
      takeItem(state, want);
      giveItem(state, give);
      state.flags[flag] = true;
      say(state, `Done — the ${ITEMS[want].name} changes hands, and the ${ITEMS[give].name} is yours.`);
      state.dlg = { npc, node: doneNode };
    },
  };
}

const DIALOGUES = {
  bao: (state) => {
    if (state.flags.metBao) {
      return { speaker: "Old Gatekeeper Bao", text: "Back again, little crane-folder? The market is yours tonight. Tea, kites, masks, music — and the jade pond at the far end, where the moon waits.",
        choices: [
          { label: "Any advice for a trader?", run: () => { say(state, "Bao: \"Every stallkeeper wants something they cannot buy. Listen first, then trade. And mind the cat — she collects ribbons.\""); state.dlg = null; } },
          { label: "Goodbye for now.", run: () => { state.dlg = null; } },
        ] };
    }
    return { speaker: "Old Gatekeeper Bao", text: "Well now. A paper crane, folded from a bus ticket — that's a traveller's luck, that is. You know the moon's gone missing? Fell right out of the sky and into the jade pond. The Moonkeeper will trade it — but only for a song.",
      choices: [
        { label: "A song? I don't have a song.", run: () => { say(state, "Bao: \"Then trade for one. That's what the market is for, child. A crane for tea, tea for a kite, and on up. The market remembers every fair trade.\""); state.flags.metBao = true; state.dlg = null; } },
        { label: "Where do I start?", run: () => { say(state, "Bao: \"Mei at the tea stall collects cranes — her husband folded them. Start there. And mind the cat — she collects ribbons.\""); state.flags.metBao = true; state.dlg = null; } },
      ] };
  },

  mei: (state) => {
    if (state.flags.teaTraded) {
      return { speaker: "Tea Lady Mei", text: "Your crane hangs with the others now, turning in the steam. My husband folded a thousand of them before he went. Yours is the straightest. Drink your tea while it still glows.",
        choices: [
          { label: "Thank you, Mei.", run: () => { state.dlg = null; } },
          { label: "Who folded the others?", run: () => { say(state, "Mei: \"Travellers, every one. A crane is a promise that you'll come back. So far, most of them have.\""); state.dlg = null; } },
        ] };
    }
    return { speaker: "Tea Lady Mei", text: "Oh — a paper crane! My husband folded cranes, before he went up the hill for good. I keep every one a traveller brings me. That tin of moonlight tea is the last of the season... and I would trade it for your crane, if you're willing.",
      choices: [
        tradeChoice(state, "mei", "crane", "tea", "teaTraded", "mei_done"),
        { label: "Not yet — I'll keep my crane.", run: () => { say(state, "Mei: \"Of course, dear. A crane is a promise. Come back when the promise is ready to fly.\""); state.dlg = null; } },
      ] };
  },

  bo: (state) => {
    if (state.flags.kiteTraded) {
      return { speaker: "Kite-maker Bo", text: "That tea! My throat was sandpaper from shouting all day. The phoenix kite flies straight because of you — I tied the tail myself, and the wind respects good knots.",
        choices: [
          { label: "Fly it high, Bo.", run: () => { state.dlg = null; } },
          { label: "Why do you shout all day?", run: () => { say(state, "Bo: \"Kites don't sell themselves, and the wind doesn't wait. But today the wind waited — for tea.\""); state.dlg = null; } },
        ] };
    }
    return { speaker: "Kite-maker Bo", text: "PHOENIX KITES! Finest in the market! ...Sorry. Shouting all day. My throat's gone dry as old paper. That tin of yours smells like moonlight and osmanthus. I'd trade you the phoenix kite for it — fair and square.",
      choices: [
        tradeChoice(state, "bo", "tea", "kite", "kiteTraded", "bo_done"),
        { label: "Not yet.", run: () => { say(state, "Bo: \"Fair enough! But if that tea gets cold, the kite stays. A dry throat is a patient throat, mostly.\""); state.dlg = null; } },
      ] };
  },

  yun: (state) => {
    if (state.flags.maskTraded) {
      return { speaker: "Mask-maker Yun", text: "Xiao Yu flew her kite until the string ran out — she's asleep behind the stall now, smiling. The fox mask suits you. Wear it to the parade and the whole market will think you're somebody else.",
        choices: [
          { label: "Thank you, Yun.", run: () => { state.dlg = null; } },
          { label: "How is Xiao Yu?", run: () => { say(state, "Yun: \"Dreaming of phoenixes, probably. You gave her the sky back, child. That's no small trade.\""); state.dlg = null; } },
        ] };
    }
    return { speaker: "Mask-maker Yun", text: "A phoenix kite! My Xiao Yu's kite blew away this morning — over the river, gone like a wish. She's been crying behind the stall all day. Trade me that kite and the fox mask is yours. It fits a trader.",
      choices: [
        tradeChoice(state, "yun", "kite", "mask", "maskTraded", "yun_done"),
        { label: "Not yet.", run: () => { say(state, "Yun: \"I understand. A kite is a hard thing to give up. But a grandmother's promise is harder.\""); state.dlg = null; } },
      ] };
  },

  yu: (state) => {
    if (state.flags.maskTraded) {
      return { speaker: "Xiao Yu", text: "My kite! It went so high the clouds waved at it! Grandma says you're the nicest trader in the market. When I grow up I'm going to trade for the moon too.",
        choices: [ { label: "You already know how.", run: () => { state.dlg = null; } } ] };
    }
    return { speaker: "Xiao Yu", text: "My kite blew away. It went over the river and the wind took it and Grandma says kites come back but mine hasn't yet. Do you have a kite? A real one, with a tail?",
      choices: [
        { label: "Ask Grandma about the fox mask.", run: () => { say(state, "Xiao Yu: \"Grandma's fox mask is the best one. She says it fits a trader. If you had a kite, she'd trade it, I bet.\""); state.dlg = null; } },
        { label: "I'll find your kite.", run: () => { say(state, "Xiao Yu: \"Really? You'd do that? The wind took it over the river, toward the music stall...\""); state.dlg = null; } },
      ] };
  },

  shen: (state) => {
    if (state.flags.fluteTraded) {
      return { speaker: "Musician Shen", text: "The parade will march tonight, and I will march at its head in the fox mask — the crowd will think the fox itself came to play. Your flute is already humming. It knows the moon is near.",
        choices: [
          { label: "Play something for the road.", run: () => { say(state, "Shen lifts the drumstick and taps a rhythm like rain on a roof. Somewhere up the hill, the Moonkeeper is listening."); state.dlg = null; } },
          { label: "Goodbye, Shen.", run: () => { state.dlg = null; } },
        ] };
    }
    return { speaker: "Musician Shen", text: "Ah, the fox mask! My parade mask cracked clean in half this morning — a hundred years of parades, and it picks tonight to break. Trade me that mask and the silver flute is yours. It was carved for moonlight, not for a shelf.",
      choices: [
        tradeChoice(state, "shen", "mask", "flute", "fluteTraded", "shen_done"),
        { label: "Not yet.", run: () => { say(state, "Shen: \"The parade marches either way. But a fox at its head would make the drums sound twice as loud.\""); state.dlg = null; } },
      ] };
  },

  du: (state) => {
    if (state.flags.duMet && !hasItem(state, "flute")) {
      return { speaker: "Ferryman Old Du", text: "The river's quiet tonight. My boat is ready whenever your feet are tired, little trader. The moon will still be there tomorrow — probably.",
        choices: [ { label: "Not tonight, Du.", run: () => { state.dlg = null; } } ] };
    }
    if (hasItem(state, "flute")) {
      return { speaker: "Ferryman Old Du", text: "A silver flute... I used to play one, before the river took my wind. Give me that flute and I'll ferry you home tonight, past the sleeping villages, under whatever's left of the moon. Or keep it, and go on up the hill. Your call, trader.",
        choices: [
          { label: "Give him the flute — take me home.", run: () => {
              takeItem(state, "flute");
              state.ending = { id: "home", title: "Ending 3 — The Long Way Home",
                text: "Old Du plays the silver flute as the boat slips downstream, and the river carries the tune from village to village. You go home with empty hands and a full heart. The moon stays in its pond — but all the way home, its reflection travels with you, silver on black water." };
              say(state, "The boat pushes off. Behind you, the market glows; ahead, the road home.");
              state.dlg = null;
            } },
          { label: "Keep the flute — the hill is calling.", run: () => { say(state, "Du: \"Then go, and play it loud. The Moonkeeper has waited a hundred years for a song.\""); state.flags.duMet = true; state.dlg = null; } },
        ] };
    }
    return { speaker: "Ferryman Old Du", text: "Evening, trader. My boat goes where the river goes, which is mostly home. If your feet get tired of the market, come find me. The fare is a song — I don't take coin.",
      choices: [
        { label: "A song? I don't have one yet.", run: () => { say(state, "Du: \"Then go find one. The market is full of them, if you trade fair.\""); state.flags.duMet = true; state.dlg = null; } },
        { label: "Goodbye, Du.", run: () => { state.flags.duMet = true; state.dlg = null; } },
      ] };
  },

  keeper: (state) => {
    if (state.ending) return { speaker: "The Moonkeeper", text: "It is done.", choices: [ { label: "…", run: () => { state.dlg = null; } } ] };
    const choices = [];
    if (hasItem(state, "button") && !state.flags.keeperTrust) {
      choices.push({ label: "Return her lost jade button.", run: () => {
        takeItem(state, "button");
        state.flags.keeperTrust = true;
        say(state, "Lumen: \"My button! A hundred years I looked for it. You found what the whole market could not. Ask me anything, little trader — I owe you a kindness.\"");
        state.dlg = { npc: "keeper", node: "keeper_trust" };
      } });
    }
    if (hasItem(state, "flute")) {
      choices.push({ label: "Play the silver flute for the moon.", run: () => {
        takeItem(state, "flute");
        giveItem(state, "moon");
        state.ending = { id: "moon", title: "Ending 1 — The Moon Comes Home",
          text: "You play, and the moon rises out of the pond like a slow sunrise. Lumen laughs for the first time in a hundred years, and you lift the moon — small, warm, bright — and hang it back in the sky, where it belongs. Lanterns flare all down the hill. The stone lantern lights itself. And every stallkeeper in the market looks up at once and cheers your name." };
        say(state, "The moon is yours — and the whole sky is waiting.");
        state.dlg = null;
      } });
    }
    if (state.flags.keeperTrust && hasItem(state, "fireflies") && hasItem(state, "riceball")) {
      choices.push({ label: "Offer a festival of lights instead.", run: () => {
        takeItem(state, "fireflies");
        takeItem(state, "riceball");
        state.ending = { id: "lantern", title: "Ending 2 — Lantern of Fireflies",
          text: "You open the jar, and the fireflies rise like slow stars. You set out the sweet rice ball, still warm. Lumen watches the lights gather over the pond and smiles. \"The moon can stay,\" she says, \"if the night is lit by kinder hands.\" She presses a lantern into your hands — a moonbeam, folded small. The market glows all night, and no one misses the moon at all." };
        say(state, "The fireflies rise. The pond glows. The night is lit.");
        state.dlg = null;
      } });
    }
    if (choices.length === 0) {
      if (state.flags.keeperTrust) {
        return { speaker: "The Moonkeeper", text: "You have my trust, little trader. Bring me a song — a silver flute would do — or bring me lights enough to shame the moon, and we will talk of trades.",
          choices: [ { label: "I'll be back.", run: () => { state.dlg = null; } } ] };
      }
      return { speaker: "The Moonkeeper", text: "I am Lumen, keeper of the moon. It fell from the sky and into my pond, and there it will stay until someone plays it a song worth rising for. A silver flute would do. Strangers bring me songs; friends bring me what I have lost.",
        choices: [
          { label: "What have you lost?", run: () => { say(state, "Lumen: \"A jade button, pale green, carved with a crescent. A hundred years ago, by the tea stall, I think. The market forgets. I do not.\""); state.dlg = null; } },
          { label: "I'll find you a song.", run: () => { state.dlg = null; } },
        ] };
    }
    return { speaker: "The Moonkeeper", text: "So. A trader, come up the hill at last. The moon is in my pond, and I will trade it — for a song, or for lights, or for a kindness. Show me what you carry.",
      choices: [...choices, { label: "Not yet — I'll come back.", run: () => { state.dlg = null; } }] };
  },
};

// Dialogue node overrides after a trade: the "done" node shows the NPC's
// post-trade line (their memory of you), then closes.
const DONE_NODES = {
  mei_done: { speaker: "Tea Lady Mei", text: "Your crane hangs with the others now, turning in the steam. My husband folded a thousand of them before he went. Yours is the straightest.", choices: [ { label: "Thank you, Mei.", run: (s) => { s.dlg = null; } } ] },
  bo_done: { speaker: "Kite-maker Bo", text: "That tea! My throat was sandpaper from shouting all day. The phoenix kite flies straight because of you.", choices: [ { label: "Fly it high, Bo.", run: (s) => { s.dlg = null; } } ] },
  yun_done: { speaker: "Mask-maker Yun", text: "Xiao Yu flew her kite until the string ran out. You gave her the sky back, child. That's no small trade.", choices: [ { label: "Thank you, Yun.", run: (s) => { s.dlg = null; } } ] },
  shen_done: { speaker: "Musician Shen", text: "The parade will march tonight, and I will march at its head in the fox mask. Your flute is already humming. It knows the moon is near.", choices: [ { label: "Goodbye, Shen.", run: (s) => { s.dlg = null; } } ] },
  keeper_trust: { speaker: "The Moonkeeper", text: "A hundred years I looked for that button. Ask me anything, little trader — I owe you a kindness. A song would win the moon. Or lights enough to shame it.",
    choices: [
      { label: "I'll bring a song.", run: (s) => { s.dlg = null; } },
      { label: "Tell me about the lights.", run: (s) => { say(s, "Lumen: \"Lights enough to shame the moon — fireflies, and something sweet to share. Bring me both, and the moon may stay where it is.\""); s.dlg = null; } },
    ] },
};

// ---------------------------------------------------------------- engine
export function openDialogue(state, npc) {
  const node = DIALOGUES[npc](state);
  state.dlg = { npc, node };
  return node;
}

export function currentDialogue(state) {
  if (!state.dlg) return null;
  if (state.dlg.node && typeof state.dlg.node === "object") return state.dlg.node;
  const override = DONE_NODES[state.dlg.node];
  if (override) return override;
  return DIALOGUES[state.dlg.npc](state);
}

export function chooseDialogue(state, index) {
  const dlg = currentDialogue(state);
  if (!dlg) return { ok: false, message: "There is no conversation open." };
  const visible = dlg.choices.filter((c) => !c.when || c.when());
  const choice = visible[index];
  if (!choice) return { ok: false, message: "That is not a choice." };
  choice.run(state);
  return { ok: true, message: state.line };
}

export function chooseDialogueByLabel(state, needle) {
  const dlg = currentDialogue(state);
  if (!dlg) return { ok: false, message: "There is no conversation open." };
  const visible = dlg.choices.filter((c) => !c.when || c.when());
  const index = visible.findIndex((c) => c.label.toLowerCase().includes(needle.toLowerCase()));
  if (index < 0) return { ok: false, message: `No choice matching "${needle}".` };
  return chooseDialogue(state, index);
}

function nextHint(state) {
  if (!hasItem(state, "tea") && hasItem(state, "crane")) return "The pond's reflection shows Mei at the tea stall, turning a paper crane over in her hands.";
  if (!hasItem(state, "kite") && hasItem(state, "tea")) return "The pond's reflection shows Bo at the kite stall, holding his throat and eyeing your tea.";
  if (!hasItem(state, "mask") && hasItem(state, "kite")) return "The pond's reflection shows a little girl at the mask stall, watching the sky for a kite.";
  if (!hasItem(state, "flute") && hasItem(state, "mask")) return "The pond's reflection shows Shen the musician, holding a cracked mask and dreaming of a parade.";
  if (!hasItem(state, "moon") && hasItem(state, "flute")) return "The pond's reflection shows the jade pond itself — and a silver figure waiting for a song.";
  return "The pond's reflection shows the whole market, lit up like a promise.";
}

export function clickHotspot(state, hotspotId) {
  if (state.ending) return { ok: false, message: "The story is over — but you can play again." };
  const h = hotspotById(hotspotId);
  if (!h) return { ok: false, message: "Nothing there." };

  // Using a selected inventory item on a hotspot.
  if (state.selected) {
    const item = state.selected;
    state.selected = null;
    return useItemOn(state, item, h);
  }

  switch (h.kind) {
    case "npc": {
      openDialogue(state, h.npc);
      const dlg = currentDialogue(state);
      say(state, `${dlg.speaker}: "${dlg.text}"`);
      return { ok: true, message: state.line, dialogue: true };
    }
    case "take": {
      if (state.flags[h.once]) { say(state, h.doneText); return { ok: true, message: state.line }; }
      state.flags[h.once] = true;
      giveItem(state, h.item);
      say(state, `${h.takeText} (Got the ${ITEMS[h.item].name}.)`);
      return { ok: true, message: state.line };
    }
    case "examine": {
      say(state, h.text);
      return { ok: true, message: state.line };
    }
    case "pond": {
      if (!state.flags.coinTaken) {
        state.flags.coinTaken = true;
        giveItem(state, "coin");
        say(state, "Something glints at the bottom of the pond — a copper coin, green at the edges, lucky side up. (Got the Copper Coin.)");
        return { ok: true, message: state.line };
      }
      if (hasItem(state, "boat") && !state.flags.boatFloated) {
        state.flags.boatFloated = true;
        say(state, `You set the paper boat on the water. It floats true — and in its wake the pond shows you the way. ${nextHint(state)}`);
        return { ok: true, message: state.line };
      }
      say(state, "The wishing pond is dark and still. Somewhere under the water, a coin's worth of wishes is sleeping.");
      return { ok: true, message: state.line };
    }
    case "cat": {
      if (!state.flags.ribbonTaken) {
        state.flags.ribbonTaken = true;
        giveItem(state, "ribbon");
        say(state, "The stray cat is tangled in a long red ribbon. You free her gently — she twines around your ankles, purring, and the ribbon is yours. (Got the Red Ribbon.)");
        return { ok: true, message: state.line };
      }
      say(state, state.flags.catPet
        ? "The cat is asleep on your shoe. She remembers you — her tail curls around your ankle like a bracelet."
        : "The cat bumps her head against your hand. She remembers the ribbon, and you.");
      state.flags.catPet = true;
      return { ok: true, message: state.line };
    }
    case "cart": {
      if (hasItem(state, "coin")) {
        takeItem(state, "coin");
        giveItem(state, "riceball");
        say(state, "One copper coin for a sweet rice ball, sesame and sugar, still warm from the cart. The vendor winks: \"Best in the market. Don't tell the tea lady.\" (Got the Sweet Rice Ball.)");
        return { ok: true, message: state.line };
      }
      say(state, "The rice-ball cart steams in the cold air. \"One copper coin each,\" the vendor says. \"Best in the market. Don't tell the tea lady.\"");
      return { ok: true, message: state.line };
    }
    case "dog": {
      say(state, state.flags.dogPet
        ? "The dog thumps its tail against the stall leg. It remembers you — you are a friend now, forever, by dog law."
        : "The sleeping dog opens one eye, sniffs your hand, and decides you are safe. Its tail thumps once, twice.");
      state.flags.dogPet = true;
      return { ok: true, message: state.line };
    }
    case "mirror": {
      if (hasItem(state, "mask")) {
        say(state, "You hold the fox mask up to the cracked mirror. The reflection smiles back — sly, rust-red, somebody else entirely. It fits a trader.");
      } else {
        say(state, "The cracked mirror shows the market in pieces: a lantern here, a kite there, and you in the middle, holding a paper crane.");
      }
      return { ok: true, message: state.line };
    }
    case "fireflies": {
      if (hasItem(state, "fireflies")) {
        say(state, "The fireflies drift over the bush like slow stars. Yours blink back from inside the jar, keeping time.");
        return { ok: true, message: state.line };
      }
      if (!hasItem(state, "ribbon")) {
        say(state, "The fireflies drift just out of reach, blinking. You have nothing to catch them in — and nothing to tie a jar shut with.");
        return { ok: true, message: state.line };
      }
      giveItem(state, "fireflies");
      say(state, "You tie the jar shut with the red ribbon and catch the fireflies one by one. They blink inside like slow stars. (Got the Firefly Jar.)");
      return { ok: true, message: state.line };
    }
    default:
      return { ok: false, message: "Nothing happens." };
  }
}

function useItemOn(state, item, h) {
  // Direct trades: using the right item on the right stallkeeper.
  const trades = {
    mei: { want: "crane", give: "tea", flag: "teaTraded" },
    bo: { want: "tea", give: "kite", flag: "kiteTraded" },
    yun: { want: "kite", give: "mask", flag: "maskTraded" },
    shen: { want: "mask", give: "flute", flag: "fluteTraded" },
  };
  if (h.kind === "npc" && trades[h.npc] && trades[h.npc].want === item && !state.flags[trades[h.npc].flag]) {
    const t = trades[h.npc];
    takeItem(state, item);
    giveItem(state, t.give);
    state.flags[t.flag] = true;
    say(state, `Done — the ${ITEMS[item].name} changes hands, and the ${ITEMS[t.give].name} is yours.`);
    return { ok: true, message: state.line };
  }
  if (h.kind === "npc") {
    say(state, "They shake their head, kindly. \"Not that, little trader. Listen first — every stallkeeper wants something they cannot buy.\"");
    return { ok: true, message: state.line };
  }
  if (h.id === "pond" && item === "boat") {
    if (!state.flags.boatFloated) {
      state.flags.boatFloated = true;
      say(state, `You set the paper boat on the water. It floats true — and in its wake the pond shows you the way. ${nextHint(state)}`);
    } else {
      say(state, "The paper boat is already floating, circling slowly, showing the way.");
    }
    return { ok: true, message: state.line };
  }
  say(state, `The ${ITEMS[item].name} doesn't belong here.`);
  return { ok: true, message: state.line };
}

export function goScene(state, sceneId) {
  if (!SCENES[sceneId]) return { ok: false, message: "No such place." };
  if (state.ending) return { ok: false, message: "The story is over." };
  state.scene = sceneId;
  state.dlg = null;
  state.selected = null;
  say(state, `${SCENES[sceneId].name} — ${SCENES[sceneId].tag}`);
  return { ok: true, message: state.line };
}

export function selectItem(state, itemId) {
  if (!hasItem(state, itemId)) return { ok: false, message: "You don't have that." };
  state.selected = state.selected === itemId ? null : itemId;
  if (state.selected) say(state, `${ITEMS[itemId].name} — ${ITEMS[itemId].blurb} (Click something to use it on, or click it again to put it away.)`);
  return { ok: true, message: state.line };
}
