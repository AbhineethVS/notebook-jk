import { SEL } from "./shared/selectors.js";

console.info("[Notebook JK] loaded");

const input = document.querySelector(SEL.input);
const send = document.querySelector(SEL.send);
const panel = document.querySelector(SEL.panel);
const transcript = document.querySelector(SEL.transcript);

console.info("[Notebook JK] composer", {
  input: Boolean(input),
  send: Boolean(send),
  panel: Boolean(panel),
  transcript: Boolean(transcript),
});
