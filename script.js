const historicalDispatches = [
  {
    category: "Antiquity",
    title: "The Lost Clockwork of Antikythera: How Ancient Astronomers Mapped the Heavens in Bronze",
    author: "By Prof. Arthur Pendelton, Fellow of the Royal Society of Antiquaries",
    summary: "Recovered from the Aegean Sea, a corroded lump of bronze gears has rewritten our understanding of the ancient world.",
    paragraphs: [
      "Recovered from the silent depths of the Aegean Sea, a corroded lump of bronze gears has rewritten our understanding of the ancient world. Far from simple sundials, Greek artisans over two millennia ago crafted an intricate mechanical cosmos capable of predicting eclipses and planetary motions with astonishing precision.",
      "Scholars examining the surviving thirty-seven meshing gearwheels have uncovered inscriptions detailing the Metonic cycle and the timing of the ancient Olympic Games. Every turn of its hand-cranked dial mirrored the celestial dance above the Mediterranean.",
      "No mechanism of comparable mechanical complexity would appear again in European clockmaking for more than a thousand years, proving that antiquity possessed engineering marvels lost to the tides of time."
    ]
  },
  {
    category: "Inventions",
    title: "The Analytical Engine: Lady Ada Lovelace & The Poetry of Mechanical Calculation",
    author: "By Lady Eleanor Vance • London Dispatch",
    summary: "How brass cogs, punched cards, and visionary mathematics laid the blueprint for thinking machines.",
    paragraphs: [
      "In the quiet drawing rooms of Victorian London, Charles Babbage envisioned a steam-driven engine of brass columns and toothed wheels capable of computing complex tables without human error.",
      "Yet it was Ada Lovelace who perceived that such an apparatus could weave algebraic patterns just as the Jacquard loom weaves flowers and leaves—penning the first true algorithm intended for a machine."
    ]
  },
  {
    category: "Expeditions",
    title: "Across the Silk Road: Caravans, Astrolabes & The Exchange of Celestial Charts",
    author: "By Master Cartographer H. Al-Biruni",
    summary: "Along desert oases from Samarkand to Chang'an, merchants carried papermaking, compasses, and star maps across continents.",
    paragraphs: [
      "Guided by brass astrolabes and the steady pole star, merchant caravans bridged empires separated by vast mountain ranges and shifting dunes.",
      "In bustling caravanserais, astronomers, physicians, and scribes translated ancient manuscripts, ensuring that mathematical discoveries survived and flourished across civilizations."
    ]
  },
  {
    category: "Inventions",
    title: "The First Transatlantic Telegraph: Whispering Beneath the Atlantic Abyss",
    author: "By Chief Engineer M. Faraday-Bell",
    summary: "Two thousand miles of copper wire wrapped in gutta-percha united two continents in mere minutes instead of weeks.",
    paragraphs: [
      "Before 1858, a letter sent from London to New York required weeks aboard steamships braving North Atlantic gales.",
      "When the Great Eastern finally laid an unbroken insulated cable across the ocean floor, messages began traveling at the speed of electricity—shrinking the globe forever."
    ]
  },
  {
    category: "Patent Ledger",
    title: "The Steam-Driven Difference Engine (Patent No. 1842-A)",
    author: "Filed by Charles Babbage, Esq.",
    summary: "Mechanical calculation using vertical columns of numbered brass wheels.",
    paragraphs: [
      "Constructed from precision-milled gunmetal and steel, the Difference Engine evaluates polynomial equations using the mathematical method of finite differences.",
      "By eliminating manual transcription errors in logarithmic and astronomical tables, this apparatus ensures safe maritime navigation across uncharted oceans."
    ]
  },
  {
    category: "Metallurgy Archive",
    title: "The Lost Secret of Damascus Steel (Archive No. 0914-C)",
    author: "Recorded by Metallurgist Ibn al-Kindi",
    summary: "Forged from high-carbon wootz ingots into blades of legendary strength and watered patterns.",
    paragraphs: [
      "Crafted from crucible steel ingots originating in southern India and forged in Levantine workshops, Damascus blades display unmistakable bands resembling flowing water.",
      "Careful thermal cycling during forging produces microscopic carbide bands that give the steel both remarkable flexibility and a razor-sharp cutting edge."
    ]
  },
  {
    category: "Antiquity",
    title: "The Rosetta Stone & The Deciphering of Ancient Egypt",
    author: "Translated by Jean-François Champollion",
    summary: "Three scripts carved into dark granodiorite unlocked the voice of ancient pharaohs.",
    paragraphs: [
      "Inscribed in 196 BC with a royal decree issued at Memphis, the stele presents the same text in Egyptian hieroglyphs, Demotic script, and Ancient Greek.",
      "By comparing royal cartouches across the scripts, scholars cracked the phonetic code of hieroglyphs and opened three millennia of Egyptian literature."
    ]
  }
];

