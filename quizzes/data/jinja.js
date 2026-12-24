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
}
  ]
};
