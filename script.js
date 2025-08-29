const quotes = [
  { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" }
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selected = quotes[randomIndex];
  document.getElementById("quote").textContent = selected.quote;
  document.getElementById("author").textContent = `— ${selected.author}`;
}
