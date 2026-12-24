window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["flask"] = {
  questions: [{
  "id": "6406532128225",
  "type": "multiple",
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
  "answer": ["a", "c"],
  "explanation": "url_for() takes the endpoint name. /signin calls url_for(\"signin\") and returns /login. /index calls url_for(\"index\") and returns /home. The explicit /login and /home routes return their page text."
},
{
  "id": "6406532128231",
  "type": "multiple",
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
  "answer": ["a", "c", "e"],
  "explanation": "The default route parameters are strings. The quoted 2 and the decimal strings in c and e cannot be converted by int(), so the exception handler returns the error message. Option b returns 1.0 and option d returns 2.0."
},
{
  "id": "6406532128222",
  "topic": "Flask forms and request methods",
  "prompt": "Consider the following HTML and Python flask code. Based on the above data, answer the given subquestions.",
  "code": "<!-- File name: numbers.html -->\n<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <form method=\"POST\" action=\"/\">\n    <h3>Enter a number : <input type=\"text\" name=\"txtn\"></h3>\n    <h3><input type=\"submit\"></h3>\n  </form>\n</body>\n</html>\n\n# File name: app.py\nfrom flask import Flask, request, render_template\napp = Flask(__name__)\n\n@app.route(\"/\", methods=[\"GET\", \"POST\"])\ndef numbers():\n    if request.method == \"POST\":\n        L = []\n        n = int(request.form[\"txtn\"])\n        for i in range(n):\n            L.append(i)\n        return str(L)\n    else:\n        return render_template(\"numbers.html\")\n\napp.run(debug=True)",
  "options": [],
  "answer": [],
  "explanation": "Question 20 is a COMPREHENSION parent block (0 marks) that provides numbers.html and app.py for subquestions like Questions 21 and 22; it has no standalone options or answer of its own."
},
{
  "id": "6406532128223",
  "topic": "Flask request methods and HTML forms",
  "prompt": "Which of the following statements are correct for the statements below? Statement 1: Accessing the URL: http://127.0.0.1:5000 directly in the browser makes a POST request. Statement 2: Clicking on the Submit button will invoke the GET request method.",
  "options": [
    {
      "id": "a",
      "text": "Both statements are correct."
    },
    {
      "id": "b",
      "text": "Both statements are incorrect."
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
  "explanation": "Accessing a URL directly in a browser sends a GET request (so Statement 1 is incorrect), and the form in numbers.html specifies method=\"POST\", so clicking Submit sends a POST request (so Statement 2 is also incorrect)."
},
{
  "id": "6406532128224",
  "topic": "Flask forms and range()",
  "prompt": "What will be the rendered output for the following input in the form?",
  "image": "../assets/images/questions/mad1/6406532128224-input.png",
  "imageAlt": "Form input showing Enter a number: -5 and Submit button",
  "options": [
    {
      "id": "a",
      "text": "404 Not Found"
    },
    {
      "id": "b",
      "text": "[-1, -2, -3, -4, -5]"
    },
    {
      "id": "c",
      "text": "[]"
    },
    {
      "id": "d",
      "text": "None of these"
    }
  ],
  "answer": ["c"],
  "explanation": "In Question 20's Flask app, n = int(request.form[\"txtn\"]) is -5, and range(-5) produces an empty sequence. The for loop does not execute, so L remains [] and str(L) returns \"[]\"."
},
{
  "id": "6406532128237",
  "topic": "Jinja2 template inheritance and blocks",
  "prompt": "Consider the following HTML templates and Python Flask code. Assume that the Flask app is running at http://127.0.0.1:5000. What will be rendered for the URL request http://127.0.0.1:5000/home ?",
  "code": "<!-- File name: base.html -->\n<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  {% block content %}\n    <div>Parent content</div>\n  {% endblock %}\n</body>\n</html>\n\n<!-- File name: child.html -->\n{% extends \"base.html\" %}\n{% block content %}\n  <div>Child content</div>\n{% endblock %}\n\n# File name: app.py\nfrom flask import Flask, render_template\n\napp = Flask(__name__)\n\n@app.route(\"/home\")\ndef index():\n    return render_template(\"child.html\")\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "Parent content Child content"
    },
    {
      "id": "b",
      "text": "Parent content"
    },
    {
      "id": "c",
      "text": "Child content"
    },
    {
      "id": "d",
      "text": "Parent content\nChild content"
    }
  ],
  "answer": ["c"],
  "explanation": "child.html extends base.html and overrides the content block without calling {{ super() }}, so the rendered output replaces \"Parent content\" with \"Child content\"."
},
{
  "id": "6406531852103",
  "type": "multiple",
  "topic": "Flask routing, redirect, url_for, and errorhandler",
  "prompt": "Consider the following flask app.\n\nIf the application is running locally on http://127.0.0.1:5000, select the correct options.",
  "code": "from flask import Flask, abort, redirect, url_for\napp = Flask(__name__)\n\n@app.route('/home/<path:directory>')\ndef home(directory):\n    if \"DBMS\" in directory:\n        return \"Welcome to DBMS course!\"\n    else:\n        abort(404)\n\n@app.route('/home/course/<path:directory>')\ndef course(directory):\n    if \"DBMS\" in directory:\n        return redirect(url_for('home', directory=directory))\n    else:\n        abort(404)\n\n@app.errorhandler(404)\ndef page_not_found(error):\n    return \"<h2>Sorry, No course found!</h2>\"\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "For the URL: http://127.0.0.1:5000/home/course/data_science?course=DBMS\nThe browser will render: Sorry, No course found!"
    },
    {
      "id": "b",
      "text": "For the URL: http://127.0.0.1:5000/home/IITM/DBMS?course=PM\nThe browser will render: Welcome to DBMS course!"
    },
    {
      "id": "c",
      "text": "For the URL: http://127.0.0.1:5000/home/course/programming?course=DBMS\nThe browser will render: Welcome to DBMS course!"
    },
    {
      "id": "d",
      "text": "For the URL: http://127.0.0.1:5000/home/IITM/DBMS?course=Data_structures\nThe browser will render: Sorry, No course found!"
    }
  ],
  "answer": [
    "a",
    "b"
  ],
  "explanation": "Option a reaches the course route with data_science and returns a 404. Option b reaches the home route with IITM/DBMS and returns the welcome message. Option c also returns a 404. Option d reaches the home route with IITM/DBMS and returns the welcome message. Query parameters do not change the path argument."
},
{
  "id": "6406531852110",
  "type": "comprehension",
  "topic": "Flask query parameters and Jinja2 dynamic CSS",
  "prompt": "Consider the following flask application and html template. Assume that the Flask app is running at http://127.0.0.1:5000.\n\nBased on the above data, answer the given subquestions.",
  "code": "# app.py\nfrom flask import Flask, render_template, request\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef index():\n    color = request.args.get(\"color\", \"blue\")\n    size = int(request.args.get(\"size\", 20))\n    msg = request.args.get(\"msg\", \"Hello User\")\n    return render_template(\"page.html\", color=color, size=size, msg=msg)\napp.run(debug=True)\n\n<!-- page.html -->\n<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .box {\n    background-color: {{ color }};\n    padding: 10px;\n    font-size: {{ size }}px;\n    color: white;\n    width: fit-content;\n  }\n</style>\n</head>\n<body>\n  <div class=\"box\">\n    {{ msg.upper() }}\n  </div>\n</body>\n</html>",
  "options": [],
  "answer": [],
  "explanation": "Shared context block for subquestions 10 and 11 (excluded from scoring). Flask reads color (default \"blue\"), size (default 20, cast to int), and msg (default \"Hello User\") from request.args and renders them into .box CSS and {{ msg.upper() }}."
},
{
  "id": "6406531852111",
  "type": "single",
  "parentId": "6406531852110",
  "topic": "Flask query parameters and Jinja2 dynamic CSS",
  "prompt": "What will be the final styling applied to the element inside the div for the URL: http://127.0.0.1:5000/?color=green&size=30&msg=welcome+user",
  "options": [
    {
      "id": "a",
      "text": "background-color: blue, font-size: 20px, padding: 10px, color: white"
    },
    {
      "id": "b",
      "text": "background-color: green, font-size: 30px, padding: 20px, color: white"
    },
    {
      "id": "c",
      "text": "background-color: blue, font-size: 20px, padding: 30px, color: green"
    },
    {
      "id": "d",
      "text": "background-color: green, font-size: 30px, padding: 10px, color: white"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "From Question 9's app.py and page.html, color becomes \"green\", size becomes 30, and .box sets padding: 10px and color: white. Thus the applied styling is background-color: green, font-size: 30px, padding: 10px, color: white."
},
{
  "id": "6406531852112",
  "type": "single",
  "parentId": "6406531852110",
  "topic": "Flask query parameters and Jinja2 dynamic CSS",
  "prompt": "What will be the rendered output on the browser for the URL: http://127.0.0.1:5000/?color=green&size=30&msg=welcome+user",
  "options": [
    {
      "id": "a",
      "previewHtml": "<div style=\"background-color: blue; color: white; padding: 10px 16px; font-size: 20px; display: inline-block; text-transform: uppercase;\">HELLO USER</div>"
    },
    {
      "id": "b",
      "previewHtml": "<div style=\"background-color: green; color: white; padding: 10px 16px; font-size: 20px; display: inline-block; text-transform: uppercase;\">HELLO USER</div>"
    },
    {
      "id": "c",
      "previewHtml": "<div style=\"background-color: green; color: white; padding: 10px 16px; font-size: 24px; display: inline-block; text-transform: uppercase;\">WELCOME USER</div>"
    },
    {
      "id": "d",
      "previewHtml": "<div style=\"background-color: blue; color: white; padding: 10px 16px; font-size: 20px; display: inline-block; text-transform: uppercase;\">WELCOME USER</div>"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "From Question 9's app.py and page.html, query parameters color=green and msg=welcome+user override the defaults (\"blue\" and \"Hello User\"), and {{ msg.upper() }} renders \"WELCOME USER\" inside a green box with white text."
}]
};
