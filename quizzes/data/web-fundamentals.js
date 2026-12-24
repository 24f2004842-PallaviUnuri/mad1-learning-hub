window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["web-fundamentals"] = {
  questions: [
    {
      id: "foundations-match",
      topic: "Web foundations",
      prompt: "Match each item in Column A with its correct description in Column B.",
      image: "../assets/images/questions/web-fundamentals/matching-foundations.png",
      imageAlt: "Matching question table with items ftp, 127.0.0.1, an HTML b element, a web domain, and @app.route.",
      options: [
        { id: "a", text: "1-B, 2-D, 3-E, 4-A, 5-C" },
        { id: "b", text: "1-B, 2-A, 3-E, 4-D, 5-C" },
        { id: "c", text: "1-A, 2-D, 3-E, 4-B, 5-C" },
        { id: "d", text: "1-B, 2-D, 3-C, 4-A, 5-E" }
      ],
      answer: ["a"],
      explanation: "ftp is a protocol, 127.0.0.1 is the loopback IP, <b> is an HTML element, the seek address is a web domain, and @app.route is a decorator."
    },
    {
  "id": "6406532128239",
  "type": "multiple",
  "topic": "Document Object Model (DOM)",
  "prompt": "Which of the following statements are true about DOM? Assume the JavaScript runs after the HTML has been parsed.",
  "options": [
    {
      "id": "a",
      "text": "Changing the DOM value changes the HTML source file."
    },
    {
      "id": "b",
      "text": "JS can interact with DOM elements."
    },
    {
      "id": "c",
      "text": "DOM is created before the JS is executed."
    },
    {
      "id": "d",
      "text": "DOM is created after the JS is executed."
    },
    {
      "id": "e",
      "text": "HTML and DOM are identical."
    }
  ],
  "answer": ["b", "c"],
  "explanation": "JavaScript can interact with DOM elements. Under the stated assumption, the DOM has been created before the script runs. Changing the DOM does not change the original HTML source file, and the DOM is a representation of the HTML."
}
  ]
};
