window.MAD1QuestionCatalog.then(topics => {
  document.querySelector("#pyqTotal").textContent = String(topics.reduce((total, topic) => total + topic.count, 0));
  document.querySelector("#pyqTopics").textContent = String(topics.length);
  const ids = new Set(topics.flatMap(topic => topic.ids));
  const render = () => {
    const state = window.MAD1Progress.read();
    const stats = window.MAD1Progress.stats(null, ids);
    const started = topics.filter(topic => window.MAD1Progress.stats(topic.id, new Set(topic.ids)).attempted > 0).length;
    document.querySelector("#progressAttempted").textContent = `${stats.attempted}/${ids.size}`;
    document.querySelector("#progressCorrect").textContent = String(stats.correct);
    document.querySelector("#progressAccuracy").textContent = stats.attempted ? `${stats.accuracy}%` : "—";
    document.querySelector("#progressBookmarks").textContent = String(state.bookmarks.filter(id => ids.has(id)).length);
    document.querySelector("#progressTopics").textContent = `${started}/${topics.length}`;
    const bar = document.querySelector("#overallProgress");
    bar.max = ids.size || 1;
    bar.value = stats.attempted;
    const resume = document.querySelector("#resumePractice");
    const last = state.last;
    const topic = topics.find(item => item.id === last?.topic && item.ids.includes(last.id));
    resume.href = topic ? `quizzes/practice.html?topic=${encodeURIComponent(topic.id)}#question=${encodeURIComponent(last.id)}` : "quizzes/index.html";
    resume.textContent = topic ? "Resume practice →" : "Start practice →";
  };
  render();
  window.addEventListener("mad1-progress-change", render);
  document.querySelector("#resetProgress").addEventListener("click", () => {
    if (window.confirm("Reset your answers and resume location? Bookmarks will be kept.")) {
      window.MAD1Progress.resetProgress();
    }
  });
}).catch(() => {
  document.querySelector("#pyqTotal").textContent = "—";
  document.querySelector("#pyqTopics").textContent = "—";
});
