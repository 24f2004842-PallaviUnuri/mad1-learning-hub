window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["flask"] = {
  questions: [{
  "id": "6406532128225",
  "topic": "Flask routing and url_for",
  "prompt": "Which of the following options are true?",
  "code": "from flask import Flask, url_for\n\napp = Flask(__name__)\n\n@app.route(\"/home\")\ndef index():\n    return \"Home page!\"\n\n@app.route(\"/login\")\ndef signin():\n    return \"Login page!\"\n\n@app.route(\"/<route>\")\ndef get_url(route):\n    return url_for(route, _external=True)\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "URL request: http://127.0.0.1:5000/signin will return output: http://127.0.0.1:5000/login"
    },
    {
      "id": "b",
      "text": "URL request: http://127.0.0.1:5000/login will return output: http://127.0.0.1:5000/login"
    },
    {
      "id": "c",
      "text": "URL request: http://127.0.0.1:5000/index will return output: http://127.0.0.1:5000/home"
    },
    {
      "id": "d",
      "text": "URL request: http://127.0.0.1:5000/home will return output: http://127.0.0.1:5000/home"
    }
  ],
  "answer": ["c"],
  "explanation": "url_for() takes the endpoint (view function name), not the URL path. Requesting /index matches get_url(\"index\"), which calls url_for(\"index\", _external=True) and returns http://127.0.0.1:5000/home. Note: Question 7 on the page is an MSQ (both a and c are true), so set answer to [\"c\"] only if enforcing the single-answer quiz schema."
},
{
  "id": "6406532128231",
  "topic": "Flask routing and error handling",
  "prompt": "Assume that the Flask app is running at http://127.0.0.1:5000. Which of the following URL requests will return \"Arithmetic operation error!\"?",
  "code": "from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/calculate/<v1>/<v2>\")\ndef compute(v1, v2):\n    try:\n        return f\"{int(v1) / int(v2)}\"\n    except:\n        return \"Arithmetic operation error!\"\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "http://127.0.0.1:5000/calculate/4/\"2\""
    },
    {
      "id": "b",
      "text": "http://127.0.0.1:5000/calculate/4/4"
    },
    {
      "id": "c",
      "text": "http://127.0.0.1:5000/calculate/4/0.2"
    },
    {
      "id": "d",
      "text": "http://127.0.0.1:5000/calculate/4/2?v1=1"
    },
    {
      "id": "e",
      "text": "http://127.0.0.1:5000/calculate/4.0/0.5"
    }
  ],
  "answer": ["a"],
  "explanation": "int('\"2\"') raises a ValueError, which is caught by the bare except block and returns \"Arithmetic operation error!\". Option b returns \"1.0\", options c and e fail URL route matching (404) because Flask's default converter does not match decimal strings like 0.2 or 4.0, and option d returns \"2.0\" (query parameter v1 is ignored). Note: Question 8 is an MSQ (a, c, and e all trigger the error response in practice, though c and e fail before entering compute()), so set answer to [\"a\"] only if enforcing the single-answer quiz schema."
}]
};
