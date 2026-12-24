const quizRoot = document.querySelector("#quizApp");
const quizParameters = new URLSearchParams(window.location.search);
const reviewMode = ["bookmarks", "mistakes"].includes(quizParameters.get("mode")) ? quizParameters.get("mode") : null;
const requestedTopic = quizParameters.get("topic") || (quizParameters.has("section") ? "" : "web-fundamentals");
let currentTopic = (window.MAD1_TOPICS || []).find(topic => topic.id === requestedTopic);
const sourceTopics = new Map();

if (quizRoot && reviewMode) {
  currentTopic = reviewMode === "bookmarks"
    ? { title: "Saved Questions", description: "Practise the questions you bookmarked." }
    : { title: "Review Mistakes", description: "Retry questions you most recently answered incorrectly." };
  document.title = `${currentTopic.title} | MAD Learning Hub`;
  window.MAD1QuestionCatalog.then(topics => {
    const state = window.MAD1Progress.read();
    const selected = new Set(reviewMode === "bookmarks" ? state.bookmarks
      : Object.keys(state.results).filter(id => state.results[id].correct === false));
    const questions = [];
    (window.MAD1_TOPICS || []).forEach(topic => {
      const bank = window.MAD1_QUIZ_BANKS[topic.id];
      const matches = bank.questions.filter(q => selected.has(q.id) && q.answer?.length);
      const parents = new Set(matches.map(q => q.parentId).filter(Boolean));
      bank.questions.forEach(q => {
        sourceTopics.set(q.id, topic.id);
        if (selected.has(q.id) && q.answer?.length || parents.has(q.id)) questions.push(q);
      });
    });
    if (questions.length) renderQuiz({ questions });
    else quizRoot.innerHTML = `<div class="quiz-heading"><p class="section-kicker">YOUR PRACTICE</p><h1>${currentTopic.title}</h1><p>${reviewMode === "bookmarks" ? "Bookmark questions during practice to find them here." : "Questions you answer incorrectly will appear here."}</p></div><a class="button button-primary" href="index.html">Browse topics</a>`;
  }).catch(() => { quizRoot.textContent = "Questions could not be loaded. Please refresh the page."; });
} else if (quizRoot && currentTopic) {
  document.title = `${currentTopic.title} Practice | MAD Learning Hub`;
  window.MAD1LoadBank(currentTopic.id).then(bank => {
    bank.questions.forEach(q => sourceTopics.set(q.id, currentTopic.id));
    renderQuiz(bank);
  }).catch(() => {
    quizRoot.textContent = "This topic’s questions could not be loaded. Return to the practice topics and try again.";
  });
} else if (quizRoot) {
  renderQuiz(null);
}

