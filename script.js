
// ARTHVERSE 2.0 - INTERACTIVE FEATURES

// 1. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after navigation

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// 2. ENGLISH AND HINDI LANGUAGE SWITCH

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

function changeLanguage(language) {

  currentLanguage = language;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-hi]").forEach(function (element) {

    const translation = element.getAttribute(
      language === "hi" ? "data-hi" : "data-en"
    );

    element.textContent = translation;

  });

  languageToggle.textContent =
    language === "en" ? "हिंदी" : "English";

  // Update search placeholder

  const searchInput = document.getElementById("articleSearch");

  searchInput.placeholder =
    language === "en"
      ? "Search research topics..."
      : "रिसर्च विषय खोजें...";

  // Update empty search message

  document.getElementById("noResults").textContent =
    language === "en"
      ? "No matching research topics found."
      : "कोई मिलता-जुलता रिसर्च विषय नहीं मिला।";

}

languageToggle.addEventListener("click", function () {

  const nextLanguage =
    currentLanguage === "en" ? "hi" : "en";

  changeLanguage(nextLanguage);

});


// 3. RESEARCH SEARCH AND FILTER

const articleSearch = document.getElementById("articleSearch");
const categoryFilter = document.getElementById("categoryFilter");

const articleCards = document.querySelectorAll(".article-card");
const noResults = document.getElementById("noResults");

function filterArticles() {

  const searchText = articleSearch.value.toLowerCase().trim();

  const selectedCategory = categoryFilter.value;

  let visibleCount = 0;

  articleCards.forEach(function (card) {

    const category = card.dataset.category;

    const searchContent = (
      card.dataset.search + " " + card.textContent
    ).toLowerCase();

    const matchesSearch = searchContent.includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    if (matchesSearch && matchesCategory) {

      card.hidden = false;
      visibleCount++;

    } else {

      card.hidden = true;

    }

  });

  noResults.hidden = visibleCount !== 0;

}

articleSearch.addEventListener("input", filterArticles);

categoryFilter.addEventListener("change", filterArticles);


// 4. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(function (element) {

    observer.observe(element);

  });

} else {

  revealElements.forEach(function (element) {

    element.classList.add("visible");

  });

}


// 5. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 6. WEBSITE LOADED

console.log("ARTHVERSE 2.0 is running successfully!");