let currentPage = 1;
const totalPages = 3;
const romanNumerals = ["I", "II", "III"];

function switchPage(pageNumber) {
  if (pageNumber < 1 || pageNumber > totalPages) return;
  currentPage = pageNumber;

  document.querySelectorAll(".gazette-page").forEach((page, idx) => {
    page.classList.toggle("active-page", idx + 1 === pageNumber);
  });

  document.querySelectorAll(".page-tab-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx + 1 === pageNumber);
  });

  const roman = romanNumerals[pageNumber - 1];
  const totalRoman = romanNumerals[totalPages - 1];

  const indicator = document.getElementById("page-indicator");
  const bottomLabel = document.getElementById("bottom-page-label");
  const prevBtn = document.getElementById("prev-page-btn");
  const nextBtn = document.getElementById("next-page-btn");

  if (indicator) indicator.textContent = `PAGE ${roman} OF ${totalRoman}`;
  if (bottomLabel) bottomLabel.textContent = `Page ${roman} of ${totalRoman}`;
  if (prevBtn) prevBtn.disabled = pageNumber === 1;
  if (nextBtn) nextBtn.disabled = pageNumber === totalPages;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function changePage(step) {
  const target = currentPage + step;
  if (target >= 1 && target <= totalPages) {
    switchPage(target);
  }
}

function renderDispatches(selectedCategory = "all") {
  const dispatchContainer = document.getElementById("articles-list");
  if (!dispatchContainer) return;

  dispatchContainer.innerHTML = "";
  let matchCount = 0;

  historicalDispatches.slice(1, 4).forEach((item, index) => {
    const actualIndex = index + 1;
    if (selectedCategory !== "all" && item.category !== selectedCategory) return;

    matchCount++;
    const articleEl = document.createElement("article");
    articleEl.className = "dispatch-item";
    articleEl.innerHTML = `
      <div class="dispatch-label">${item.category.toUpperCase()}</div>
      <h4>${item.title}</h4>
      <p>${item.summary}</p>
      <button class="article-link" type="button" onclick="openScroll(${actualIndex})">Continue Reading &rarr;</button>
    `;
    dispatchContainer.appendChild(articleEl);
  });

  if (matchCount === 0) {
    dispatchContainer.innerHTML = `<p class="byline">No bulletins under this category—try "All Dispatches" or open the lead manuscript.</p>`;
  }
}

function openScroll(index) {
  const item = historicalDispatches[index] || historicalDispatches[0];
  const modal = document.getElementById("scroll-modal");
  const catEl = document.getElementById("modal-cat");
  const titleEl = document.getElementById("modal-title");
  const authorEl = document.getElementById("modal-author");
  const bodyEl = document.getElementById("modal-body");

  if (!modal || !titleEl || !bodyEl) return;

  if (catEl) catEl.textContent = `ARCHIVE RECORD • ${item.category.toUpperCase()}`;
  titleEl.textContent = item.title;
  if (authorEl) authorEl.textContent = item.author;
  bodyEl.innerHTML = item.paragraphs
    .map((text, i) => `<p class="${i === 0 ? "drop-cap" : ""}">${text}</p>`)
    .join("");

  modal.classList.add("open");
}

function closeScroll() {
  const modal = document.getElementById("scroll-modal");
  if (modal) {
    modal.classList.remove("open");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderDispatches();

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderDispatches(button.dataset.cat);
    });
  });

  const letterForm = document.getElementById("letter-form");
  const lettersFeed = document.getElementById("letters-feed");
  if (letterForm && lettersFeed) {
    letterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("sender-name");
      const msgInput = document.getElementById("sender-message");
      const sender = nameInput ? nameInput.value.trim() : "";
      const msg = msgInput ? msgInput.value.trim() : "";
      if (!sender || !msg) return;

      const letterBox = document.createElement("div");
      letterBox.className = "letter-box";

      const meta = document.createElement("p");
      meta.className = "letter-meta";
      meta.innerHTML = `From: <strong></strong> &bull; Just Received by Telegraph`;
      meta.querySelector("strong").textContent = sender;

      const quote = document.createElement("p");
      quote.textContent = `“${msg}”`;

      letterBox.appendChild(meta);
      letterBox.appendChild(quote);
      lettersFeed.prepend(letterBox);
      e.target.reset();
    });
  }

  const candleBtn = document.getElementById("candle-toggle");
  if (candleBtn) {
    candleBtn.addEventListener("click", () => {
      document.body.classList.toggle("candlelight");
      candleBtn.textContent = document.body.classList.contains("candlelight")
        ? "Daylight Parchment"
        : "Candlelight Mode";
    });
  }

  const modal = document.getElementById("scroll-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeScroll();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeScroll();
  });
});