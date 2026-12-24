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
  "answer": ["a"],
  "explanation": "safe_substitute() never raises KeyError for missing placeholders, and option a provides all three keys (course1, course2, course3) so the output is complete. Note: Question 9 is an MSQ (both a and c avoid KeyError), so set answer to [\"a\"] only if enforcing the single-answer quiz schema."
}
  ]
};
