window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["html"] = {
  questions: [{
  "id": "6406532128244",
  "topic": "HTML block vs inline elements",
  "prompt": "Which of the following statements correctly describes how the elements will be displayed by default in a browser?",
  "code": "<div>\n  <h1>Content 1</h1>\n  <p>Content 2</p>\n  <span>Content 3</span>\n  <span>Content 4</span>\n</div>",
  "options": [
    {
      "id": "a",
      "text": "The content of all elements will appear on the same line as they are inline elements."
    },
    {
      "id": "b",
      "text": "The content of <h1>, <p> and <span> tags will start on new lines as they are block elements."
    },
    {
      "id": "c",
      "text": "The content of <h1> and <p> tags will start on new lines, others will display inline."
    },
    {
      "id": "d",
      "text": "The content of <span> tags will start on new lines, others will display inline."
    }
  ],
  "answer": ["c"],
  "explanation": "<h1> and <p> are block-level elements by default, so they start on new lines, while <span> is an inline element and stays on the same line."
},{
  "id": "6406532128227",
  "type": "multiple",
  "topic": "HTML forms and input attributes",
  "prompt": "Which of the following statements are true in the context of HTML forms?",
  "options": [
    {
      "id": "a",
      "text": "<button> default type is \"submit\"."
    },
    {
      "id": "b",
      "text": "\"read-only\" inputs are not submitted."
    },
    {
      "id": "c",
      "text": "\"disabled\" inputs are not submitted."
    },
    {
      "id": "d",
      "text": "\"required\" works on <input type='hidden'>."
    }
  ],
  "answer": ["a", "c"],
  "explanation": "Inside a form, a button defaults to submit. Disabled inputs are omitted from form data, read-only inputs are still submitted, and required does not apply to hidden inputs."
},{
  "id": "6406531231111",
  "type": "single",
  "topic": "HTML accessibility principles",
  "prompt": "Which accessibility principle is most directly supported by the label and associated help text?",
  "options": [
    {
      "id": "a",
      "text": "Perceivable"
    },
    {
      "id": "b",
      "text": "Operable"
    },
    {
      "id": "c",
      "text": "Understandable"
    },
    {
      "id": "d",
      "text": "Robust"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "The descriptive label and help text make the input's purpose understandable.",
  "code": "<form>\n  <label for=\"search-input\">Search for a word:</label>\n  <input type=\"text\" id=\"search-input\" placeholder=\"Type a word to search\"\n         aria-describedby=\"search-help\" required />\n  <small id=\"search-help\">Enter a word to find relevant results.</small>\n  <button type=\"submit\">Start Search</button>\n</form>"
}
]
};
