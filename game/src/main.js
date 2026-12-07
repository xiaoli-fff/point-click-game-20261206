// Paper Crane for the Moon — boot and loop.
// Builds the page, wires every click back through logic.js, and stages the
// ?shot= scenes for screenshots. The game keeps no save: every visit starts
// a fresh festival night.
import { createGame, clickHotspot, chooseDialogue, selectItem, goScene } from "./logic.js";
import { mount, render } from "./render.js";
import { stageShot } from "./shots.js";

const root = document.getElementById("app");
const refs = mount(root);
let state = createGame();

function dispatch(action) {
  const a = action();
  if (a.fn === "hotspot") clickHotspot(state, a.id);
  else if (a.fn === "choice") chooseDialogue(state, a.index);
  else if (a.fn === "select") selectItem(state, a.id);
  else if (a.fn === "scene") goScene(state, a.id);
  render(state, refs, dispatch);
}

const params = new URLSearchParams(window.location.search);
const shot = params.get("shot");
if (shot) {
  stageShot(state, shot);
  render(state, refs, dispatch);
} else {
  // Title screen on a fresh visit; screenshots skip it with ?shot=.
  const title = document.createElement("div");
  title.id = "titlescreen";
  title.innerHTML = `
    <div class="titlecard">
      <h1>Paper Crane for the Moon</h1>
      <p class="tagline">Trade a paper crane for the moon: 6 stalls, 36 hotspots, 12 treasures, 3 endings.</p>
      <p>Festival night. You came to the night market with one thing: a paper crane folded from a bus ticket. The moon has gone missing from the sky — and the Moonkeeper at the jade pond will trade it for a song.</p>
      <p class="howto">Click the glowing spots to look, talk, and trade. Click an item in your satchel, then click something to use it there. Every stallkeeper wants something they cannot buy — listen first.</p>
      <button id="begin" class="choice big">Begin the trade</button>
    </div>`;
  document.body.appendChild(title);
  title.querySelector("#begin").addEventListener("click", () => {
    title.remove();
    render(state, refs, dispatch);
  });
  render(state, refs, dispatch);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.dlg) {
    state.dlg = null;
    render(state, refs, dispatch);
  }
});
