const topics = window.MAD1_TOPICS || [];
const selectedTopic = new URLSearchParams(window.location.search).get("topic");
const bankLoads = new Map();

window.MAD1LoadBank = id => {
  if (!topics.some(topic => topic.id === id)) return Promise.reject(new Error("Unknown topic"));
  if (!bankLoads.has(id)) {
    bankLoads.set(id, new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `data/${id}.js`;
      script.onload = () => {
        const bank = window.MAD1_QUIZ_BANKS?.[id];
        if (Array.isArray(bank?.questions)) resolve(bank);
        else reject(new Error("Question file could not be read"));
      };
      script.onerror = () => reject(new Error("Question file could not be loaded"));
      document.head.append(script);
    }));
  }
  return bankLoads.get(id);
};

const questionCount = bank => bank.questions.filter(question => question.options?.length && question.answer?.length).length;
const countElements = new Map();

function addCount(element, id, compact = false) {
  element.textContent = "…";
  if (!countElements.has(id)) countElements.set(id, []);
  countElements.get(id).push({ element, compact });
}

const topicNav = document.querySelector("#topicNav");
if (topicNav) {
  topics.forEach(topic => {
    const link = document.createElement("a");
    link.className = "nav-link topic-nav-link";
    link.href = `practice.html?topic=${encodeURIComponent(topic.id)}`;
    const name = document.createElement("span");
    name.textContent = topic.title;
    const count = document.createElement("span");
    count.className = "topic-count";
    addCount(count, topic.id, true);
    link.append(name, count);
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
    const count = document.createElement("span");
    count.className = "card-question-count";
    addCount(count, topic.id);
    const action = document.createElement("span");
    action.className = "section-card-link";
    action.textContent = "Open practice ↗";
    card.append(number, title, description, count, action);
    topicGrid.append(card);
  });
}

countElements.forEach((elements, id) => {
  window.MAD1LoadBank(id).then(bank => {
    const total = questionCount(bank);
    elements.forEach(({ element, compact }) => {
      const label = `${total} ${total === 1 ? "question" : "questions"}`;
      element.textContent = compact ? String(total) : label;
      element.setAttribute("aria-label", label);
      element.title = label;
    });
  }).catch(() => {
    elements.forEach(({ element }) => {
      element.textContent = "—";
      element.title = "Question count unavailable";
    });
  });
});
