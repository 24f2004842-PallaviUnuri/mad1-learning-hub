window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS.css = {
  questions: [
    {
      id: "css-specificity",
      topic: "CSS specificity",
      prompt: "Consider this HTML and CSS. Which statements about the final text color are correct?",
      code: "<!DOCTYPE html>\n<html lang=\"en\">\n  <style>\n    p { color: blue; }\n    #mypara { color: red; }\n  </style>\n  <body>\n    <p id=\"mypara\" style=\"color: green\">IIT BS Degree</p>\n  </body>\n</html>",
      image: "../assets/images/questions/css/css-specificity.png",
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
    },
    {
  "id": "6406532128216",
  "topic": "CSS specificity and cascade",
  "prompt": "Read the following statements about \"index.html\" and choose the correct option. Statement 1: Internal element selector blue will be overridden by ID selector red. Statement 2: Internal ID selector red will be overridden by inline styling green.",
  "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <style>\n    p {\n      color: blue;\n    }\n    #mypara {\n      color: red;\n    }\n  </style>\n</head>\n<body>\n  <p id=\"mypara\" style=\"color: green\">IIT BS Degree</p>\n</body>\n</html>",
  "options": [
    {
      "id": "a",
      "text": "Both statements are incorrect."
    },
    {
      "id": "b",
      "text": "Both statements are correct."
    },
    {
      "id": "c",
      "text": "Statement 1 is incorrect, but statement 2 is correct."
    },
    {
      "id": "d",
      "text": "Statement 2 is incorrect, but statement 1 is correct."
    }
  ],
  "answer": ["b"],
  "explanation": "In CSS specificity, inline styles (green) override ID selectors (red), which in turn override element selectors (blue). Therefore, both Statement 1 and Statement 2 are correct."
}
  ]
};
