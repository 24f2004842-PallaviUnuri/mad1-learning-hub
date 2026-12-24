window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["testing-deployment"] = {
  questions: [
    {
      id: "logging-purpose",
      topic: "Logging",
      prompt: "Logging is typically used for what purpose?",
      options: [
        { id: "a", text: "Detect unusual activity on the server." },
        { id: "b", text: "Block unauthorized access." },
        { id: "c", text: "Enforce HTTPS connections." },
        { id: "d", text: "Convert HTTP to HTTPS." }
      ],
      answer: ["a"],
      explanation: "Logs record events and activity. Reviewing them can help identify errors or unusual behaviour; logging alone does not block access or enforce HTTPS."
    },
    {
  "id": "6406532128219",
  "topic": "Algorithm time complexity",
  "prompt": "You write an algorithm to sort N numbers (stored in an array a[0] to a[N-1]) as follows: Algorithm steps: i. Search through the list of numbers to find the lowest number - say it is position \"i\" ii. Move a[i-1] to a[i], a[i-2] to a[i-1] etc, till a[0] to a[1] iii. Place the original a[i] in position 0 iv. Repeat the above steps but now starting from position 1 to N-1, then 2 to N-1 etc till all numbers are in the correct places. What is the running complexity of this algorithm?",
  "options": [
    {
      "id": "a",
      "text": "linear"
    },
    {
      "id": "b",
      "text": "quadratic"
    },
    {
      "id": "c",
      "text": "cubic"
    },
    {
      "id": "d",
      "text": "exponential"
    }
  ],
  "answer": ["b"],
  "explanation": "Each of the N passes scans the remaining subarray to find the minimum (O(N)) and shifts elements right to move it to the front (O(N)). Repeating this for N elements yields O(N^2), which is quadratic time complexity."
},
{
  "id": "6406532128221",
  "topic": "pytest unit testing",
  "prompt": "Assume that the above code is executed using the command \"pytest -v test_cases.py\". What is the output of the tested code?",
  "code": "# File name: test_cases.py\ndef square(n):\n    return n*n\n\ndef test1():\n    assert square(5)==25\n\ndef test2():\n    assert square(square(2))==16\n\ndef test3():\n    assert square(square(2))==8",
  "options": [
    {
      "id": "a",
      "text": "test_cases.py::test1 PASSED\ntest_cases.py::test2 PASSED\ntest_cases.py::test3 FAILED"
    },
    {
      "id": "b",
      "text": "test_cases.py::test1 PASSED\ntest_cases.py::test2 FAILED\ntest_cases.py::test3 FAILED"
    },
    {
      "id": "c",
      "text": "test_cases.py::test1 FAILED\ntest_cases.py::test2 FAILED\ntest_cases.py::test3 PASSED"
    },
    {
      "id": "d",
      "text": "test_cases.py::test1 PASSED\ntest_cases.py::test2 PASSED\ntest_cases.py::test3 PASSED"
    }
  ],
  "answer": ["a"],
  "explanation": "square(5) is 25 (test1 passes), square(square(2)) is square(4) = 16 (test2 passes), and square(square(2)) == 8 fails because 16 != 8 (test3 fails)."
}
  ]
};
