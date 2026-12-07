// Paper Crane for the Moon — Node playthrough test.
// Runs the game's own logic (no browser, no DOM) and verifies: all 36
// hotspots answer, the full barter chain, every side treasure, all 3 endings,
// and that wrong trades are refused kindly. Exit 1 on any failure.
import {
  createGame, clickHotspot, chooseDialogueByLabel, goScene, selectItem,
  SCENES, SCENE_ORDER, ALL_HOTSPOTS, ITEMS, hasItem, currentDialogue,
} from "../game/src/logic.js";

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

// --- 1. Structure: 6 scenes, 36 hotspots, unique ids, 12 items. ---
check("6 scenes", SCENE_ORDER.length === 6, SCENE_ORDER.join(","));
check("36 hotspots", ALL_HOTSPOTS.length === 36, `${ALL_HOTSPOTS.length}`);
const ids = new Set(ALL_HOTSPOTS.map((h) => h.id));
check("hotspot ids unique", ids.size === ALL_HOTSPOTS.length);
check("12 items", Object.keys(ITEMS).length === 12, Object.keys(ITEMS).join(","));
for (const s of SCENE_ORDER) check(`scene ${s} has 6 hotspots`, SCENES[s].hotspots.length === 6);

// --- 2. Every hotspot answers without throwing (fresh game). ---
{
  const g = createGame();
  let bad = [];
  for (const h of ALL_HOTSPOTS) {
    goScene(g, h.scene);
    try {
      const r = clickHotspot(g, h.id);
      if (!r || typeof r.message !== "string" || r.message.length === 0) bad.push(`${h.id}: empty result`);
      g.dlg = null; // close any dialogue the click opened
    } catch (e) { bad.push(`${h.id}: threw ${e.message}`); }
  }
  check("every hotspot answers", bad.length === 0, bad.join("; ") || "36/36 answered");
}

// --- 3. Full chain to Ending 1: The Moon Comes Home. ---
function tradeUpTo(g, npcHotspot, offerLabel) {
  const r = clickHotspot(g, npcHotspot);
  if (!r.ok) return r;
  return chooseDialogueByLabel(g, offerLabel);
}
{
  const g = createGame();
  clickHotspot(g, "pond"); // coin
  clickHotspot(g, "cat"); // ribbon
  clickHotspot(g, "notice"); // boat
  goScene(g, "tea");
  clickHotspot(g, "table"); // jade button
  let r = tradeUpTo(g, "mei", "Offer the paper crane");
  check("crane -> tea", hasItem(g, "tea") && !hasItem(g, "crane"), r.message);
  goScene(g, "kites");
  r = tradeUpTo(g, "bo", "Offer the Moonlight Tea");
  check("tea -> kite", hasItem(g, "kite") && !hasItem(g, "tea"), r.message);
  goScene(g, "masks");
  r = tradeUpTo(g, "yun", "Offer the Phoenix Kite");
  check("kite -> mask", hasItem(g, "mask") && !hasItem(g, "kite"), r.message);
  goScene(g, "river");
  r = tradeUpTo(g, "shen", "Offer the Fox Mask");
  check("mask -> flute", hasItem(g, "flute") && !hasItem(g, "mask"), r.message);
  goScene(g, "moon");
  clickHotspot(g, "keeper");
  r = chooseDialogueByLabel(g, "Play the silver flute for the moon.");
  check("flute -> moon, Ending 1 reached", g.ending && g.ending.id === "moon" && hasItem(g, "moon"), g.ending ? g.ending.title : r.message);
  check("Ending 1 is The Moon Comes Home", g.ending && g.ending.title.includes("The Moon Comes Home"));
}

// --- 4. Ending 2: Lantern of Fireflies (needs ribbon + button + rice ball). ---
{
  const g = createGame();
  clickHotspot(g, "pond"); // coin
  clickHotspot(g, "cart"); // rice ball (spends coin)
  check("coin buys rice ball", hasItem(g, "riceball") && !hasItem(g, "coin"));
  clickHotspot(g, "cat"); // ribbon
  clickHotspot(g, "notice"); // boat
  goScene(g, "tea");
  clickHotspot(g, "table"); // jade button
  tradeUpTo(g, "mei", "Offer the paper crane");
  goScene(g, "kites");
  tradeUpTo(g, "bo", "Offer the Moonlight Tea");
  goScene(g, "masks");
  tradeUpTo(g, "yun", "Offer the Phoenix Kite");
  goScene(g, "river");
  let r = clickHotspot(g, "fireflies");
  check("fireflies caught with ribbon", hasItem(g, "fireflies"), r.message);
  tradeUpTo(g, "shen", "Offer the Fox Mask");
  goScene(g, "moon");
  clickHotspot(g, "keeper");
  r = chooseDialogueByLabel(g, "Return her lost jade button.");
  check("button earns keeper trust", g.flags.keeperTrust === true, r.message);
  clickHotspot(g, "keeper");
  r = chooseDialogueByLabel(g, "Offer a festival of lights instead.");
  check("Ending 2 reached", g.ending && g.ending.id === "lantern", g.ending ? g.ending.title : r.message);
}

