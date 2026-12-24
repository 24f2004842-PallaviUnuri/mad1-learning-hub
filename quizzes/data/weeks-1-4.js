// Add the Weeks 1–4 questions to this section's own file.
window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["weeks-1-4"] = {
  title: "Weeks 1–4 practice",
  description: "A short mixed set to practise web foundations, logging, and CSS specificity.",
  sourceFile: "quizzes/data/weeks-1-4.js",
  questions: [
    {
      id: "foundations-match",
      topic: "Web foundations",
      prompt: "Match each item in Column A with its correct description in Column B.",
      image: "../assets/images/questions/mad1/matching-foundations.png",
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
      id: "logging-purpose",
      topic: "Logging",
      prompt: "Logging is typically used for what purpose?",
      options: [
        { id: "a", text: "Detect unusual activity on the server." },
        { id: "b", text: "Block unauthorized access." },
        { id: "c", text: "Enforce HTTPS connections." },
        { id: "d", text: "Convert HTTP to HTTPS." }
      ],
      answer: ["a"],
      explanation: "Logs record events and activity. Reviewing them can help identify errors or unusual behaviour; logging alone does not block access or enforce HTTPS."
    },
    {
      id: "css-specificity",
      topic: "CSS specificity",
      prompt: "Consider this HTML and CSS. Which statements about the final text color are correct?",
      code: "<!DOCTYPE html>\n<html lang=\"en\">\n  <style>\n    p { color: blue; }\n    #mypara { color: red; }\n  </style>\n  <body>\n    <p id=\"mypara\" style=\"color: green\">IIT BS Degree</p>\n  </body>\n</html>",
      image: "../assets/images/questions/mad1/css-specificity.png",
      imageAlt: "Screenshot of HTML with an element selector setting blue, an ID selector setting red, and inline styling setting green.",
      supportingText: "Statement 1: The ID selector overrides the element selector. Statement 2: Inline styling overrides the ID selector.",
      options: [
        { id: "a", text: "Both statements are incorrect." },
        { id: "b", text: "Both statements are correct." },
        { id: "c", text: "Statement 1 is incorrect, but statement 2 is correct." },
        { id: "d", text: "Statement 2 is incorrect, but statement 1 is correct." }
      ],
      answer: ["b"],
      explanation: "The ID selector has higher specificity than the p element selector, and the inline style takes precedence over both here. The final text color is green."
    }
  ]
};
