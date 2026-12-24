const quizRoot = document.querySelector("#quizApp");
const requestedSection = new URLSearchParams(window.location.search).get("section") || "weeks-1-4";
const quizData = window.MAD1_QUIZ_BANKS?.[requestedSection];

document.querySelectorAll('.side-nav a[href^="practice.html?section="]').forEach(link => {
  if (link.href.includes(`section=${requestedSection}`)) link.classList.add("active");
});

if (quizRoot && quizData && quizData.questions.length) {
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${escapeHTML(quizData.title)}</h1>
      <p>${escapeHTML(quizData.description)}</p>
      <div class="quiz-progress" aria-live="polite">Choose one answer for each question, then check your work.</div>
    </div>
    <form id="quizForm">
      ${quizData.questions.map((question, index) => `
        <fieldset class="quiz-question" data-question="${escapeHTML(question.id)}">
          <legend><span class="question-number">${String(index + 1).padStart(2, "0")}</span><span>${escapeHTML(question.topic)}</span></legend>
          <p class="question-prompt">${escapeHTML(question.prompt)}</p>
          ${question.code ? `<pre class="question-code"><code>${escapeHTML(question.code)}</code></pre>` : ""}
          ${question.supportingText ? `<p class="question-supporting">${escapeHTML(question.supportingText)}</p>` : ""}
          ${question.image ? `<figure class="question-image"><img src="${escapeHTML(question.image)}" alt="${escapeHTML(question.imageAlt || "Question image")}" loading="lazy"><figcaption>Question reference image</figcaption></figure>` : ""}
          <div class="answer-list">
            ${question.options.map(option => `
              <label class="answer-option">
                <input type="radio" name="${escapeHTML(question.id)}" value="${escapeHTML(option.id)}">
                <span class="answer-option-content">
                  ${option.text ? `<span>${escapeHTML(option.text)}</span>` : ""}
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
    <details class="question-help">
      <summary>How do I add my own question?</summary>
      <ol>
        <li>Open <code>${escapeHTML(quizData.sourceFile)}</code> and copy one question object inside the <code>questions</code> list.</li>
        <li>Give it a new <code>id</code>, then replace its topic, prompt, options, answer, and explanation.</li>
        <li>Use option IDs like <code>a</code>, <code>b</code>, and put the correct ID in <code>answer</code>.</li>
        <li>For a screenshot, save the image under <code>assets/images/questions/mad1/</code> and add its path to <code>image</code>. For code, add a <code>code</code> field.</li>
        <li>Save, refresh this page, and push the changed files to GitHub when you want the live site updated.</li>
      </ol>
      <p>Copy this starter and change the values:</p>
      <pre class="question-code"><code>${escapeHTML(`{
  id: "my-question-01",
  topic: "Topic name",
  prompt: "Write your question here",
  options: [
    { id: "a", text: "First answer" },
    { id: "b", text: "Second answer" }
  ],
  answer: ["a"],
  explanation: "Explain why this is correct."
}`)}</code></pre>
      <p>Example: <code>image: "../assets/images/questions/mad1/my-question.png"</code>. Leave out image or code fields when you don’t need them.</p>
    </details>
  `;

  const form = quizRoot.querySelector("#quizForm");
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
  const sectionName = quizData?.title || "This practice section";
  const sourceLink = quizData?.sourceFile ? quizData.sourceFile.replace(/^quizzes\//, "") : "index.html";
  quizRoot.innerHTML = `
    <div class="quiz-heading">
      <p class="section-kicker">MAD1 · TOPIC PRACTICE</p>
      <h1>${String(sectionName).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])}</h1>
      <p>No questions have been added to this set yet.</p>
    </div>
    <div class="quiz-empty">
      <span class="note-emoji">✦</span>
      <h2>Ready for your questions</h2>
      <p>Add questions to this section’s separate bank file:</p>
      <code>${String(quizData?.sourceFile || "Choose a section from the practice library").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])}</code>
      <p>Copy a question object from <code>quizzes/data/weeks-1-4.js</code> into this file’s <code>questions</code> list, then edit the question and answers.</p>
      <p><a class="button button-primary" href="${sourceLink}">Open the question file <span>↗</span></a></p>
      <a href="index.html">← Back to all practice sections</a>
    </div>
  `;
}