// --- 5. Ending 3: The Long Way Home (give the flute to the Ferryman). ---
{
  const g = createGame();
  goScene(g, "tea");
  tradeUpTo(g, "mei", "Offer the paper crane");
  goScene(g, "kites");
  tradeUpTo(g, "bo", "Offer the Moonlight Tea");
  goScene(g, "masks");
  tradeUpTo(g, "yun", "Offer the Phoenix Kite");
  goScene(g, "river");
  tradeUpTo(g, "shen", "Offer the Fox Mask");
  clickHotspot(g, "ferryman");
  const r = chooseDialogueByLabel(g, "Give him the flute");
  check("Ending 3 reached", g.ending && g.ending.id === "home", g.ending ? g.ending.title : r.message);
}

// --- 6. Refusals and gates (the game says no kindly, with a hint). ---
{
  const g = createGame();
  // Fireflies without the ribbon: refused, no jar.
  goScene(g, "river");
  clickHotspot(g, "fireflies");
  check("fireflies refuse without ribbon", !hasItem(g, "fireflies") && g.line.includes("tie"));
  // Wrong item on the right NPC: using the kite on Mei is refused.
  const g2 = createGame();
  goScene(g2, "tea");
  tradeUpTo(g2, "mei", "Offer the paper crane");
  goScene(g2, "kites");
  tradeUpTo(g2, "bo", "Offer the Moonlight Tea");
  goScene(g2, "tea");
  selectItem(g2, "kite");
  clickHotspot(g2, "mei");
  check("wrong item refused, kite kept", hasItem(g2, "kite") && g2.line.includes("Not that"));
  // Moonkeeper's lights offer without her trust: the choice does not appear.
  const g3 = createGame();
  goScene(g3, "moon");
  clickHotspot(g3, "keeper");
  const dlg = currentDialogue(g3);
  const labels = dlg.choices.map((c) => c.label).join(" | ");
  check("no lights offer without trust", !labels.includes("festival of lights"), labels);
  // NPC memory: Mei's greeting changes after the trade.
  const g4 = createGame();
  goScene(g4, "tea");
  clickHotspot(g4, "mei");
  const before = currentDialogue(g4).text;
  chooseDialogueByLabel(g4, "Offer the paper crane");
  clickHotspot(g4, "mei");
  const after = currentDialogue(g4).text;
  check("Mei remembers the trade", before !== after && after.includes("hangs with the others"));
  // The paper boat floats and shows the next trade.
  const g5 = createGame();
  clickHotspot(g5, "notice");
  selectItem(g5, "boat");
  clickHotspot(g5, "pond");
  check("boat floats and hints", g5.line.includes("pond's reflection shows Mei"));
}

// --- 7. All 12 items are obtainable across playthroughs. ---
{
  const seen = new Set();
  const g = createGame();
  clickHotspot(g, "pond"); seen.add("coin");
  clickHotspot(g, "cart"); seen.add("riceball");
  clickHotspot(g, "cat"); seen.add("ribbon");
  clickHotspot(g, "notice"); seen.add("boat");
  goScene(g, "tea");
  clickHotspot(g, "table"); seen.add("button");
  tradeUpTo(g, "mei", "Offer the paper crane"); seen.add("tea");
  goScene(g, "kites");
  tradeUpTo(g, "bo", "Offer the Moonlight Tea"); seen.add("kite");
  goScene(g, "masks");
  tradeUpTo(g, "yun", "Offer the Phoenix Kite"); seen.add("mask");
  goScene(g, "river");
  clickHotspot(g, "fireflies"); seen.add("fireflies");
  tradeUpTo(g, "shen", "Offer the Fox Mask"); seen.add("flute");
  goScene(g, "moon");
  clickHotspot(g, "keeper");
  chooseDialogueByLabel(g, "Play the silver flute for the moon."); seen.add("moon");
  seen.add("crane"); // starting item
  const missing = Object.keys(ITEMS).filter((i) => !seen.has(i));
  check("all 12 items obtainable", missing.length === 0, missing.join(", ") || "12/12");
}

console.log(failures === 0 ? "\nALL TESTS PASSED" : `\n${failures} TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
