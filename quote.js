const quotes = [
 "𝓢𝓶𝓪𝓵𝓵 𝓼𝓽𝓮𝓹𝓼 𝓮𝓿𝓮𝓻𝔂 𝓭𝓪𝔂.",
  "𝓒𝓸𝓷𝓼𝓲𝓼𝓽𝓮𝓷𝓬𝔂 𝓫𝓮𝓪𝓽𝓼 𝓶𝓸𝓽𝓲𝓿𝓪𝓽𝓲𝓸𝓷.",
  "𝓑𝓾𝓲𝓵𝓭 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮.",
  "𝓟𝓻𝓸𝓰𝓻𝓮𝓼𝓼, 𝓷𝓸𝓽 𝓹𝓮𝓻𝓯𝓮𝓬𝓽𝓲𝓸𝓷.",
  "𝓓𝓲𝓼𝓬𝓲𝓹𝓵𝓲𝓷𝓮 𝓬𝓻𝓮𝓪𝓽𝓮𝓼 𝓯𝓻𝓮𝓮𝓭𝓸𝓶.",
  "𝓨𝓸𝓾 𝓪𝓻𝓮 𝓫𝓮𝓬𝓸𝓶𝓲𝓷𝓰 𝓫𝓮𝓽𝓽𝓮𝓻.",
  "𝓞𝓷𝓮 𝓽𝓪𝓼𝓴 𝓪𝓽 𝓪 𝓽𝓲𝓶𝓮.",
  "𝓓𝓻𝓮𝓪𝓶𝓼 𝓷𝓮𝓮𝓭 𝓭𝓮𝓪𝓭𝓵𝓲𝓷𝓮𝓼.",
  "𝓕𝓸𝓬𝓾𝓼 𝓲𝓼 𝔂𝓸𝓾𝓻 𝓼𝓾𝓹𝓮𝓻𝓹𝓸𝔀𝓮𝓻.",
  "𝓓𝓸 𝓲𝓽 𝓽𝓲𝓻𝓮𝓭, 𝓭𝓸 𝓲𝓽 𝓼𝓬𝓪𝓻𝓮𝓭."
];

const quoteEl = document.getElementById("quote");

function setRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[randomIndex];
}

setRandomQuote();
