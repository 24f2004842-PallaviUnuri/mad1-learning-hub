const themeButton = document.querySelector("#themeToggle");
const menuButton = document.querySelector("#menuToggle");
const sidebar = document.querySelector("#sidebar");
const searchInput = document.querySelector("#topicSearch");
const topicCards = [...document.querySelectorAll(".topic-card")];
const noResults = document.querySelector("#noResults");

// Theme preference is stored locally in the browser.
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("mad1-theme") || "light";
} catch {
  // The site can also be opened directly from disk, where storage may be blocked.
}
if (savedTheme === "dark") document.body.classList.add("dark");
if (themeButton) {
  themeButton.textContent = document.body.classList.contains("dark") ? "☾" : "☼";
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    themeButton.textContent = dark ? "☾" : "☼";
    try {
      localStorage.setItem("mad1-theme", dark ? "dark" : "light");
    } catch {
      // Theme still works for this page view if storage is unavailable.
    }
  });
}

// Mobile sidebar.
if (menuButton && sidebar) {
  menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.addEventListener("click", (event) => {
    if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) {
      sidebar.classList.remove("open");
    }
  });
}

// Search filters the topic cards on the homepage.
if (searchInput && topicCards.length) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;
    topicCards.forEach(card => {
      const text = `${card.innerText} ${card.dataset.search || ""}`.toLowerCase();
      const match = text.includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    if (noResults) noResults.hidden = visible !== 0;
  });
}

// Copy each code example on the CSS notes page.
document.querySelectorAll(".copy-button").forEach(button => {
  button.addEventListener("click", async () => {
    const code = button.closest(".code-card").querySelector("code").innerText;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
      setTimeout(() => button.textContent = "Copy code", 1400);
    } catch {
      button.textContent = "Select code to copy";
      setTimeout(() => button.textContent = "Copy code", 1600);
    }
  });
});

// Small custom cursor for mouse/trackpad users.
const cursor = document.querySelector(".cursor-dot");
if (cursor && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("mousemove", event => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.querySelectorAll("a,button,input").forEach(element => {
    element.addEventListener("mouseenter", () => cursor.classList.add("is-hovering"));
    element.addEventListener("mouseleave", () => cursor.classList.remove("is-hovering"));
  });
}

// Keyboard shortcut: Ctrl/Cmd + K focuses topic search.
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    if (searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  }
});

// Highlight the current heading in the page's section navigation.
const sectionLinks = [...document.querySelectorAll(".section-nav-link")];
if (sectionLinks.length) {
  const sections = sectionLinks.map(link => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  })).filter(section => section.heading);
  let pending = false;
  const updateSection = () => {
    let current = sections[0];
    for (const section of sections) {
      if (section.heading.getBoundingClientRect().top <= 115) current = section;
    }
    sections.forEach(section => {
      const active = section === current;
      section.link.classList.toggle("current-section", active);
      if (active) section.link.setAttribute("aria-current", "location");
      else section.link.removeAttribute("aria-current");
    });
    pending = false;
  };
  window.addEventListener("scroll", () => {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(updateSection);
    }
  }, { passive: true });
  updateSection();
}
