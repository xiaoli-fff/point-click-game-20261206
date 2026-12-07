// Paper Crane for the Moon — screenshot scenes behind ?shot=start|play|moon|end.
// Every scene is played forward from a fresh world by the game's own rules:
// the same clicks a player would make, through the same logic functions.
// No state is hand-set, so every screenshot shows a state a player can reach.
import { clickHotspot, goScene, chooseDialogueByLabel } from "./logic.js";

function tradeUpTo(state, npcLabel, offerLabel) {
  clickHotspot(state, npcLabel);
  chooseDialogueByLabel(state, offerLabel);
}

export function stageShot(state, shot) {
  if (shot === "start") {
    clickHotspot(state, "pond"); // copper coin
    clickHotspot(state, "cat"); // red ribbon
    clickHotspot(state, "gatekeeper"); // opening dialogue, left open
    return;
  }
  if (shot === "play") {
    clickHotspot(state, "pond");
    clickHotspot(state, "cat");
    clickHotspot(state, "notice"); // paper boat
    goScene(state, "tea");
    tradeUpTo(state, "mei", "Offer the paper crane");
    goScene(state, "kites");
    clickHotspot(state, "bo"); // Bo's trade offer, left open
    return;
  }
  if (shot === "moon") {
    clickHotspot(state, "pond");
    clickHotspot(state, "cart"); // sweet rice ball
    clickHotspot(state, "cat");
    clickHotspot(state, "notice");
    goScene(state, "tea");
    clickHotspot(state, "table"); // jade button
    tradeUpTo(state, "mei", "Offer the paper crane");
    goScene(state, "kites");
    tradeUpTo(state, "bo", "Offer the Moonlight Tea");
    goScene(state, "masks");
    tradeUpTo(state, "yun", "Offer the Phoenix Kite");
    goScene(state, "river");
    clickHotspot(state, "fireflies"); // firefly jar (ribbon ties the lid)
    tradeUpTo(state, "shen", "Offer the Fox Mask");
    goScene(state, "moon");
    clickHotspot(state, "keeper"); // the Moonkeeper's choice, left open
    return;
  }
  if (shot === "end") {
    clickHotspot(state, "pond");
    clickHotspot(state, "cat");
    clickHotspot(state, "notice");
    goScene(state, "tea");
    tradeUpTo(state, "mei", "Offer the paper crane");
    goScene(state, "kites");
    tradeUpTo(state, "bo", "Offer the Moonlight Tea");
    goScene(state, "masks");
    tradeUpTo(state, "yun", "Offer the Phoenix Kite");
    goScene(state, "river");
    tradeUpTo(state, "shen", "Offer the Fox Mask");
    goScene(state, "moon");
    clickHotspot(state, "keeper");
    chooseDialogueByLabel(state, "Play the silver flute for the moon.");
    return;
  }
}
