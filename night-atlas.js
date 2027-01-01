// JavaScript authored by Codex (project lead).
const tips = [
  "Give your eyes at least 20 minutes to adapt to darkness.",
  "Start with the Moon, then look for the brightest stars.",
  "Bring a red flashlight to preserve your night vision.",
  "Choose an open spot with a clear view of the horizon."
];
let nextTip = 0;
const tipButton = document.querySelector("#tip-button");
const tipOutput = document.querySelector("#sky-tip");
tipButton.addEventListener("click", () => {
  tipOutput.textContent = tips[nextTip];
  nextTip = (nextTip + 1) % tips.length;
});
