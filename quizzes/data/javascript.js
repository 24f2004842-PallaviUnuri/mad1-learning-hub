window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["javascript"] = {
  questions: [{
  "id": "6406532128238",
  "topic": "DOM manipulation with innerHTML",
  "prompt": "Consider the following HTML/JavaScript code. The above code allows courses to be added dynamically to the <ul> element when the user clicks the \"Add\" Button. What is the most suitable //Missing JS Code snippet given below?",
  "code": "<!-- File name: courses.html -->\n<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <label>Enter course :</label>\n  <input type=\"text\" id=\"txt_course\">\n  <button onclick=\"add_item()\">Add</button><br>\n  Courses:<br>\n  <ul id=\"courses\">\n    <!-- Empty courses-->\n  </ul>\n  <script>\n    function add_item(){\n      course=document.getElementById(\"txt_course\").value;\n      document.getElementById(\"txt_course\").value=\"\";\n      // Missing JS Code snippet\n    }\n  </script>\n</body>\n</html>",
  "image": "../assets/images/questions/mad1/6406532128238-expected-output.png",
  "imageAlt": "Expected output showing Enter course: input, Add button, and Courses list with Java and PDSA",
  "options": [
    {
      "id": "a",
      "code": "courses=document.getElementById(\"txt_course\");\ncourses.innerHTML=courses.innerHTML+\"<li>\"+course+\"</li>\";"
    },
    {
      "id": "b",
      "code": "courses=document.getElementById(\"courses\");\ncourses.innerHTML=courses.innerHTML+\"<li>\"+course+\"</li>\";"
    },
    {
      "id": "c",
      "code": "courses.innerHTML=courses.innerHTML+\"<li>\"+course+\"</li>\";"
    },
    {
      "id": "d",
      "code": "courses.innerHTML=\"<li>\"+course+\"</li>\";"
    }
  ],
  "answer": ["b"],
  "explanation": "Option b selects the <ul> element using document.getElementById(\"courses\") and appends a new <li> item to its existing innerHTML. Option a mistakenly queries \"txt_course\", option c omits the element lookup, and option d overwrites previous list items instead of appending."
},
{
  "id": "6406531852113",
  "type": "multiple",
  "topic": "Synchronous vs asynchronous updates in frontend development",
  "prompt": "Which of the following statements correctly differentiates between synchronous and asynchronous updates in frontend development?",
  "options": [
    {
      "id": "a",
      "text": "In synchronous updates, the UI waits for the operation to complete, while in asynchronous updates, the UI remains responsive."
    },
    {
      "id": "b",
      "text": "Synchronous execution is blocking, whereas asynchronous execution is non-blocking."
    },
    {
      "id": "c",
      "text": "Asynchronous updates are preferred for network requests and background tasks, while synchronous is best for quick operations."
    },
    {
      "id": "d",
      "text": "Both synchronous and asynchronous updates allow the browser to continue execution without waiting."
    }
  ],
  "answer": [
    "a",
    "b",
    "c"
  ],
  "explanation": "Synchronous execution blocks the thread/UI until the operation completes, whereas asynchronous execution is non-blocking so the UI stays responsive—making async ideal for network requests and background tasks, while sync is only reasonable for negligible/quick work. Option d is false because synchronous updates do block."
},
{
  "id": "6406531852114",
  "type": "single",
  "topic": "Synchronous vs asynchronous and blocking vs non-blocking execution",
  "prompt": "Match the type of update with the correct analogy/description:",
  "image": "../assets/images/questions/mad1/6406531852114-match-table.png",
  "imageAlt": "Table matching Update Type (1. Synchronous Updates, 2. Asynchronous Updates, 3. Blocking Execution, 4. Non-blocking Execution) with Analogy/Description (A through E)",
  "options": [
    {
      "id": "a",
      "text": "1 → C, 2 → D, 3 → B, 4 → A"
    },
    {
      "id": "b",
      "text": "1 → B, 2 → A, 3 → D, 4 → C"
    },
    {
      "id": "c",
      "text": "1 → A, 2 → B, 3 → E, 4 → C"
    },
    {
      "id": "d",
      "text": "1 → C, 2 → D, 3 → B, 4 → E"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "1. Synchronous Updates → C (ordering food and waiting in line until ready). 2. Asynchronous Updates → D (ordering food, receiving a buzzer, and waiting at a table). 3. Blocking Execution → B (freezes the UI until the operation completes). 4. Non-blocking Execution → E (allows other tasks to continue while waiting for a response)."
},
{
  "id": "6406531852123",
  "type": "single",
  "topic": "JavaScript DOM event listeners",
  "prompt": "Which of the following is the correct way to add a click event listener to a button with id=\"myBtn\" in JavaScript?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.getElementById(\"myBtn\").onclick = function() {alert(\"Clicked!\"); };</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.getElementById(\"myBtn\").addEventListener(\"click\", function() { alert(\"Clicked!\"); });</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>&lt;button onclick=\"alert('Clicked!')\"&gt;Click Me&lt;/button&gt;</code></pre>"
    },
    {
      "id": "d",
      "text": "All of these"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "All three approaches trigger an alert on click: DOM property assignment (.onclick), addEventListener(\"click\", ...), and inline HTML onclick attribute."
},
{
  "id": "6406531852124",
  "type": "single",
  "topic": "JavaScript default function parameters",
  "prompt": "What will be the output of the following code?",
  "code": "<script>\nfunction greet(name = \"Guest\") {\n  return \"Hello, \" + name;\n}\nconsole.log(greet());\nconsole.log(greet(\"Alice\"));\n</script>",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Hello, Guest\nHello, Alice</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Hello, undefined\nHello, Alice</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Hello, Guest\n'[object console]'</code></pre>"
    },
    {
      "id": "d",
      "text": "Error: Missing argument"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The greet function defines a default parameter name = \"Guest\". Calling greet() with no arguments uses \"Guest\" (\"Hello, Guest\"), and calling greet(\"Alice\") overrides it with \"Alice\" (\"Hello, Alice\")."
},
{
  "id": "6406531852125",
  "type": "single",
  "topic": "JavaScript DOM manipulation and event listeners",
  "prompt": "You want to change the text of a <p> element with id=\"msg\" to \"Welcome to JavaScript!\" when a button is clicked. Which code snippet correctly does this?",
  "code": "<p id=\"msg\">Old Message</p>\n<button id=\"btn\">Change</button>\n<script>\n  // Code goes here\n</script>",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.getElementById(\"btn\").onclick = function() {\n  document.getElementById(\"msg\").innerHTML = \"Welcome to JavaScript!\";\n};</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.getElementById(\"btn\").addEvent(\"click\", function() {\n  msg.text = \"Welcome to JavaScript!\";\n});</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.querySelector(\"#btn\").addEventListener(\"click\", function() {\n  document.querySelector(\"#msg\").innerText = \"Welcome to JavaScript!\";\n});</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>document.getElementById(\"btn\").onclick = function() {\n  document.getElementById(\"msg\").innerHTML = \"Welcome to JavaScript!\";\n};</code></pre>"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Option c uses valid DOM APIs (querySelector and addEventListener) and updates the text with innerText. Option b uses non-existent methods/properties (addEvent and msg.text). Options a and d are identical duplicates in the screenshot and use innerHTML rather than targeting text specifically."
}]
};
