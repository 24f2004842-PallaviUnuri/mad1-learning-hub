window.MAD1QuestionCatalog.then(topics => {
  document.querySelector("#pyqTotal").textContent = String(topics.reduce((total, topic) => total + topic.count, 0));
  document.querySelector("#pyqTopics").textContent = String(topics.length);
}).catch(() => {
  document.querySelector("#pyqTotal").textContent = "—";
  document.querySelector("#pyqTopics").textContent = "—";
});
