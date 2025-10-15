// script.js — Random Food Quote Generator 🍴
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("quote-btn");
  const quoteText = document.getElementById("quote");

  const quotes = [
    "People who love to eat are always the best people. — Julia Child",
    "You don’t need a silver fork to eat good food. — Paul Prudhomme",
    "Food is symbolic of love when words are inadequate. — Alan D. Wolfelt",
    "First we eat, then we do everything else. — M.F.K. Fisher",
    "Good food is the foundation of genuine happiness. — Auguste Escoffier",
    "To eat is a necessity, but to eat intelligently is an art. — La Rochefoucauld",
    "Life is uncertain. Eat dessert first. — Ernestine Ulmer"
  ];

  button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const newQuote = quotes[randomIndex];
    quoteText.style.opacity = 0;
    setTimeout(() => {
      quoteText.textContent = newQuote;
      quoteText.style.opacity = 1;
    }, 250);
  });
});
