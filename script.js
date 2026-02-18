// Typing Animation
const text = ["beginer programmer", "UI Designer", "a Creative Coder"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === text.length) {
    count = 0;
  }

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1500);
  } else {
    setTimeout(type, 100);
  }
})();

// Create Bubbles
const bubbles = document.querySelector(".bubbles");

for (let i = 0; i < 40; i++) {
  let span = document.createElement("span");
  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = Math.random() * 10 + 10 + "s";
  span.style.width = span.style.height = Math.random() * 25 + "px";
  bubbles.appendChild(span);
}