function renderQuiz(quizData) {

if (quizRoot && quizData && quizData.questions.length) {
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const formatText = value => escapeHTML(String(value).replace(/\\r\\n|\\n|\\r/g, "\n"));
  const isMultiple = question => question.type === "multiple" || question.type === "multi-select" || (question.answer?.length || 0) > 1;
  const renderImages = (images, defaultAlt, className) => (Array.isArray(images) ? images : []).map((image, index) => {
    const item = typeof image === "string" ? { src: image } : image;
    if (!item?.src) return "";
    const alt = item.alt || `${defaultAlt} ${index + 1}`;
    return `<figure class="${className}"><img src="${escapeHTML(item.src)}" alt="${escapeHTML(alt)}" loading="lazy">${item.caption ? `<figcaption>${escapeHTML(item.caption)}</figcaption>` : ""}</figure>`;
  }).join("");
  const gradableQuestions = quizData.questions.filter(question => (question.type === "numeric" || question.options?.length) && question.answer?.length);
  const renderPreview = value => {
    const template = document.createElement("template");
    template.innerHTML = value;
    const allowed = new Set(["ol", "ul", "li", "p", "span", "strong", "em", "code", "br"]);
    const previewStyle = node => {
      const style = node.style;
      const declarations = [];
      const color = /^(#[\da-f]{3,8}|rgba?\([\d\s,.%]+\)|[a-z]{1,20})$/i;
      const length = /^\d{1,3}(?:\.\d+)?px$/;
      const add = (property, value, pattern) => {
        if (value && pattern.test(value)) declarations.push(`${property}:${value}`);
      };
      add("background-color", style.backgroundColor, color);
      add("color", style.color, color);
      if (style.padding && style.padding.split(/\s+/).every(part => length.test(part))) {
        declarations.push(`padding:${style.padding}`);
      }
      add("border-radius", style.borderRadius, length);
      add("border-left-width", style.borderLeftWidth, length);
      if (style.borderLeftStyle === "solid") declarations.push("border-left-style:solid");
      add("border-left-color", style.borderLeftColor, color);
      add("font-size", style.fontSize, length);
      if (["inline", "inline-block", "block"].includes(style.display)) declarations.push(`display:${style.display}`);
      if (["uppercase", "lowercase", "capitalize", "none"].includes(style.textTransform)) {
        declarations.push(`text-transform:${style.textTransform}`);
      }
      return declarations.length ? ` style="${escapeHTML(declarations.join(";"))}"` : "";
    };
    const renderNode = node => {
      if (node.nodeType === Node.TEXT_NODE) return escapeHTML(node.textContent);
      if (node.nodeType !== Node.ELEMENT_NODE) return "";
      const tag = node.tagName.toLowerCase();
      if (tag === "script" || tag === "style") return "";
      const content = [...node.childNodes].map(renderNode).join("");
      if (tag === "a") return `<span class="preview-link">${content}</span>`;
      if (tag === "br") return "<br>";
      if (tag === "pre") return `<pre class="preview-code"${previewStyle(node)}>${content}</pre>`;
      if (tag === "code") return `<code${previewStyle(node)}>${content}</code>`;
      if (tag === "div" || tag === "span") return `<span class="preview-box"${previewStyle(node)}>${content}</span>`;
      return allowed.has(tag) ? `<${tag}>${content}</${tag}>` : content;
    };
    return [...template.content.childNodes].map(renderNode).join("");
  };

  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${escapeHTML(currentTopic.title)}</h1>
      <p>${escapeHTML(currentTopic.description)}</p>
      <p class="quiz-question-count">${gradableQuestions.length} ${gradableQuestions.length === 1 ? "question" : "questions"}</p>
      <div class="quiz-progress" aria-live="polite">Choose your answers, then check your work.</div>
      <div class="quiz-check-mode" role="group" aria-label="Answer checking mode">
        <span>Check mode</span>
        <div class="quiz-mode-buttons">
          <button type="button" data-mode="all" aria-pressed="true">All answers</button>
          <button type="button" data-mode="individual" aria-pressed="false">One by one</button>
        </div>
      </div>
    </div>
    <form id="quizForm">
      ${quizData.questions.map((question, index) => `
        <fieldset class="quiz-question" data-question="${escapeHTML(question.id)}">
          <legend><span class="question-number">${question.type === "numeric" || question.options?.length ? String(index + 1).padStart(2, "0") : "✦"}</span><span>${escapeHTML(question.topic)}</span></legend>
          ${gradableQuestions.includes(question) ? `<button type="button" class="bookmark-question" aria-pressed="${window.MAD1Progress.bookmarked(question.id)}">${window.MAD1Progress.bookmarked(question.id) ? "★ Saved" : "☆ Bookmark"}</button>` : ""}
          <p class="question-prompt">${formatText(question.prompt)}</p>
          ${question.code ? `<div class="quiz-code-card">
            <div class="code-card-head"><span>Code example</span><button type="button" class="quiz-copy-button" aria-live="polite">Copy code</button></div>
            <pre class="question-code"><code>${escapeHTML(question.code)}</code></pre>
          </div>` : ""}
          ${question.supportingText ? `<p class="question-supporting">${formatText(question.supportingText)}</p>` : ""}
          ${question.image ? `<figure class="question-image"><img src="${escapeHTML(question.image)}" alt="${escapeHTML(question.imageAlt || "Question image")}" loading="lazy"><figcaption>Question reference image</figcaption></figure>` : ""}
          ${renderImages(question.images, "Question reference image", "question-image")}
          ${question.type === "numeric" ? '<label class="numeric-answer">Your answer <input type="number" step="any" placeholder="Enter a number"></label>' : ""}
          ${question.options?.length ? `<p class="selection-hint">${isMultiple(question) ? "Select all that apply" : "Select one answer"}</p>` : ""}
          <div class="answer-list">
            ${(question.options || []).map(option => `
              <label class="answer-option">
                <input type="${isMultiple(question) ? "checkbox" : "radio"}" name="${escapeHTML(question.id)}" value="${escapeHTML(option.id)}">
                <span class="answer-option-content">
                  ${option.text ? `<span>${formatText(option.text)}</span>` : ""}
                  ${option.code ? `<code>${escapeHTML(option.code)}</code>` : ""}
                  ${option.previewHtml ? `<span class="option-preview${/<pre(?:\s|>)/i.test(option.previewHtml) ? " has-code" : ""}${/<div(?:\s|>)/i.test(option.previewHtml) ? " has-box" : ""}">${renderPreview(option.previewHtml)}</span>` : ""}
                  ${option.image ? `<img src="${escapeHTML(option.image)}" alt="${escapeHTML(option.imageAlt || "Answer option image")}" loading="lazy">` : ""}
                  ${renderImages(option.images, "Answer option image", "option-image")}
                </span>
              </label>
            `).join("")}
          </div>
          ${gradableQuestions.includes(question) ? '<button type="button" class="button button-secondary check-question" hidden>Check this answer</button>' : ""}
          <div class="question-feedback" aria-live="polite" hidden></div>
        </fieldset>
      `).join("")}
      <div class="quiz-actions"><button type="submit" class="button button-primary check-all">Check all answers <span>✓</span></button><button type="button" id="resetQuiz" class="button button-secondary">Try again</button></div>
      <p id="quizResult" class="quiz-result" aria-live="polite"></p>
    </form>
  `;

  const form = quizRoot.querySelector("#quizForm");
  const copyTimers = new WeakMap();
  quizRoot.querySelectorAll(".quiz-copy-button").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.closest(".quiz-code-card").querySelector("code").textContent;
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(code);
          copied = true;
        }
      } catch {
        // Try the selection fallback when clipboard access is unavailable.
      }
      if (!copied) {
        const field = document.createElement("textarea");
        field.value = code;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        } finally {
          field.remove();
          button.focus();
        }
      }
      button.textContent = copied ? "Copied!" : "Copy unavailable";
      clearTimeout(copyTimers.get(button));
      copyTimers.set(button, setTimeout(() => { button.textContent = "Copy code"; }, 1800));
    });
  });
  const checkedResults = new Map();
  const celebratedQuestions = new Set();
  let celebrationTimer;
  let celebrationLayer;
  const celebrateCorrect = ids => {
    const newlyCorrect = ids.filter(id => checkedResults.get(id) === true && !celebratedQuestions.has(id));
    if (!newlyCorrect.length) return;
    newlyCorrect.forEach(id => celebratedQuestions.add(id));
    clearTimeout(celebrationTimer);
    celebrationLayer?.remove();
    celebrationLayer = document.createElement("div");
    celebrationLayer.className = "celebration-layer";
    const message = document.createElement("div");
    message.className = "celebration-message";
    message.setAttribute("role", "status");
    message.textContent = newlyCorrect.length === 1 ? "Correct! Nice work!" : `Nice work! ${newlyCorrect.length} correct answers!`;
    celebrationLayer.append(message);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const confetti = document.createElement("div");
      confetti.className = "celebration-confetti";
      confetti.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 32; i++) {
        const piece = document.createElement("i");
        piece.style.setProperty("--x", `${Math.random() * 100}vw`);
        piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
        piece.style.setProperty("--turn", `${Math.random() * 720 - 360}deg`);
        piece.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
        piece.style.setProperty("--piece-color", ["#D39A48", "#568A71", "#D47D63", "#8D78B5"][i % 4]);
        confetti.append(piece);
      }
      celebrationLayer.append(confetti);
    }
    document.body.append(celebrationLayer);
    celebrationTimer = setTimeout(() => celebrationLayer?.remove(), 2400);
  };
  const questionsById = new Map(gradableQuestions.map(question => [question.id, question]));
  let checkMode = "all";
  const updateProgress = () => {
    const answered = checkedResults.size;
    const correct = [...checkedResults.values()].filter(Boolean).length;
    quizRoot.querySelector(".quiz-progress").textContent = answered
      ? `${answered} of ${gradableQuestions.length} checked · ${correct} correct`
      : checkMode === "individual" ? "Check each answer when you’re ready." : "Choose your answers, then check your work.";
    return { answered, correct };
  };
  const gradeQuestion = question => {
      const fieldset = form.querySelector(`[data-question="${CSS.escape(question.id)}"]`);
      checkedResults.delete(question.id);
      if (question.type === "numeric") {
        const input = fieldset.querySelector(".numeric-answer input");
        const feedback = fieldset.querySelector(".question-feedback");
        feedback.hidden = false;
        if (input.value.trim() === "" || !Number.isFinite(input.valueAsNumber)) {
          feedback.className = "question-feedback needs-answer";
          feedback.textContent = "Enter a number to see the explanation.";
          return;
        }
        const matches = question.answer.some(answer => Number(answer) === input.valueAsNumber);
        checkedResults.set(question.id, matches);
        window.MAD1Progress.record(question.id, sourceTopics.get(question.id), matches);
        feedback.className = `question-feedback ${matches ? "is-correct" : "is-wrong"}`;
        feedback.textContent = `${matches ? "Correct." : `Not quite. Correct answer: ${question.answer.join(" or ")}.`} ${question.explanation}`;
        return;
      }
      const selected = [...fieldset.querySelectorAll(".answer-option input:checked")];
      const feedback = fieldset.querySelector(".question-feedback");
      const labels = [...fieldset.querySelectorAll(".answer-option")];
      labels.forEach(label => label.classList.remove("is-correct", "is-wrong"));
      feedback.hidden = false;

      if (!selected.length) {
        feedback.className = "question-feedback needs-answer";
        feedback.textContent = "Choose an answer to see the explanation.";
        return;
      }

      const selectedIds = selected.map(input => input.value);
      const isCorrect = selectedIds.length === question.answer.length && question.answer.every(id => selectedIds.includes(id));
      checkedResults.set(question.id, isCorrect);
      window.MAD1Progress.record(question.id, sourceTopics.get(question.id), isCorrect);
      labels.forEach(label => {
        const input = label.querySelector("input");
        if (question.answer.includes(input.value)) label.classList.add("is-correct");
        else if (input.checked) label.classList.add("is-wrong");
      });
      feedback.className = `question-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
      feedback.textContent = `${isCorrect ? "Correct." : `Not quite. Correct answer: ${question.answer.map(id => question.options.find(option => option.id === id)?.text || `Option ${id.toUpperCase()}`).join(", ")}.`} ${question.explanation}`;
  };

  const clearQuestionFeedback = fieldset => {
    const feedback = fieldset.querySelector(".question-feedback");
    feedback.hidden = true;
    feedback.textContent = "";
    fieldset.querySelectorAll(".answer-option").forEach(label => label.classList.remove("is-correct", "is-wrong"));
    checkedResults.delete(fieldset.dataset.question);
  };
  const setCheckMode = mode => {
    checkMode = mode;
    quizRoot.querySelectorAll("[data-mode]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    form.querySelectorAll(".check-question").forEach(button => { button.hidden = mode !== "individual"; });
    form.querySelector(".check-all").hidden = mode !== "all";
    form.querySelectorAll(".quiz-question").forEach(clearQuestionFeedback);
    quizRoot.querySelector("#quizResult").textContent = "";
    updateProgress();
  };
  quizRoot.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.mode !== checkMode) setCheckMode(button.dataset.mode);
    });
  });
  form.addEventListener("click", event => {
    const bookmark = event.target.closest(".bookmark-question");
    if (bookmark) {
      const id = bookmark.closest(".quiz-question").dataset.question;
      window.MAD1Progress.toggleBookmark(id);
      const saved = window.MAD1Progress.bookmarked(id);
      bookmark.setAttribute("aria-pressed", String(saved));
      bookmark.textContent = saved ? "★ Saved" : "☆ Bookmark";
      if (reviewMode === "bookmarks" && !saved) {
        const field = bookmark.closest(".quiz-question");
        const index = gradableQuestions.findIndex(question => question.id === id);
        if (index >= 0) gradableQuestions.splice(index, 1);
        questionsById.delete(id);
        checkedResults.delete(id);
        field.remove();
        form.querySelectorAll(".quiz-question").forEach(context => {
          if (!questionsById.has(context.dataset.question) &&
              !gradableQuestions.some(question => question.parentId === context.dataset.question)) context.remove();
        });
        quizRoot.querySelector(".quiz-question-count").textContent = `${gradableQuestions.length} saved questions`;
        if (!gradableQuestions.length) {
          quizRoot.querySelector("#quizResult").textContent = "No saved questions remain. Browse topics to bookmark more.";
        }
        updateProgress();
      }
      return;
    }
    const button = event.target.closest(".check-question");
    if (!button) return;
    const question = questionsById.get(button.closest(".quiz-question").dataset.question);
    if (question) {
      gradeQuestion(question);
      celebrateCorrect([question.id]);
    }
    updateProgress();
  });
  form.addEventListener("input", event => {
    const fieldset = event.target.closest(".quiz-question");
    if (!fieldset || !event.target.matches("input")) return;
    clearQuestionFeedback(fieldset);
    quizRoot.querySelector("#quizResult").textContent = "";
    updateProgress();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (checkMode !== "all") return;
    gradableQuestions.forEach(gradeQuestion);
    celebrateCorrect(gradableQuestions.map(question => question.id));
    const { answered, correct } = updateProgress();

    const result = quizRoot.querySelector("#quizResult");
    result.textContent = answered === gradableQuestions.length
      ? `You got ${correct} of ${gradableQuestions.length} correct.`
      : `You answered ${answered} of ${gradableQuestions.length}. Answer the remaining questions and check again.`;
  });

  quizRoot.querySelector("#resetQuiz").addEventListener("click", () => {
    form.reset();
    celebratedQuestions.clear();
    clearTimeout(celebrationTimer);
    celebrationLayer?.remove();
    form.querySelectorAll(".quiz-question").forEach(clearQuestionFeedback);
    quizRoot.querySelector("#quizResult").textContent = "";
    updateProgress();
  });

  if (!reviewMode && currentTopic) {
    const fields = [...form.querySelectorAll(".quiz-question")].filter(field => questionsById.has(field.dataset.question));
    const hashId = new URLSearchParams(window.location.hash.slice(1)).get("question");
    if (hashId) {
      const field = fields.find(item => item.dataset.question === hashId);
      if (field) requestAnimationFrame(() => field.scrollIntoView({ block: "start" }));
    }
    let visitTimer;
    const rememberVisible = () => {
      const field = fields.find(item => item.getBoundingClientRect().bottom > 110);
      if (field) window.MAD1Progress.visit(currentTopic.id, field.dataset.question);
    };
    window.addEventListener("scroll", () => {
      clearTimeout(visitTimer);
      visitTimer = setTimeout(rememberVisible, 250);
    }, { passive: true });
    form.addEventListener("focusin", event => {
      const field = event.target.closest(".quiz-question");
      if (field && questionsById.has(field.dataset.question)) window.MAD1Progress.visit(currentTopic.id, field.dataset.question);
    });
    if (!hashId) rememberVisible();
  }
}

if (quizRoot && (!quizData || !quizData.questions.length)) {
  const sectionName = currentTopic?.title || "Unknown topic";
  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${String(sectionName).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])}</h1>
      <p>${currentTopic ? "No questions have been added to this topic yet." : "Choose a topic from the practice library."}</p>
      ${currentTopic ? '<p class="quiz-question-count">0 questions</p>' : ""}
    </div>
    <div class="quiz-empty">
      <span class="note-emoji">✦</span>
      <h2>${currentTopic ? "Questions coming soon" : "Topic not found"}</h2>
      <p>${currentTopic ? "There are no practice questions in this topic yet." : "Select an available topic from the practice library."}</p>
      <a href="index.html">← Back to all practice topics</a>
    </div>
  `;
}
}
