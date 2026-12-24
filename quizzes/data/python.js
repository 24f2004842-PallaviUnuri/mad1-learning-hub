window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["python"] = {
  questions: [{
  "id": "6406532128232",
  "type": "multiple",
  "topic": "Python csv module",
  "prompt": "Consider the following csv file.Choose the correct Python code that will print the output: ['90', '76', '81']?",
   "image": "../assets/images/questions/python_images/6406532128232.png",
 "options": [
    {
      "id": "a",
      "code": "import csv\n\nwith open(\"marks.csv\") as marks:\n  rows = csv.reader(marks)\n  next(rows)\n  max_m = [max(r[2:]) for r in rows]\nprint(max_m)"
    },
    {
      "id": "b",
      "code": "import csv\n\nwith open(\"marks.csv\") as marks:\n  rows = csv.reader(marks)\n  max_m = [max(r) for r in rows]\nprint(max_m)"
    },
    {
      "id": "c",
      "code": "import csv\n\nwith open(\"marks.csv\") as marks:\n  rows = csv.reader(marks)\n  next(rows)\n  max_m = [max(r[2:]) for r in rows]\nprint(max_m)"
    },
    {
      "id": "d",
      "code": "import csv\n\nwith open(\"marks.csv\") as marks:\n  rows = csv.reader(marks)\n  max_m = [max(r) for r in rows]\nprint(max_m)"
    }
  ],
  "answer": ["a", "c"],
  "explanation": "As currently written, options a and c contain the same code. Both skip the header using next(rows) and take max(r[2:]) for the course columns. Options b and d include the header and compare the entire row."
},
{
  "id": "6406531852104",
  "type": "comprehension",
  "topic": "Python sys.argv CLI argument parsing",
  "prompt": "Based on the above data, answer the given subquestions.",
  "code": "# File name: file.py\nimport sys\n\nstudents = {\n    \"102\": \"Anant\",\n    \"103\": \"Dhavan\",\n    \"104\": \"Veda\"\n}\n\nargs = sys.argv\n\nif len(args) >= 3 and args[1] == \"find\":\n    sid = args[2]\n    if sid in students and students[sid][-2:] in \"Ramananda\":\n        print(\"Student found:\", students[sid])\n    else:\n        print(\"Student not found!\")\nelse:\n    print(\"Invalid command!\")"
  ,"imageAlt": "Python file.py snippet defining students dictionary and parsing sys.argv for find commands",
  "options": [],
  "answer": [],
  "explanation": "Shared context block for subquestions 4 and 5 (excluded from scoring). It checks len(args) >= 3 and args[1] == \"find\", looks up sid = args[2] in students, and prints \"Student found: <name>\" only if the last two characters of students[sid] appear in \"Ramananda\"."
},
{
  "id": "6406531852105",
  "type": "multiple",
  "parentId": "6406531852104",
  "topic": "Python sys.argv CLI argument parsing",
  "prompt": "Which of the following statements is/are correct ?",
  "options": [
    {
      "id": "a",
      "text": "For the command: python file.py find 103 , the terminal output is: Student not found!"
    },
    {
      "id": "b",
      "text": "For the command: python file.py find 103 , the terminal output is: Student found: Dhavan"
    },
    {
      "id": "c",
      "text": "For the command: python file.py find 104 sid , the terminal output is: IndexError: list index out of range"
    },
    {
      "id": "d",
      "text": "For the command: python file.py find 102 , the terminal output is: Student found: Anant"
    },
    {
      "id": "e",
      "text": "For the command: python file.py find 104 sid , the terminal output is: Student found: Veda"
    }
  ],
  "answer": [
    "b",
    "e"
  ],
  "explanation": "For find 103, Dhavan[-2:] is \"an\", which occurs in \"Ramananda\", so the output is Student found: Dhavan. For find 104 sid, the extra argument is ignored and Veda[-2:] is \"da\", which also occurs in \"Ramananda\". The output is Student found: Veda. For find 102, Anant[-2:] is \"nt\", which does not occur in \"Ramananda\"."
},
{
  "id": "6406531852106",
  "type": "multiple",
  "parentId": "6406531852104",
  "topic": "Python sys.argv CLI argument parsing",
  "prompt": "Which of the following commands will give the terminal output as:",
  "code": "Invalid command!",
  "options": [
    {
      "id": "a",
      "text": "python file.py find 104 sid"
    },
    {
      "id": "b",
      "text": "python file.py 102 find sid"
    },
    {
      "id": "c",
      "text": "python file.py find 105 sid"
    },
    {
      "id": "d",
      "text": "python file.py find"
    }
  ],
  "answer": [
    "b",
    "d"
  ],
  "explanation": "From Question 3's file.py, \"Invalid command!\" is printed when not (len(args) >= 3 and args[1] == \"find\"). Option b has args[1] == \"102\" (not \"find\"), and Option d has len(args) == 3 with no sid (args[2] missing -> IndexError, not \"Invalid command!\"). Option a prints \"Student found: Veda\", and Option c prints \"Student not found!\"."
}]
};
