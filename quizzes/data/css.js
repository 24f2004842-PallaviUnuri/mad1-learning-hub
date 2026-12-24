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
},
{
  "id": "6406532265557",
  "type": "single",
  "topic": "CSS selector specificity",
  "prompt": "What color will the text \"Hello World\" be rendered in?",
  "code": "/* CSS */\np { color: red; }\ndiv p { color: green; }\n.text { color: blue; }\n#main { color: orange; }\n\n<!-- HTML -->\n<div>\n  <p id=\"main\" class=\"text\">Hello World</p>\n</div>",
  "options": [
    {
      "id": "a",
      "text": "Orange"
    },
    {
      "id": "b",
      "text": "Red"
    },
    {
      "id": "c",
      "text": "Green"
    },
    {
      "id": "d",
      "text": "Blue"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The ID selector #main has higher specificity than the element, descendant, and class selectors."
},
{
  "id": "6406531404637",
  "type": "single",
  "topic": "CSS specificity and inline styles",
  "prompt": "What are the final color and font size of \"Paragraph 5\"?",
  "code": "<style>\n  p { color: blue; font-size: 16px; font-weight: normal; }\n  .highlight { color: red; font-weight: bold; }\n  #special { color: green; font-size: 20px; }\n  p.highlight { color: orange; }\n</style>\n<p class=\"highlight\" id=\"special\" style=\"color: purple; font-size: 14px;\">\n  Paragraph 5\n</p>",
  "options": [
    {
      "id": "a",
      "text": "Green, 20px"
    },
    {
      "id": "b",
      "text": "Orange, 14px"
    },
    {
      "id": "c",
      "text": "Purple, 20px"
    },
    {
      "id": "d",
      "text": "Purple, 14px"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The normal inline declarations override the normal stylesheet declarations for both properties."
},
{
  "id": "6406531404640",
  "type": "single",
  "topic": "CSS descendant selector specificity",
  "prompt": "What is the text color of the paragraph?",
  "code": "<style>\n  p { color: blue; }\n  p.important { color: red; }\n  #main p.important { color: green; }\n</style>\n<div id=\"main\">\n  <p class=\"important\">Hello World!</p>\n</div>",
  "options": [
    {
      "id": "a",
      "text": "Blue"
    },
    {
      "id": "b",
      "text": "Red"
    },
    {
      "id": "c",
      "text": "Green"
    },
    {
      "id": "d",
      "text": "Black"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "The #main p.important selector includes an ID and has higher specificity than p or p.important."
},
{
  "id": "6406531423233",
  "type": "single",
  "topic": "CSS box border",
  "prompt": "Which CSS rule adds a black border to the orange box?",
  "code": "<div id=\"mybox\">IITM Online Degree</div>",
  "options": [
    {
      "id": "a",
      "code": "#mybox { width: 140px; height: 40px; background-color: orange; stroke: black; }"
    },
    {
      "id": "b",
      "code": "#mybox { width: 140px; height: 40px; background-color: orange; border-colour: 1px solid black; }"
    },
    {
      "id": "c",
      "code": "#mybox { width: 140px; height: 40px; background-color: orange; foreground-color: black; }"
    },
    {
      "id": "d",
      "code": "#mybox { width: 140px; height: 40px; background-color: orange; border: 1px solid black; }"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The border shorthand specifies width, style, and color. The solid style makes the border visible."
},
{
  "id": "6406531231113",
  "type": "single",
  "topic": "CSS important and specificity",
  "prompt": "Which colors are rendered for Text1, Text2, Text3 and Text4 respectively?",
  "options": [
    {
      "id": "a",
      "text": "blue, green, grey, red"
    },
    {
      "id": "b",
      "text": "red, grey, grey, blue"
    },
    {
      "id": "c",
      "text": "red, green, grey, blue"
    },
    {
      "id": "d",
      "text": "green, red, blue, grey"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "The red class uses !important and overrides the normal ID rule. Text3 matches the ID rule; Text1 and Text4 use their class colors. Repeated IDs are invalid HTML but CSS still matches both.",
  "code": "<style>\nbody { text-align: center; }\np { font-size: 30px; color: black; }\n.blue { color: red; }\n.red { color: green !important; }\n.green { color: blue; }\n#myId { color: grey; }\n</style>\n<p class=\"blue\">Text1</p>\n<p class=\"red\" id=\"myId\">Text2</p>\n<p class=\"green\" id=\"myId\">Text3</p>\n<p class=\"green\">Text4</p>"
}
]
};
