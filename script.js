const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuote");

const quotes = [
  {
    text: "You don't have to be perfect. You just have to show up.",
    author: "— Unknown",
  },
  { text: "Growth begins where comfort ends.", author: "— Unknown" },
  {
    text: "You are not behind. You're exactly where you need to be.",
    author: "— Kabirah",
  },
  { text: "Small progress is still progress.", author: "— Unknown" },
  { text: "Your consistency is your superpower.", author: "— You" },
  {
    text: "One day at a time. One line at a time. You've got this.",
    author: "— Me",
  },
  {
    text: "You are building something beautiful — and it starts with you.",
    author: "— Always",
  },
];

openModalBtn.addEventListener("click", () => {
  modalOverlay.classList.add("active");
});

function closeModal() {
  modalOverlay.classList.remove("active");
}

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

function showRandomQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  const quote = quotes[random];
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = quote.author;
}

newQuoteBtn.addEventListener("click", showRandomQuote);
openModalBtn.addEventListener("click", showRandomQuote);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
    closeModal();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const bg = document.createElement("div");
  bg.classList.add("soothing-bg");
  document.body.appendChild(bg);

  for (let i = 0; i < 15; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");

    const size = Math.random() * 15 + 5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;

    dot.style.left = `${Math.random() * 100}vw`;
    dot.style.top = `${Math.random() * 100}vh`;

    dot.style.animationDuration = `${Math.random() * 15 + 15}s`;

    dot.style.animationDelay = `${Math.random() * 5}s`;

    bg.appendChild(dot);
  }
});
