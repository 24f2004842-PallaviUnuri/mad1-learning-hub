// Progress is stored in this browser. Question IDs stay stable across topics.
(() => {
  const key = "mad1-study-progress-v1";
  const empty = () => ({ bookmarks: [], results: {}, last: null });
  let memory = empty();
  const read = () => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const value = JSON.parse(raw);
        if (value && Array.isArray(value.bookmarks) && value.results && typeof value.results === "object") {
          memory = value;
        }
      }
    } catch { /* Keep in-memory progress if storage is unavailable. */ }
    return memory;
  };
  const save = value => {
    memory = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be blocked. */ }
    window.dispatchEvent(new Event("mad1-progress-change"));
  };
  const update = fn => { const state = read(); fn(state); save(state); };
  window.MAD1Progress = {
    read,
    bookmarked: id => read().bookmarks.includes(id),
    toggleBookmark: id => update(state => {
      state.bookmarks = state.bookmarks.includes(id)
        ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    }),
    record: (id, topic, correct) => update(state => {
      state.results[id] = { topic, correct, at: Date.now() };
    }),
    visit: (topic, id) => {
      const state = read();
      if (state.last?.topic === topic && state.last?.id === id) return;
      update(value => { value.last = { topic, id }; });
    },
    resetProgress: () => update(state => { state.results = {}; state.last = null; }),
    stats: (topic, validIds) => {
      const state = read();
      const entries = Object.entries(state.results).filter(([id, result]) =>
        (!topic || result.topic === topic) && (!validIds || validIds.has(id)) && typeof result.correct === "boolean"
      );
      const correct = entries.filter(([, result]) => result.correct).length;
      return { attempted: entries.length, correct, incorrect: entries.length - correct,
        accuracy: entries.length ? Math.round(correct / entries.length * 100) : 0 };
    }
  };
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      memory = empty();
      read();
      window.dispatchEvent(new Event("mad1-progress-change"));
    }
  });
})();
