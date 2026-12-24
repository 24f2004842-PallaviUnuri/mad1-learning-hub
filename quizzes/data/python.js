window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["python"] = {
  questions: [{
  "id": "6406532128232",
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
  "answer": ["a"],
  "explanation": "In the screenshot, each option uses 2-space indentation inside the with block, with print(max_m) outside the with block. Options a and c skip the header using next(rows) and take max(r[2:]) for the course columns, while options b and d omit next(rows) and take max(r) across the entire row."
}]
};
