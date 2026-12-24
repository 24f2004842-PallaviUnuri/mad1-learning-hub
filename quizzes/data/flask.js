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
},
{
  "id": "6406532265566",
  "type": "single",
  "topic": "Flask debug flag from command-line arguments",
  "prompt": "Which expression replaces the missing code to enable debug mode only for python app.py debug?",
  "code": "from flask import Flask\nimport sys\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"HELLO\"\n\ndebug_mode = # Missing code\napp.run(debug=debug_mode)",
  "options": [
    {
      "id": "a",
      "code": "bool(sys.argv[1])"
    },
    {
      "id": "b",
      "code": "sys.argv[1] == \"debug\""
    },
    {
      "id": "c",
      "code": "sys.argv[1]"
    },
    {
      "id": "d",
      "code": "int(sys.argv[1])"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Comparing the argument to \"debug\" produces the required Boolean. Check that the argument exists first if the app may be run without one."
},
{
  "id": "6406532265568",
  "type": "single",
  "topic": "Flask route state and local variables",
  "prompt": "What is the final response after requesting /add/IITM, /add/BS, /reset, and /add/MAD1 in that order?",
  "code": "from flask import Flask, jsonify\n\napp = Flask(__name__)\nitems = []\n\n@app.route(\"/add/<name>\")\ndef add(name):\n    items.append(name)\n    return jsonify(items)\n\n@app.route(\"/reset\")\ndef reset():\n    items = []\n    return \"RESET\"\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "[\"IITM\", \"BS\", \"MAD1\"]"
    },
    {
      "id": "b",
      "text": "[\"MAD1\"]"
    },
    {
      "id": "c",
      "text": "[]"
    },
    {
      "id": "d",
      "text": "None"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "reset() assigns a local items variable. The global list used by add() remains unchanged, so MAD1 is appended to the original list."
},
{
  "id": "6406532265581",
  "type": "single",
  "topic": "Flask session state",
  "prompt": "What are sessions primarily used for in a web application?",
  "options": [
    {
      "id": "a",
      "text": "Give the server information about what the client was doing previously."
    },
    {
      "id": "b",
      "text": "Limit how long a user can connect to a system."
    },
    {
      "id": "c",
      "text": "Allow the government to intercept communications."
    },
    {
      "id": "d",
      "text": "None of these"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Sessions preserve state associated with a client across otherwise separate HTTP requests."
},
{
  "id": "6406532265562",
  "type": "comprehension",
  "topic": "Flask URL generation and redirects",
  "prompt": "Use this Flask application for the following two questions.",
  "code": "from flask import Flask, redirect, url_for\n\napp = Flask(__name__)\n\n@app.route(\"/product/<int:id>\")\ndef product(id):\n    return f\"Product {id}\"\n\n@app.route(\"/product/new\")\ndef new_product():\n    return url_for(\"product\", id=10)\n\n@app.route(\"/item/<int:id>\")\ndef item(id):\n    return redirect(url_for(\"product\", id=id))\n\napp.run(debug=True, port=5001)",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406532265563",
  "type": "single",
  "topic": "Flask url_for output",
  "prompt": "What is rendered for http://127.0.0.1:5001/product/new?",
  "parentId": "6406532265562",
  "options": [
    {
      "id": "a",
      "text": "Product 10"
    },
    {
      "id": "b",
      "text": "This site cannot be reached"
    },
    {
      "id": "c",
      "text": "Not Found"
    },
    {
      "id": "d",
      "text": "/product/10"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "new_product returns the URL string generated by url_for, without redirecting to it."
},
{
  "id": "6406532265564",
  "type": "multiple",
  "topic": "Flask redirects and routes",
  "prompt": "Which URL requests result in Product 10 in the browser?",
  "parentId": "6406532265562",
  "options": [
    {
      "id": "a",
      "code": "http://127.0.0.1:5001/product/new"
    },
    {
      "id": "b",
      "code": "http://127.0.0.1:5001/product/10"
    },
    {
      "id": "c",
      "code": "http://127.0.0.1:5001/item/10"
    },
    {
      "id": "d",
      "code": "http://127.0.0.1:5001/item?id=10"
    },
    {
      "id": "e",
      "code": "http://127.0.0.1:5001/product?id=10"
    }
  ],
  "answer": [
    "b",
    "c"
  ],
  "explanation": "The product route renders Product 10 directly. The item route redirects to that product URL."
},
{
  "id": "6406532265565",
  "type": "multiple",
  "topic": "Flask session and request-local counters",
  "prompt": "Assume sessions are available and the same browser requests / three times. Which statements are true?",
  "code": "from flask import Flask, session, request\n\napp = Flask(__name__)\n@app.route(\"/\")\ndef home():\n    counter = 0\n    user = request.args.get(\"user\")\n    if \"visits\" not in session:\n        session[\"visits\"] = 1\n    else:\n        session[\"visits\"] += 1\n    counter += 1\n    return f\"User={user}, SessionVisits={session['visits']}, GlobalCounter={counter}\"",
  "options": [
    {
      "id": "a",
      "text": "SessionVisits always remains 1."
    },
    {
      "id": "b",
      "text": "GlobalCounter always remains 1."
    },
    {
      "id": "c",
      "text": "SessionVisits becomes 3."
    },
    {
      "id": "d",
      "text": "GlobalCounter becomes 3."
    },
    {
      "id": "e",
      "text": "GlobalCounter remains 0."
    }
  ],
  "answer": [
    "b",
    "c"
  ],
  "explanation": "The session retains visits across requests. counter is initialized to 0 inside home() and becomes 1 on each request."
},
{
  "id": "6406531404630",
  "type": "single",
  "topic": "Flask route parameter types",
  "prompt": "What is returned when visiting http://localhost:5000/user/42?",
  "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/user/<uid>\")\ndef user(uid):\n    return f\"User ID: {uid * 2}\"\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "User ID: 84"
    },
    {
      "id": "b",
      "text": "User ID: 4242"
    },
    {
      "id": "c",
      "text": "404 Not Found"
    },
    {
      "id": "d",
      "text": "TypeError due to wrong data type"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The default route converter supplies a string. Multiplying the string \"42\" by 2 repeats it."
},
{
  "id": "6406531404632",
  "type": "single",
  "topic": "Flask POST route methods",
  "prompt": "Submitting this form produces 405 Method Not Allowed. Why?",
  "code": "<form action=\"/register\" method=\"post\">...</form>\n\n# app.py\n@app.route(\"/register\")\ndef register():\n    return \"Form received\"",
  "options": [
    {
      "id": "a",
      "text": "There is no return statement in the function."
    },
    {
      "id": "b",
      "text": "The form action points to the wrong route."
    },
    {
      "id": "c",
      "text": "The Flask route does not allow POST."
    },
    {
      "id": "d",
      "text": "The route needs a trailing slash."
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "A route accepts GET by default. This form submits POST, but the route only accepts GET."
},
{
  "id": "6406531404644",
  "type": "multiple",
  "topic": "Flask custom template folders",
  "prompt": "The project contains templates/home.html, templates/base.html, views/dashboard.html, and custom_templates/admin/login.html plus custom_templates/user/profile.html. Which routes work?",
  "code": "from flask import Flask, render_template\napp = Flask(__name__, template_folder=\"custom_templates\")\n\n@app.route(\"/\")\ndef home():\n    return render_template(\"home.html\")\n\n@app.route(\"/admin\")\ndef admin_login():\n    return render_template(\"admin/login.html\")\n\n@app.route(\"/profile\")\ndef user_profile():\n    return render_template(\"user/profile.html\")\n\n@app.route(\"/dashboard\")\ndef dashboard():\n    return render_template(\"dashboard.html\")",
  "options": [
    {
      "id": "a",
      "text": "All routes work because Flask searches both template folders."
    },
    {
      "id": "b",
      "text": "Only / and /dashboard fail; /admin and /profile work."
    },
    {
      "id": "c",
      "text": "Only /admin and /profile work; / and /dashboard raise TemplateNotFound."
    },
    {
      "id": "d",
      "text": "All routes fail because the folder must be named templates."
    }
  ],
  "answer": [
    "b",
    "c"
  ],
  "explanation": "Flask searches custom_templates here. home.html and dashboard.html are outside that folder. Options b and c describe the same result in the paper."
},
{
  "id": "6406531404652",
  "type": "comprehension",
  "topic": "Comparing task completion times",
  "prompt": "Use this Flask route for the next two questions. The team finishes when both members have completed their tasks.",
  "code": "from flask import Flask, jsonify, request\napp = Flask(__name__)\n\n@app.route(\"/task\")\ndef task():\n    prashant_time = int(request.args.get(\"prashant\"))\n    nikita_time = int(request.args.get(\"nikita\", 3))\n    mayur_time = int(request.args.get(\"mayur\", 6))\n    team_time = max(prashant_time, nikita_time)\n    winner = \"Team\" if team_time < mayur_time else \"Mayur\"\n    return jsonify({\"winner\": winner, \"team_time\": team_time,\n                    \"mayur_time\": mayur_time})",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531404653",
  "type": "single",
  "topic": "Flask task time calculation",
  "prompt": "What does /task?prashant=5&nikita=3&mayur=6 return?",
  "parentId": "6406531404652",
  "options": [
    {
      "id": "a",
      "code": "{\"mayur_time\": 6, \"team_time\": 8, \"winner\": \"Team\"}"
    },
    {
      "id": "b",
      "code": "{\"mayur_time\": 6, \"team_time\": 5, \"winner\": \"Team\"}"
    },
    {
      "id": "c",
      "code": "{\"mayur_time\": 6, \"team_time\": 5, \"winner\": \"Mayur\"}"
    },
    {
      "id": "d",
      "code": "{\"mayur_time\": 6, \"team_time\": 3, \"winner\": \"Team\"}"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The team takes max(5, 3) = 5 seconds. Since 5 < 6, Team wins."
},
{
  "id": "6406531404654",
  "type": "single",
  "topic": "Flask task time ties",
  "prompt": "What does /task?prashant=0&nikita=0&mayur=0 return?",
  "parentId": "6406531404652",
  "options": [
    {
      "id": "a",
      "code": "{\"mayur_time\": 0, \"team_time\": 0, \"winner\": \"None\"}"
    },
    {
      "id": "b",
      "code": "{\"mayur_time\": 0, \"team_time\": 0, \"winner\": \"Team\"}"
    },
    {
      "id": "c",
      "code": "{\"error\": \"division by zero\"}"
    },
    {
      "id": "d",
      "code": "{\"mayur_time\": 0, \"team_time\": 0, \"winner\": \"Mayur\"}"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "Both times are zero. The strict less-than comparison is false, so the else branch selects Mayur."
},
{
  "id": "6406531404658",
  "type": "comprehension",
  "topic": "Flask score and grade",
  "prompt": "Use this Flask route for the next three questions.",
  "code": "from flask import Flask, request\napp = Flask(__name__)\n\n@app.route(\"/score\")\ndef score():\n    name = request.args.get(\"name\", \"Guest\")\n    try:\n        marks = int(request.args.get(\"marks\", 0))\n    except ValueError:\n        return f\"Invalid marks for {name}\"\n    if marks >= 90:\n        grade = \"A\"\n    elif marks >= 75:\n        grade = \"B\"\n    elif marks >= 60:\n        grade = \"C\"\n    else:\n        grade = \"F\"\n    return f\"{name} scored {marks} and received grade {grade}\"",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531404659",
  "type": "single",
  "topic": "Invalid score input",
  "prompt": "What is returned by /score?name=Alex&marks=eighty?",
  "parentId": "6406531404658",
  "options": [
    {
      "id": "a",
      "text": "Alex scored 0 and received grade F"
    },
    {
      "id": "b",
      "text": "Invalid marks for Alex"
    },
    {
      "id": "c",
      "text": "Alex scored eighty and received grade F"
    },
    {
      "id": "d",
      "text": "Error 500: Internal Server Error"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "int('eighty') raises ValueError, which the route catches."
},
{
  "id": "6406531404660",
  "type": "single",
  "topic": "Grade boundaries",
  "prompt": "What is returned by /score?marks=88?",
  "parentId": "6406531404658",
  "options": [
    {
      "id": "a",
      "text": "Guest scored 88 and received grade A"
    },
    {
      "id": "b",
      "text": "Guest scored 88 and received grade B"
    },
    {
      "id": "c",
      "text": "Guest scored 0 and received grade F"
    },
    {
      "id": "d",
      "text": "Invalid marks for Guest"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The default name is Guest. 88 is at least 75 and below 90, so the grade is B."
},
{
  "id": "6406531404661",
  "type": "single",
  "topic": "Integer conversion of query parameters",
  "prompt": "What is returned by /score?name=Anya&marks=59.5?",
  "parentId": "6406531404658",
  "options": [
    {
      "id": "a",
      "text": "Anya scored 59.5 and received grade F"
    },
    {
      "id": "b",
      "text": "Anya scored 0 and received grade F"
    },
    {
      "id": "c",
      "text": "Invalid marks for Anya"
    },
    {
      "id": "d",
      "text": "Anya scored 59 and received grade F"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "int('59.5') raises ValueError because the string is not an integer."
},
{
  "id": "6406531423230",
  "type": "single",
  "topic": "Flask trailing slash routing",
  "prompt": "A user visits /about without the trailing slash. What does Flask do with these routes?",
  "code": "@app.route(\"/home\")\ndef home():\n    return \"Home No Slash\"\n\n@app.route(\"/about/\")\ndef about():\n    return \"About With Slash\"",
  "options": [
    {
      "id": "a",
      "text": "Responds with 404 Not Found"
    },
    {
      "id": "b",
      "text": "Automatically redirects to /about/"
    },
    {
      "id": "c",
      "text": "Responds with About With Slash"
    },
    {
      "id": "d",
      "text": "Responds with Home No Slash"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The /about/ route is a branch URL. Flask redirects the slashless request to the canonical trailing-slash URL."
},
{
  "id": "6406531423235",
  "type": "single",
  "topic": "Flask integer route and modulo",
  "prompt": "Run python app.py 5, then visit /multiply/4. What is returned?",
  "code": "from flask import Flask\nimport sys\napp = Flask(__name__)\nMULTIPLIER = int(sys.argv[1]) if len(sys.argv) > 1 else 1\n\n@app.route(\"/multiply/<int:number>\")\ndef multiply(number):\n    return f\"Result: {number % MULTIPLIER}\"\n\nif __name__ == \"__main__\":\n    app.run()",
  "options": [
    {
      "id": "a",
      "text": "Result: 20"
    },
    {
      "id": "b",
      "text": "Result: 1"
    },
    {
      "id": "c",
      "text": "Result: 5"
    },
    {
      "id": "d",
      "text": "Result: 4"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The expression uses the modulo operator, not multiplication. The remainder of 4 divided by 5 is 4."
},
{
  "id": "6406531423251",
  "type": "comprehension",
  "topic": "Flask course lookup and search",
  "prompt": "Use this application for the next two questions.",
  "code": "from flask import Flask, abort, request\napp = Flask(__name__)\n\ncourses = {\"IT2001\": \"Web Development\", \"IT2002\": \"Database Systems\",\n           \"IT2003\": \"Software Engineering\", \"IT2004\": \"Data Structures\"}\n\n@app.route(\"/course\")\ndef get_course():\n    course_id = request.args.get(\"id\")\n    level = request.args.get(\"level\", \"beginner\")\n    if not course_id:\n        abort(400, \"Bad Request: Course ID is required\")\n    if course_id not in courses:\n        abort(404, \"Not Found: Course does not exist\")\n    return f\"<h2>{courses[course_id]} - Level: {level.title()}</h2>\"\n\n@app.route(\"/search\")\ndef search_courses():\n    query = request.args.get(\"q\")\n    min_length = int(request.args.get(\"min\", 3))\n    if not query or len(query) < min_length:\n        abort(422, \"Unprocessable Entity: Query too short\")\n    results = [name for name in courses.values() if query.lower() in name.lower()]\n    if not results:\n        return \"<p>No courses found</p>\"\n    return f\"<ul>{''.join(f'<li>{course}</li>' for course in results)}</ul>\"",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531423252",
  "type": "multiple",
  "topic": "Flask query parameter responses",
  "prompt": "Which statements about these requests are true?",
  "parentId": "6406531423251",
  "options": [
    {
      "id": "a",
      "code": "/course?id=IT2002 → <h2>Database Systems - Level: Beginner</h2>"
    },
    {
      "id": "b",
      "code": "/course → <h2> - Level: Beginner</h2>"
    },
    {
      "id": "c",
      "code": "/course?id=IT2005&level=advanced → HTTP 404"
    },
    {
      "id": "d",
      "code": "/search?q=data&min=2 → <ul><li>Database Systems</li><li>Data Structures</li></ul>"
    },
    {
      "id": "e",
      "code": "/search?q=web → HTTP 422"
    }
  ],
  "answer": [
    "a",
    "c",
    "d"
  ],
  "explanation": "The default level is beginner. Unknown IDs return 404. Search is case-insensitive, and web meets the default minimum length of 3."
},
{
  "id": "6406531423253",
  "type": "multiple",
  "topic": "Flask search validation",
  "prompt": "Which descriptions of the search requests are correct?",
  "parentId": "6406531423251",
  "options": [
    {
      "id": "a",
      "code": "/search?q= → <p>No courses found</p>"
    },
    {
      "id": "b",
      "code": "/search?q=system&min=10 → HTTP 422"
    },
    {
      "id": "c",
      "code": "/search?q=DATA&min=4 → Database Systems and Data Structures"
    },
    {
      "id": "d",
      "code": "/search?q=python&min=0 → <p>No courses found</p>"
    },
    {
      "id": "e",
      "code": "/search?min=2 → HTTP 422"
    }
  ],
  "answer": [
    "b",
    "c",
    "d",
    "e"
  ],
  "explanation": "An absent or empty query returns 422. system has 6 characters, less than 10. DATA matches two courses, and python matches none. The paper's marking overlooks option b."
},
{
  "id": "6406531231133",
  "type": "comprehension",
  "topic": "Flask cricket scoreboard",
  "prompt": "Use this app for the next two questions.",
  "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"Welcome to the Cricket Match Scoreboard!\"\n\n@app.route(\"/score/<team>\")\ndef team_score(team):\n    scores = {\"students\": 120, \"instructors\": 115}\n    return f\"{team.capitalize()} Score: {scores.get(team, 'Team not found')}\"\n\n@app.route(\"/score/<team>/<player>\")\ndef player_score(team, player):\n    players = {\"students\": {\"Rahul\": 45, \"Ananya\": 30, \"Karthik\": 25},\n               \"instructors\": {\"Prof.Prashant\": 40, \"Prof.Mayur\": 35, \"Dr.Subendu\": 20}}\n    return f\"{player} ({team.capitalize()}) Scored: {players.get(team, {}).get(player, 'Player not found')}\"",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531231112",
  "type": "single",
  "topic": "Flask static URL and folder",
  "prompt": "Run python app.py stable. What are the static URL path and static folder, assuming app.py is in C:\\home\\mad_1?",
  "options": [
    {
      "id": "a",
      "text": "C:\\home\\mad_1\\static and /static"
    },
    {
      "id": "b",
      "text": "/static and C:\\home\\mad_1\\stable"
    },
    {
      "id": "c",
      "text": "/stable and C:\\home\\mad_1\\stable"
    },
    {
      "id": "d",
      "text": "/stable and C:\\home\\mad_1\\static"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "static_url_path changes the URL prefix. The default static folder remains the static directory under the application root.",
  "code": "from flask import Flask\nimport sys\n\ndef create_path():\n    if len(sys.argv) < 2:\n        return \"/static\"\n    return f\"/{sys.argv[1]}\"\n\napp = Flask(__name__, static_url_path=create_path())\n\n@app.route(\"/home\")\ndef display():\n    return f\"{app.static_url_path} | {app.static_folder}\"\n\napp.run()"
},
{
  "id": "6406531231117",
  "type": "single",
  "topic": "Flask url_for and query arguments",
  "prompt": "Inside the request context, which statement is correct?",
  "options": [
    {
      "id": "a",
      "text": "print(url_for('user', username='John')) prints /user?username=John"
    },
    {
      "id": "b",
      "text": "print(url_for('user', username='John', id='101')) prints /user/John/101"
    },
    {
      "id": "c",
      "text": "print(url_for('hello', username='John')) prints Hello World!"
    },
    {
      "id": "d",
      "text": "print(url_for('hello', username='John')) prints /hello?username=John"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "Values not consumed by route variables become query parameters.",
  "code": "from flask import Flask, url_for\napp = Flask(__name__)\n\n@app.route(\"/hello\")\ndef hello():\n    return \"Hello World!\"\n\n@app.route(\"/user/<username>\")\ndef user(username):\n    return f\"Welcome {username}!\"\n\nwith app.test_request_context():\n    # Insert a print statement here\n    pass"
},
{
  "id": "6406531231126",
  "type": "single",
  "topic": "Flask redirects and URL building",
  "prompt": "Match the immediate response (including redirect locations) to each URL.\n1. /user/admin\n2. /admin\n3. /guest/mad1\n4. /user/mad1\nColumn B: a. Hello mad1; b. Hello Admin; c. Redirect to /admin; d. Redirect to /guest/mad1",
  "options": [
    {
      "id": "a",
      "text": "1-c, 2-b, 3-a, 4-d"
    },
    {
      "id": "b",
      "text": "1-c, 2-d, 3-a, 4-b"
    },
    {
      "id": "c",
      "text": "1-b, 2-a, 3-b, 4-d"
    },
    {
      "id": "d",
      "text": "1-b, 2-b, 3-a, 4-a"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Following redirects, /user/admin reaches /admin; /admin returns Hello Admin; /guest/mad1 and /user/mad1 return Hello mad1. Column c is the redirect location for /user/admin without following it.",
  "code": "from flask import Flask, redirect, url_for\napp = Flask(__name__)\n\n@app.route(\"/admin\")\ndef hello_admin():\n    return \"Hello Admin\"\n\n@app.route(\"/guest/<guest>\")\ndef hello_guest(guest):\n    return f\"Hello {guest}\"\n\n@app.route(\"/user/<name>\")\ndef hello_user(name):\n    if name == \"admin\":\n        return redirect(url_for(\"hello_admin\"))\n    return redirect(url_for(\"hello_guest\", guest=name))"
},
{
  "id": "6406531231134",
  "type": "single",
  "topic": "Flask dynamic score routes",
  "prompt": "What is returned for GET /score/students?",
  "options": [
    {
      "id": "a",
      "text": "Students Score: 120"
    },
    {
      "id": "b",
      "text": "students Score: 120"
    },
    {
      "id": "c",
      "text": "Team not found"
    },
    {
      "id": "d",
      "text": "Score: students"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The route capitalizes the team name and looks up the team score.",
  "parentId": "6406531231133"
},
{
  "id": "6406531231135",
  "type": "single",
  "topic": "Flask player score lookup",
  "prompt": "What is returned for GET /score/instructors/Dr.Prashant?",
  "options": [
    {
      "id": "a",
      "text": "Dr.Prashant (Instructors) Scored: 40"
    },
    {
      "id": "b",
      "text": "Dr.Prashant (Instructors) Scored: Player not found"
    },
    {
      "id": "c",
      "text": "Player not found"
    },
    {
      "id": "d",
      "text": "Internal Server Error"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The player name must match the dictionary key Prof.Prashant exactly.",
  "parentId": "6406531231133"
}
]
};
