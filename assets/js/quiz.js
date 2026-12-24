const quizRoot = document.querySelector("#quizApp");
const quizParameters = new URLSearchParams(window.location.search);
const requestedTopic = quizParameters.get("topic") || (quizParameters.has("section") ? "" : "web-fundamentals");
const currentTopic = (window.MAD1_TOPICS || []).find(topic => topic.id === requestedTopic);

if (quizRoot && currentTopic) {
  document.title = `${currentTopic.title} Practice | MAD Learning Hub`;
  const bankScript = document.createElement("script");
  bankScript.src = `data/${currentTopic.id}.js`;
  bankScript.onload = () => {
    const bank = window.MAD1_QUIZ_BANKS?.[currentTopic.id];
    if (!bank || !Array.isArray(bank.questions)) {
      quizRoot.textContent = "This topic’s question file could not be read. Please choose another topic.";
      return;
    }
    renderQuiz(bank);
  };
  bankScript.onerror = () => {
    quizRoot.textContent = "This topic’s questions could not be loaded. Return to the practice topics and try again.";
  };
  document.head.append(bankScript);
} else if (quizRoot) {
  renderQuiz(null);
}

function renderQuiz(quizData) {

if (quizRoot && quizData && quizData.questions.length) {
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const formatText = value => escapeHTML(String(value).replace(/\\r\\n|\\n|\\r/g, "\n"));

  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${escapeHTML(currentTopic.title)}</h1>
      <p>${escapeHTML(currentTopic.description)}</p>
      <div class="quiz-progress" aria-live="polite">Choose one answer for each question, then check your work.</div>
    </div>
    <form id="quizForm">
      ${quizData.questions.map((question, index) => `
        <fieldset class="quiz-question" data-question="${escapeHTML(question.id)}">
          <legend><span class="question-number">${String(index + 1).padStart(2, "0")}</span><span>${escapeHTML(question.topic)}</span></legend>
          <p class="question-prompt">${formatText(question.prompt)}</p>
          ${question.code ? `<div class="quiz-code-card">
            <div class="code-card-head"><span>Code example</span><button type="button" class="quiz-copy-button" aria-live="polite">Copy code</button></div>
            <pre class="question-code"><code>${escapeHTML(question.code)}</code></pre>
          </div>` : ""}
          ${question.supportingText ? `<p class="question-supporting">${formatText(question.supportingText)}</p>` : ""}
          ${question.image ? `<figure class="question-image"><img src="${escapeHTML(question.image)}" alt="${escapeHTML(question.imageAlt || "Question image")}" loading="lazy"><figcaption>Question reference image</figcaption></figure>` : ""}
          <div class="answer-list">
            ${question.options.map(option => `
              <label class="answer-option">
                <input type="radio" name="${escapeHTML(question.id)}" value="${escapeHTML(option.id)}">
                <span class="answer-option-content">
                  ${option.text ? `<span>${formatText(option.text)}</span>` : ""}
                  ${option.code ? `<code>${escapeHTML(option.code)}</code>` : ""}
                  ${option.image ? `<img src="${escapeHTML(option.image)}" alt="${escapeHTML(option.imageAlt || "Answer option image")}" loading="lazy">` : ""}
                </span>
              </label>
            `).join("")}
          </div>
          <div class="question-feedback" aria-live="polite" hidden></div>
        </fieldset>
      `).join("")}
      <div class="quiz-actions"><button type="submit" class="button button-primary">Check answers <span>✓</span></button><button type="button" id="resetQuiz" class="button button-secondary">Try again</button></div>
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
  form.addEventListener("submit", event => {
    event.preventDefault();
    let answered = 0;
    let correct = 0;

    quizData.questions.forEach(question => {
      const fieldset = form.querySelector(`[data-question="${CSS.escape(question.id)}"]`);
      const selected = fieldset.querySelector(`input[name="${CSS.escape(question.id)}"]:checked`);
      const feedback = fieldset.querySelector(".question-feedback");
      const labels = [...fieldset.querySelectorAll(".answer-option")];
      labels.forEach(label => label.classList.remove("is-correct", "is-wrong"));
      feedback.hidden = false;

      if (!selected) {
        feedback.className = "question-feedback needs-answer";
        feedback.textContent = "Choose an answer to see the explanation.";
        return;
      }

      answered++;
      const isCorrect = question.answer.includes(selected.value);
      if (isCorrect) correct++;
      selected.closest(".answer-option").classList.add(isCorrect ? "is-correct" : "is-wrong");
      feedback.className = `question-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
      feedback.textContent = `${isCorrect ? "Correct." : `Not quite. Correct answer: ${question.answer.map(id => question.options.find(option => option.id === id)?.text || id).join(", ")}.`} ${question.explanation}`;
    });

    const result = quizRoot.querySelector("#quizResult");
    result.textContent = answered === quizData.questions.length
      ? `You got ${correct} of ${quizData.questions.length} correct.`
      : `You answered ${answered} of ${quizData.questions.length}. Answer the remaining questions and check again.`;
    quizRoot.querySelector(".quiz-progress").textContent = `${answered} of ${quizData.questions.length} answered`;
  });

  quizRoot.querySelector("#resetQuiz").addEventListener("click", () => {
    form.reset();
    form.querySelectorAll(".question-feedback").forEach(feedback => { feedback.hidden = true; feedback.textContent = ""; });
    form.querySelectorAll(".answer-option").forEach(label => label.classList.remove("is-correct", "is-wrong"));
    quizRoot.querySelector("#quizResult").textContent = "";
    quizRoot.querySelector(".quiz-progress").textContent = "Choose one answer for each question, then check your work.";
  });
}

if (quizRoot && (!quizData || !quizData.questions.length)) {
  const sectionName = currentTopic?.title || "Unknown topic";
  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${String(sectionName).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])}</h1>
      <p>${currentTopic ? "No questions have been added to this topic yet." : "Choose a topic from the practice library."}</p>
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
