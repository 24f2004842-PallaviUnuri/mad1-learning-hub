window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["forms"] = {
  questions: [
{
  "id": "6406531852130",
  "type": "single",
  "topic": "HTML form validation",
  "prompt": "Which of the following attributes are used for native HTML5 input validation in this form?",
  "code": "<form method=\"POST\" action=\"/submit\">\n  <input type=\"email\" name=\"email\" required>\n  <input type=\"password\" name=\"password\" required minlength=\"8\">\n  <input type=\"number\" name=\"age\" min=\"18\" max=\"65\" required>\n  <button type=\"submit\">Submit</button>\n</form>",
  "options": [
    {
      "id": "a",
      "text": "required, minlength, and type=\"email\""
    },
    {
      "id": "b",
      "text": "min, max, and minlength"
    },
    {
      "id": "c",
      "text": "required, type=\"password\", and action"
    },
    {
      "id": "d",
      "text": "type=\"email\", min, max, minlength, and required"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The email input uses type=email and required, the password input uses minlength and required, and the number input uses min, max, and required. The form action specifies the submission URL."
},
{
  "id": "6406532265570",
  "type": "single",
  "topic": "HTML email input validation",
  "prompt": "Which input requires a valid email address and displays a hint while the field is empty?",
  "options": [
    {
      "id": "a",
      "code": "<input type=\"text\" validate=\"email\" hint=\"Enter email...\" mandatory=\"true\">"
    },
    {
      "id": "b",
      "code": "<input type=\"email\" placeholder=\"Enter email...\" required>"
    },
    {
      "id": "c",
      "code": "<input type=\"string\" pattern=\"email\" title=\"Enter email...\" isRequired>"
    },
    {
      "id": "d",
      "code": "<input type=\"mail\" value=\"Enter email...\" constraint=\"required\">"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "type=email enables browser email validation, required makes the field mandatory, and placeholder supplies the hint."
},
{
  "id": "6406531404628",
  "type": "single",
  "topic": "Flask form processing",
  "prompt": "What is the usual sequence when Flask receives a valid form submission?",
  "options": [
    {
      "id": "a",
      "text": "Validate → Render → Access → Store"
    },
    {
      "id": "b",
      "text": "Access → Store → Validate → Render"
    },
    {
      "id": "c",
      "text": "Access → Validate → Store → Redirect"
    },
    {
      "id": "d",
      "text": "POST → GET → Redirect → Validate"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Read the submitted values, validate them, store valid data, then redirect to avoid resubmitting on refresh."
},
{
  "id": "6406531404629",
  "type": "single",
  "topic": "Client and server validation",
  "prompt": "Statement 1: Both server-side and client-side validation are mandatory.\nStatement 2: HTML5 implements server-side validation.\nChoose the correct option.",
  "options": [
    {
      "id": "a",
      "text": "Statement 1 is false, Statement 2 is true"
    },
    {
      "id": "b",
      "text": "Statement 1 is true, Statement 2 is false"
    },
    {
      "id": "c",
      "text": "Both statements are false"
    },
    {
      "id": "d",
      "text": "Both statements are true"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Server-side validation is essential for processing submitted data. Client-side validation is optional for usability, and HTML5 validation runs in the browser."
},
{
  "id": "6406531404631",
  "type": "single",
  "topic": "GET form query parameters",
  "prompt": "What URL is generated when the user enters \"flask\" and submits this form?",
  "code": "<form action=\"/search\" method=\"get\">\n  <input type=\"text\" name=\"q\">\n  <input type=\"submit\" value=\"Search\">\n</form>",
  "options": [
    {
      "id": "a",
      "code": "/search"
    },
    {
      "id": "b",
      "code": "/search?q=flask"
    },
    {
      "id": "c",
      "code": "/search?q&flask"
    },
    {
      "id": "d",
      "code": "/search?flask=q"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "A GET form encodes the named input q as a query parameter."
},
{
  "id": "6406531231119",
  "type": "single",
  "topic": "HTML form default method",
  "prompt": "Which HTTP method submits this form when Login is clicked?",
  "options": [
    {
      "id": "a",
      "text": "GET"
    },
    {
      "id": "b",
      "text": "POST"
    },
    {
      "id": "c",
      "text": "PUT"
    },
    {
      "id": "d",
      "text": "DELETE"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "An HTML form without a method attribute defaults to GET.",
  "code": "<form action=\"/\">\n  <label for=\"uname\">Username</label><br>\n  <input type=\"text\" name=\"uname\" id=\"uname\"><br>\n  <label for=\"pwd\">Password</label><br>\n  <input type=\"password\" name=\"pwd\" id=\"pwd\"><br>\n  <input type=\"submit\" value=\"Login\">\n</form>"
}
]
};
