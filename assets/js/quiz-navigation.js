const topics = window.MAD1_TOPICS || [];
const selectedTopic = new URLSearchParams(window.location.search).get("topic");

const topicNav = document.querySelector("#topicNav");
if (topicNav) {
  topics.forEach(topic => {
    const link = document.createElement("a");
    link.className = "nav-link topic-nav-link";
    link.href = `practice.html?topic=${encodeURIComponent(topic.id)}`;
    link.textContent = topic.title;
    if (topic.id === selectedTopic) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
    topicNav.append(link);
  });
  const activeLink = topicNav.querySelector(".active");
  const scrollArea = topicNav.closest(".side-nav");
  if (activeLink && scrollArea) {
    const linkBounds = activeLink.getBoundingClientRect();
    const areaBounds = scrollArea.getBoundingClientRect();
    if (linkBounds.bottom > areaBounds.bottom) {
      scrollArea.scrollTop += linkBounds.top - areaBounds.top - 50;
    }
  }
}

const topicGrid = document.querySelector("#topicGrid");
if (topicGrid) {
  topics.forEach((topic, index) => {
    const card = document.createElement("a");
    card.className = "quiz-section-card";
    card.href = `practice.html?topic=${encodeURIComponent(topic.id)}`;
    const number = document.createElement("span");
    number.className = "section-card-number";
    number.textContent = topic.id === "numerical" ? "∑" : String(index + 1).padStart(2, "0");
    const title = document.createElement("h2");
    title.textContent = topic.title;
    const description = document.createElement("p");
    description.textContent = topic.description;
    const action = document.createElement("span");
    action.className = "section-card-link";
    action.textContent = "Open practice ↗";
    card.append(number, title, description, action);
    topicGrid.append(card);
  });
}
