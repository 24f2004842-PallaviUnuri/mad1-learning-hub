// Shared question counts work on GitHub Pages and when opening the site from disk.
(() => {
  const dataUrl = new URL("../../quizzes/data/", document.currentScript.src);
  const topics = window.MAD1_TOPICS || [];
  const loads = new Map();
  const questionIds = bank => bank.questions.filter(question =>
    (question.type === "numeric" || question.options?.length) && question.answer?.length
  ).map(question => question.id);

  window.MAD1LoadBank = id => {
    if (!topics.some(topic => topic.id === id)) return Promise.reject(new Error("Unknown topic"));
    if (!loads.has(id)) {
      loads.set(id, new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = new URL(`${id}.js`, dataUrl).href;
        script.onload = () => {
          const bank = window.MAD1_QUIZ_BANKS?.[id];
          if (Array.isArray(bank?.questions)) resolve(bank);
          else reject(new Error("Question file could not be read"));
        };
        script.onerror = () => reject(new Error("Question file could not be loaded"));
        document.head.append(script);
      }));
    }
    return loads.get(id);
  };

  window.MAD1QuestionCatalog = Promise.all(topics.map(async topic => {
    const bank = await window.MAD1LoadBank(topic.id);
    const ids = questionIds(bank);
    return { ...topic, ids, count: ids.length };
  })).then(entries => entries.filter(topic => topic.count > 0));
})();
