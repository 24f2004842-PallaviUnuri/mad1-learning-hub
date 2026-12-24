const topics = window.MAD1_TOPICS || [];
const selectedTopic = new URLSearchParams(window.location.search).get("topic");
const topicNav = document.querySelector("#topicNav");
const topicGrid = document.querySelector("#topicGrid");

window.MAD1QuestionCatalog.then(availableTopics => {
  availableTopics.forEach((topic, index) => {
    if (topicNav) {
      const link = document.createElement("a");
      link.className = "nav-link topic-nav-link";
      link.href = `practice.html?topic=${encodeURIComponent(topic.id)}`;
      const name = document.createElement("span");
      name.textContent = topic.title;
      const count = document.createElement("span");
      count.className = "topic-count";
      count.textContent = String(topic.count);
      count.setAttribute("aria-label", `${topic.count} questions`);
      link.append(name, count);
      if (topic.id === selectedTopic) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
      topicNav.append(link);
    }
    if (topicGrid) {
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
      const count = document.createElement("span");
      count.className = "card-question-count";
      count.textContent = `${topic.count} ${topic.count === 1 ? "question" : "questions"}`;
      const progress = document.createElement("div");
      progress.className = "topic-progress";
      const progressText = document.createElement("span");
      const bar = document.createElement("progress");
      bar.max = topic.count;
      bar.setAttribute("aria-label", `${topic.title} completion`);
      const refresh = () => {
        const stats = window.MAD1Progress.stats(topic.id, new Set(topic.ids));
        bar.value = stats.attempted;
        progressText.textContent = `${stats.attempted}/${topic.count} attempted · ${stats.attempted ? stats.accuracy + "% accuracy" : "Not started"}`;
      };
      refresh();
      window.addEventListener("mad1-progress-change", refresh);
      progress.append(progressText, bar);
      const action = document.createElement("span");
      action.className = "section-card-link";
      action.textContent = "Open practice ↗";
      card.append(number, title, description, count, progress, action);
      topicGrid.append(card);
    }
  });
  const activeLink = topicNav?.querySelector(".active");
  const scrollArea = topicNav?.closest(".side-nav");
  if (activeLink && scrollArea) {
    const linkBounds = activeLink.getBoundingClientRect();
    const areaBounds = scrollArea.getBoundingClientRect();
    if (linkBounds.bottom > areaBounds.bottom) scrollArea.scrollTop += linkBounds.top - areaBounds.top - 50;
  }
}).catch(() => {
  const target = topicGrid || topicNav;
  if (target) target.textContent = "Question topics could not be loaded. Please refresh the page.";
});
