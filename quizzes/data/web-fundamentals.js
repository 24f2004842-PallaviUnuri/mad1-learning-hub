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
},
{
  "id": "6406532265555",
  "type": "single",
  "topic": "Client and server roles",
  "prompt": "Statement 1: A single physical machine can run client, web server, and database server software simultaneously.\nStatement 2: Client and server describe logical software roles and do not require separate physical machines.\nWhich statements are correct?",
  "options": [
    {
      "id": "a",
      "text": "Only Statement 1"
    },
    {
      "id": "b",
      "text": "Both are incorrect"
    },
    {
      "id": "c",
      "text": "Both are correct"
    },
    {
      "id": "d",
      "text": "Only Statement 2"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "A single machine can host all three roles. The roles describe how software components communicate."
},
{
  "id": "6406532265556",
  "type": "single",
  "topic": "Model–View–Controller flow",
  "prompt": "In a typical web MVC application, what is the flow when a user submits a profile update form?",
  "options": [
    {
      "id": "a",
      "text": "View → Model → Controller → View"
    },
    {
      "id": "b",
      "text": "Controller → Model → View → Controller"
    },
    {
      "id": "c",
      "text": "Model → Controller → View → Model"
    },
    {
      "id": "d",
      "text": "View → Controller → Model → View"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The view submits the request, the controller handles it and updates the model, then the view presents the response."
},
{
  "id": "6406531404638",
  "type": "single",
  "topic": "Web technology matching",
  "prompt": "Match the items in Column A with their roles in Column B.",
  "image": "../assets/images/questions/mad1/6406531404638-matching.png",
  "imageAlt": "Column A: GET, SQLAlchemy, Template, SQLite. Column B: a view/layout, b data storage, c HTTP request method, d object-relational mapping.",
  "options": [
    {
      "id": "a",
      "text": "1-C, 2-A, 3-D, 4-B"
    },
    {
      "id": "b",
      "text": "1-D, 2-C, 3-A, 4-B"
    },
    {
      "id": "c",
      "text": "1-C, 2-D, 3-B, 4-A"
    },
    {
      "id": "d",
      "text": "1-C, 2-D, 3-A, 4-B"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "GET is an HTTP method, SQLAlchemy provides ORM functionality, templates define views, and SQLite stores data."
},
{
  "id": "6406531423227",
  "type": "multiple",
  "topic": "Browser and Flask responsibilities",
  "prompt": "Which tasks are handled by the browser rather than the Flask server?",
  "options": [
    {
      "id": "a",
      "text": "Parsing HTML"
    },
    {
      "id": "b",
      "text": "Auto-filling saved form data"
    },
    {
      "id": "c",
      "text": "URL routing"
    },
    {
      "id": "d",
      "text": "JavaScript execution"
    }
  ],
  "answer": [
    "a",
    "b",
    "d"
  ],
  "explanation": "The browser parses HTML and runs JavaScript. Browser autofill can fill saved form values. Flask handles its server-side route matching."
},
{
  "id": "6406531231128",
  "type": "multiple",
  "topic": "Network communication models",
  "prompt": "Which statements about network communication are correct?",
  "options": [
    {
      "id": "a",
      "text": "TCP is connection-oriented and provides reliable delivery."
    },
    {
      "id": "b",
      "text": "UDP is connectionless and has lower protocol overhead than TCP."
    },
    {
      "id": "c",
      "text": "Proxy servers always establish direct peer-to-peer connections."
    },
    {
      "id": "d",
      "text": "Broadcast sends to all devices in the broadcast domain."
    },
    {
      "id": "e",
      "text": "Unicast is one-to-many communication."
    }
  ],
  "answer": [
    "a",
    "b",
    "d"
  ],
  "explanation": "TCP provides reliable ordered delivery. UDP does not guarantee delivery. Broadcast targets a broadcast domain, while unicast is one-to-one."
}
]
};
