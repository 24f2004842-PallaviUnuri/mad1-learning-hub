window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS.jinja = {
  questions: [
    {
      id: "6406532128226",
      topic: "Jinja2 templates",
      prompt: "Which of the following is the correct command to render the following output?",
      code: "from jinja2 import Template\nimport sys\n\nt = \"\"\"\n    Better learning path of App Dev courses:\n        =>{{course[0]}} => {{course[1]}} => {{course[2]}} => {{course[3]}}\n\"\"\"\ncourse = sys.argv[1:]\nrender_t = Template(t)\noutput = render_t.render(course=course)\nprint(output)",
      image: "../assets/images/questions/jinja/6406532128226-output.png",
      imageAlt: "Expected Jinja2 output showing Better learning path of App Dev courses: =>MAD1 => MAD2 => MAD1 Project => MAD2 Project",
      options: [
        { id: "a", text: "python main.py MAD1 MAD2 MAD1 Project MAD2 Project" },
        { id: "b", text: "python main.py MAD1 MAD2 MAD1_Project MAD2_Project" },
        { id: "c", text: "python main.py \"MAD1 MAD2 MAD1 Project MAD2 Project\"" },
        { id: "d", text: "python main.py MAD1 MAD2 \"MAD1 Project\" \"MAD2 Project\"" }
      ],
      answer: ["d"],
      explanation: "sys.argv[1:] captures each CLI argument as a separate element in course. Quoting \"MAD1 Project\" and \"MAD2 Project\" keeps each two-word course name in a single list element so course[0] is MAD1, course[1] is MAD2, course[2] is MAD1 Project, and course[3] is MAD2 Project."
    },
    {
  "id": "6406532128242",
  "type": "multiple",
  "topic": "Python string.Template",
  "prompt": "Which of the following statement(s) should replace ==Missing code here== so that it prints the output without any KeyError exception?",
  "code": "from string import Template\n\nmessage = \"Available courses: $course1, $course2, $course3\"\ntemplate = Template(message)\n==Missing code here==",
  "options": [
    {
      "id": "a",
      "text": "print(template.safe_substitute({\"course1\": \"Python\", \"course2\": \"Java\", \"course3\": \"C++\",}))"
    },
    {
      "id": "b",
      "text": "print(template.substitute({\"course1\": \"Python\", \"course2\": \"Java\", \"course3\": \"C++\",}))"
    },
    {
      "id": "c",
      "text": "print(template.safe_substitute({\"course1\": \"Python\", \"course3\": \"C++\",}))"
    },
    {
      "id": "d",
      "text": "print(template.substitute({\"course1\": \"Python\", \"course2\": \"Java\",}))"
    }
  ],
  "answer": ["a", "b", "c"],
  "explanation": "Options a and b supply all three keys and print the complete message. Option c uses safe_substitute(), which leaves $course2 in the output without raising KeyError. Option d uses substitute() with a missing key and raises KeyError."
},
{
  "id": "6406531852102",
  "topic": "Flask and Jinja2 macros/filters",
  "prompt": "Consider the following flask app and Jinja2 template.\n\napp.py:\nfrom flask import Flask, render_template\napp = Flask(__name__)\n\n@app.route('/')\ndef home():\n    return render_template(\"index.html\", items=['DAsHBoard', 'SEttings', 'HELP'])\n\napp.run()\n\nindex.html:\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <title>Menu</title>\n</head>\n<body>\n  {% macro nav_list(elements) %}\n    <ol>\n      {% for element in elements %}\n        <li><a href=\"/{{ element|lower }}\">{{ element|upper }}</a></li>\n      {% endfor %}\n    </ol>\n  {% endmacro %}\n\n  {{ nav_list(items) }}\n</body>\n</html>\n\nIf the flask app is running locally on http://127.0.0.1:5000. What will be the output on the browser for the base URL?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<ol><li><a>DAsHBoard</a></li><li><a>SEttings</a></li><li><a>HELP</a></li></ol>"
    },
    {
      "id": "b",
      "previewHtml": "<ol><li><a>dashboard</a></li><li><a>settings</a></li><li><a>help</a></li></ol>"
    },
    {
      "id": "c",
      "previewHtml": "<ol><li>DASHBOARD</li><li>SETTINGS</li><li>HELP</li></ol>"
    },
    {
      "id": "d",
      "previewHtml": "<ol><li><a>DASHBOARD</a></li><li><a>SETTINGS</a></li><li><a>HELP</a></li></ol>"
    }
  ],
  "answer": ["d"],
  "explanation": "The Jinja2 macro nav_list renders an ordered list (<ol>) where each item uses {{ element|upper }} for the visible text and {{ element|lower }} for the href attribute, so the browser displays 1. DASHBOARD, 2. SETTINGS, and 3. HELP."
},
{
  "id": "6406531852109",
  "type": "single",
  "topic": "Jinja2 groupby filter and nested lists",
  "prompt": "Consider the following python code snippet. What will be the rendered output for the terminal output?",
  "code": "from jinja2 import Template\n\nproducts = [\n    {\"category\": \"Groceries\", \"price\": 40, \"name\": \"Rice\"},\n    {\"category\": \"Electronics\", \"price\": 300, \"name\": \"Headphones\"},\n    {\"category\": \"Groceries\", \"price\": 10, \"name\": \"Soap\"},\n]\n\nt = \"\"\"\n<ul>\n{% for group in products|groupby('category') %}\n  <li>{{ group.grouper }}\n    <ul>\n    {% for item in group.list %}\n      <li>{{ item.name }} costs {{ item.price }}</li>\n    {% endfor %}\n    </ul>\n  </li>\n{% endfor %}\n</ul>\n\"\"\"\n\ntemp = Template(t)\nprint(temp.render(products=products))",
  "options": [
    {
      "id": "a",
      "previewHtml": "<ul><li>Groceries<ul><li>Rice costs 40</li></ul></li><li>Electronics<ul><li>Headphones costs 300</li></ul></li><li>Groceries<ul><li>Soap costs 10</li></ul></li></ul>"
    },
    {
      "id": "b",
      "previewHtml": "<ul><li>Electronics<ul><li>Headphones costs 300</li></ul></li><li>Groceries<ul><li>Rice costs 40</li></ul></li><li>Groceries<ul><li>Soap costs 10</li></ul></li></ul>"
    },
    {
      "id": "c",
      "previewHtml": "<ul><li>Groceries<ul><li>Rice costs 40</li><li>Soap costs 10</li></ul></li><li>Electronics<ul><li>Headphones costs 300</li></ul></li></ul>"
    },
    {
      "id": "d",
      "previewHtml": "<ul><li>Electronics<ul><li>Headphones costs 300</li></ul></li><li>Groceries<ul><li>Rice costs 40</li><li>Soap costs 10</li></ul></li></ul>"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Jinja2's groupby('category') sorts and groups items by category into distinct groups (Electronics and Groceries). In the screenshot, the 3rd option groups Groceries (Rice costs 40 and Soap costs 10) together and Electronics (Headphones costs 300) separately."
},
{
  "id": "6406531852116",
  "type": "comprehension",
  "topic": "Jinja2 template conditionals and loops",
  "prompt": "Based on the above data, answer the given subquestions.",
  "code": "from jinja2 import Template\n\ntemp = \"\"\"\n{% for num in seq %}\n  <!-- Missing code goes here -->\n{% endfor %}\n\"\"\"\n\nseq = [2, 5, 8]\noutput = Template(temp)\nprint(output.render(seq=seq))",
  "options": [],
  "answer": [],
  "explanation": "Shared context block for subquestions 16 and 17 (excluded from scoring). It defines a Jinja2 template looping over seq = [2, 5, 8] with a placeholder for an if-else block."
},
{
  "id": "6406531852117",
  "type": "multiple",
  "parentId": "6406531852116",
  "topic": "Jinja2 template conditionals and loops",
  "prompt": "The goal is to print \"Even\" for even numbers and \"Odd\" for odd numbers in the sequence. Which of the following if-else blocks should replace <!-- Missing code goes here --> so that the code works correctly?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>{% if num / 2 == 0 %}\nEven\n{% else %}\nOdd\n{% endif %}</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>{% if num % 2 == 0 %}\nEven\n{% else %}\nOdd\n{% endif %}</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>{% if num is even %}\nEven\n{% else %}\nOdd\n{% endif %}</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>{%% if num % 2 %%}\nEven\n{%% else %%}\nOdd\n{%% endif %%}</code></pre>"
    }
  ],
  "answer": [
    "b",
    "c"
  ],
  "explanation": "In Jinja2 templates, modulo remainder checking ({% if num % 2 == 0 %}) and the built-in even test ({% if num is even %}) both correctly identify even numbers. Division by 2 (option a) does not test evenness, and double-percent tags (option d) are invalid Jinja2 block delimiters."
},
{
  "id": "6406531852118",
  "type": "single",
  "parentId": "6406531852116",
  "topic": "Jinja2 template conditionals and loops",
  "prompt": "If the correct if-else block is used, what will be the output of the program for the sequence [2, 5, 8]?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Even\nEven\nEven</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Odd\nEven\nOdd</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>2\n5\n8</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>Even\nOdd\nEven</code></pre>"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "For seq = [2, 5, 8], 2 is even (\"Even\"), 5 is odd (\"Odd\"), and 8 is even (\"Even\"), so the rendered output is Even, Odd, Even."
},
{
  "id": "6406532265558",
  "type": "single",
  "topic": "Jinja variable capitalization",
  "prompt": "What is printed when python app.py runs?",
  "code": "from jinja2 import Template\n\ns1 = {\"f_name\": \"Siya\", \"m_name\": \"rAJ\", \"l_name\": \"Sharma\"}\ntemp = \"Student profile: {{s1.f_name}} {{s1.m_name | capitalize}} {{s1.l_name}}\"\nprint(Template(temp).render(s1=s1))",
  "options": [
    {
      "id": "a",
      "text": "Student profile: Siya rAJ Sharma"
    },
    {
      "id": "b",
      "text": "Student profile: SiyarAJSharma"
    },
    {
      "id": "c",
      "text": "Student profile: SiyaRajSharma"
    },
    {
      "id": "d",
      "text": "Student profile: Siya Raj Sharma"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "capitalize() changes rAJ to Raj, and the template separates the name components with spaces."
},
{
  "id": "6406532265571",
  "type": "multiple",
  "topic": "Python string.Template substitution",
  "prompt": "Which statements are correct when running python code.py \"John Doe\" \"Admin\"?",
  "code": "import sys\nfrom string import Template\n\nhtml_raw = \"\"\"\n<div>\n  <h2>User Profile: $username</h2>\n  <p>Role: $role_name</p>\n  <p>Status: $status_msg</p>\n</div>\n\"\"\"\ntemplate = Template(html_raw)\nargs = sys.argv[1:]\nuser = args[0] if len(args) > 0 else \"Guest\"\nrole = args[1] if len(args) > 1 else \"Standard\"\ndata_context = {\"username\": user, \"role_name\": role,\n                \"status\": \"Active\", \"status_msg\": \"Account Verified\"}\ntry:\n    output_html = template.substitute(data_context)\n    print(output_html)\nexcept Exception as e:\n    print(\"Execution Error:\", type(e).__name__)",
  "options": [
    {
      "id": "a",
      "text": "$status_msg matches the status key and renders <p>Status: Active</p>."
    },
    {
      "id": "b",
      "text": "$status_msg matches the status_msg key and renders <p>Status: Account Verified</p>."
    },
    {
      "id": "c",
      "text": "If \"Admin\" is omitted, user defaults to \"Guest\"."
    },
    {
      "id": "d",
      "text": "Removing status_msg from data_context raises a KeyError caught by the except block."
    }
  ],
  "answer": [
    "b",
    "d"
  ],
  "explanation": "substitute looks up the exact placeholder name. John Doe remains the user if the role argument is omitted; the role defaults to Standard."
},
{
  "id": "6406532265574",
  "type": "single",
  "topic": "Flask template request context",
  "prompt": "What HTML is rendered for a GET request to /profile/iitm-bs?",
  "code": "from flask import Flask, render_template_string\n\napp = Flask(__name__)\n\n@app.route(\"/profile/<username>\")\ndef user_profile(username):\n    return render_template_string(NAV_TEMPLATE, user=username)\n\nNAV_TEMPLATE = \"\"\"\n<nav>\n  <a href=\"{{ url_for('user_profile', username=user) }}\">Profile</a>\n  <p>Current Path: {{ request.path }}</p>\n  <p>Method: {{ request.method }}</p>\n</nav>\n\"\"\"",
  "options": [
    {
      "id": "a",
      "code": "<a href=\"/profile/iitm-bs\">Profile</a> <p>Current Path: /profile/iitm-bs</p> <p>Method: GET</p>"
    },
    {
      "id": "b",
      "code": "<a href=\"user_profile\">Profile</a> <p>Current Path: /profile/iitm-bs</p> <p>Method: GET</p>"
    },
    {
      "id": "c",
      "text": "NameError: global name request is not defined in template context"
    },
    {
      "id": "d",
      "text": "BuildError: Could not build URL for endpoint user_profile"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Flask provides request and url_for in the template context. url_for builds the profile URL using the username."
},
{
  "id": "6406531404633",
  "type": "single",
  "topic": "Jinja block inheritance",
  "prompt": "When home.html is rendered, \"Welcome!\" does not appear. Why?",
  "code": "<!-- base.html -->\n<html><body>\n  {% block content %}{% endblock %}\n</body></html>\n\n<!-- home.html -->\n{% extends \"base.html\" %}\n<h1>Welcome!</h1>",
  "options": [
    {
      "id": "a",
      "code": "extends is incorrectly used"
    },
    {
      "id": "b",
      "code": "<h1> should be inside {% block content %}"
    },
    {
      "id": "c",
      "text": "base.html has syntax errors."
    },
    {
      "id": "d",
      "text": "The Flask template folder is missing."
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Only content inside an overriding block replaces the corresponding block in the parent."
},
{
  "id": "6406531404643",
  "type": "single",
  "topic": "Jinja filters and command-line arguments",
  "prompt": "What is rendered when the script runs as python app.py \" Hello World \" \"python\"?",
  "code": "import sys\nfrom jinja2 import Template\n\npre_message = sys.argv[1] if len(sys.argv) > 1 else \"\"\npre_language = sys.argv[2] if len(sys.argv) > 2 else \"unknown\"\npost_message = pre_message.strip().lower().replace(\" \", \"_\")\npost_language = pre_language.capitalize()\n\ntemplate_string = \"\"\"\n<div>\n  <h1>{{ post_message | upper }}</h1>\n  <p>Message: {{ post_message }}</p>\n  <p>Language: {{ post_language }}</p>\n  <p>Count: {{ pre_message | length }}</p>\n</div>\n\"\"\"\nprint(Template(template_string).render(pre_message=pre_message,\n    post_message=post_message, post_language=post_language))",
  "options": [
    {
      "id": "a",
      "code": "<h1>PYTHON</h1>\n<p>Message: python</p>\n<p>Language:   Hello World  </p>\n<p>Count: 6</p>"
    },
    {
      "id": "b",
      "code": "<h1>HELLO_WORLD</h1>\n<p>Message: hello_world</p>\n<p>Language: Python</p>\n<p>Count: 13</p>"
    },
    {
      "id": "c",
      "code": "<h1>HELLO_WORLD</h1>\n<p>Message: hello_world</p>\n<p>Language: Python</p>\n<p>Count: 11</p>"
    },
    {
      "id": "d",
      "code": "<h1>HELLO WORLD</h1>\n<p>Message: hello world</p>\n<p>Language: Python</p>\n<p>Count: 11</p>"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The original argument includes the two surrounding spaces, so its length is 13. strip, lower, and replace produce hello_world; capitalize produces Python."
},
{
  "id": "6406531423246",
  "type": "single",
  "topic": "Combining Python Template and Jinja",
  "prompt": "What is printed by python app.py hybrid?",
  "code": "from string import Template\nfrom jinja2 import Template as JinjaTemplate\nimport sys\n\nmode = sys.argv[1]\ndata = {\"user\": \"Bob\", \"language\": \"JavaScript\", \"project\": \"web app\",\n        \"status\": \"completed\"}\ntemplate_str = \"Hello ${user}! Your {{project}} written in {{language}} is ${status}.\"\n\nif mode == \"hybrid\":\n    intermediate = Template(template_str).substitute(data)\n    print(JinjaTemplate(intermediate).render(data))\nelse:\n    print(JinjaTemplate(template_str).render(data))",
  "options": [
    {
      "id": "a",
      "text": "Hello ${user}! Your {{project}} written in {{language}} is ${status}."
    },
    {
      "id": "b",
      "text": "Hello Bob! Your {{project}} written in {{language}} is completed."
    },
    {
      "id": "c",
      "text": "Hello Bob! Your web app written in JavaScript is completed."
    },
    {
      "id": "d",
      "text": "Hello ${user}! Your web app written in JavaScript is ${status}."
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "string.Template substitutes the dollar placeholders first. Jinja then renders the double-brace placeholders."
},
{
  "id": "6406531231107",
  "type": "single",
  "topic": "Jinja parent blocks",
  "prompt": "A child template uses {{ super() }} inside its content block. What does it do?",
  "options": [
    {
      "id": "a",
      "text": "Raises an error"
    },
    {
      "id": "b",
      "text": "Completely replaces the parent block"
    },
    {
      "id": "c",
      "text": "Includes the parent block content in the child block"
    },
    {
      "id": "d",
      "text": "Ignores the parent block"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "super() renders the parent block at the position where it is called.",
  "code": "{# base.html #}\n{% block content %}Base content{% endblock %}\n\n{# home.html #}\n{% extends \"base.html\" %}\n{% block content %}{{ super() }} Child content{% endblock %}"
},
{
  "id": "6406531231108",
  "type": "single",
  "topic": "Jinja loop filtering",
  "prompt": "What is printed on the terminal?",
  "options": [
    {
      "id": "a",
      "text": "appledatefig"
    },
    {
      "id": "b",
      "text": "apple date fig"
    },
    {
      "id": "c",
      "text": "banana cherry elderberry"
    },
    {
      "id": "d",
      "text": "bananacherryelderberry"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Only apple, date and fig have length less than 6. Template whitespace may vary.",
  "code": "from jinja2 import Template\n\nitems = [\"apple\", \"banana\", \"cherry\", \"date\", \"elderberry\", \"fig\"]\nt = Template(\"{% for item in data %}{% if item|length < 6 %}{{ item }} {% endif %}{% endfor %}\")\nprint(t.render(data=items))"
},
{
  "id": "6406531231123",
  "type": "single",
  "topic": "Jinja filtered for loop",
  "prompt": "Which list items appear in the rendered HTML?",
  "options": [
    {
      "id": "a",
      "text": "Teddy Bear and Wall Clock"
    },
    {
      "id": "b",
      "text": "All gifts"
    },
    {
      "id": "c",
      "text": "Coffee Mug and Notebook"
    },
    {
      "id": "d",
      "text": "No items because the loop syntax is invalid"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Jinja supports a condition on the loop. Only Coffee Mug and Notebook have price below 200 and rating above 4.",
  "code": "{% set gifts = [\n  {\"name\": \"Teddy Bear\", \"price\": 250, \"rating\": 4.2},\n  {\"name\": \"Coffee Mug\", \"price\": 150, \"rating\": 4.5},\n  {\"name\": \"Keychain\", \"price\": 100, \"rating\": 3.9},\n  {\"name\": \"Notebook\", \"price\": 180, \"rating\": 4.7},\n  {\"name\": \"Wall Clock\", \"price\": 300, \"rating\": 4.0}\n] %}\n<ul>\n{% for gift in gifts if gift.price < 200 and gift.rating > 4 %}\n  <li>{{ gift.name }} - {{ gift.price }} - {{ gift.rating }}</li>\n{% endfor %}\n</ul>"
},
{
  "id": "6406531231127",
  "type": "single",
  "topic": "Jinja macro arguments",
  "prompt": "What option describes the generated option elements?",
  "options": [
    {
      "id": "a",
      "code": "<option value=\"field value\">zero</option>\n<option value=\"field value\">one</option>\n<option value=\"field value\">two</option>\n<option value=\"field value\">three</option>"
    },
    {
      "id": "b",
      "code": "<option value=\"zero\">content value</option>\n<option value=\"one\">content value</option>"
    },
    {
      "id": "c",
      "code": "<option value=\"0\">zero</option>\n<option value=\"1\">one</option>\n<option value=\"2\">two</option>\n<option value=\"3\">three</option>"
    },
    {
      "id": "d",
      "code": "<option value=\"zero\">0</option>\n<option value=\"one\">1</option>\n<option value=\"two\">2</option>\n<option value=\"three\">3</option>"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The macro's first argument receives item.content and its second argument keeps the default. The value attribute is the literal default field value.",
  "code": "{% macro render_field(value=\"field value\", content=\"content value\") %}\n  <option value=\"{{ value }}\">{{ content }}</option>\n{% endmacro %}\n{% set items = [{\"content\": \"zero\"}, {\"content\": \"one\"},\n                {\"content\": \"two\"}, {\"content\": \"three\"}] %}\n{% for item in items %}\n  {{ render_field(item.content) }}\n{% endfor %}"
}
]
};
