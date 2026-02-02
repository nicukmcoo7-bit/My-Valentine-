const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const messages = [
  "Are you sure? 😏",
  "Think again 😜",
  "No escape 😈",
  "Last chance 💔",
  "Really?? 🥺"
];

let msgIndex = 0;

// Move NO button randomly
function moveNoButton() {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noBtn.innerText = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;
}

// Hover + click both trigger escape
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// YES button → next page
yesBtn.addEventListener("click", () => {
  window.location.href = "love.html";
});
