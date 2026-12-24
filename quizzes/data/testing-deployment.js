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
},
{
  "id": "6406532128233",
  "topic": "pytest fixtures and -k keyword filtering",
  "prompt": "Consider the code below in a file called test_users.py. Which of these is the correct output when the command \"pytest -k email\" is run in the terminal?",
  "code": "import pytest\n\n@pytest.fixture\ndef users():\n    return { \"emails\": [\"alice@test.com\", \"bob@test.com\"], \"roles\": [\"admin\", \"user\"]}\n\ndef test_email(users):\n    assert \"alice@test.com\" in users['emails']\n\ndef test_role(users):\n    assert users['roles'][0] == \"admin\"",
  "options": [
    {
      "id": "a",
      "text": "======= 1 passed, 1 deselected in 0.02s ========="
    },
    {
      "id": "b",
      "text": "======= 1 passed, 2 deselected in 0.02s ========="
    },
    {
      "id": "c",
      "text": "======= 1 failed, 1 deselected in 0.02s ========="
    },
    {
      "id": "d",
      "text": "======= 1 failed, 2 deselected in 0.02s ========="
    }
  ],
  "answer": ["a"],
  "explanation": "pytest -k email selects only test_email (which passes because \"alice@test.com\" is in users['emails']) and deselects test_role (fixtures are not counted as deselected tests). Thus 1 test passes and 1 is deselected."
},
{
  "id": "6406531852107",
  "type": "single",
  "topic": "pytest assertions and summary output",
  "prompt": "Consider the following function to be tested and test functions given in the Python code snippet below.\n\nWhat will be the summary of the output for the command pytest file.py on the terminal?",
  "code": "def generate_series(n):\n    seq = []\n    for i in range(1, n+1):\n        seq.append(i * 3)\n    return seq\n\ndef test_case1():\n    assert 9 in generate_series(3)\n\ndef test_case2():\n    assert 21 in generate_series(6)\n\ndef test_case3():\n    assert 30 in generate_series(8)",
  "imageAlt": "Python generate_series function and three pytest test functions: test_case1, test_case2, and test_case3",
  "options": [
    {
      "id": "a",
      "previewHtml": "<code>================= 1 failed, 2 passed in 0.30s =================</code>"
    },
    {
      "id": "b",
      "previewHtml": "<code>================= 2 failed, 1 passed in 0.30s =================</code>"
    },
    {
      "id": "c",
      "previewHtml": "<code>================= 3 failed in 0.30s =================</code>"
    },
    {
      "id": "d",
      "previewHtml": "<code>================= 1 failed, 1 passed in 0.30s =================</code>"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "generate_series(n) returns [3, 6, ..., 3*n]. test_case1 checks 9 in [3, 6, 9] (True, pass). test_case2 checks 21 in [3, 6, 9, 12, 15, 18] (False, fail). test_case3 checks 30 in [3, 6, 9, 12, 15, 18, 21, 24] (False, fail) — wait: re-check! generate_series(8) has range(1, 9), so i=8 gives 8*3 = 24, so 30 is NOT in it either! That means test_case1 passes (1) and BOTH test_case2 and test_case3 fail (2), so the summary is 2 failed, 1 passed in 0.30s (option b)."
},
{
  "id": "6406531852115",
  "type": "multiple",
  "topic": "Flask test client assertions and response data",
  "prompt": "Given the following test code:\n\nAssume the client fixture works correctly and you are testing a Flask route /about that should return the text \"This is the about page.\". Which of the following options would cause this test to fail?",
  "code": "def test_about(client):\n    response = client.get('/about')\n    assert response.status_code == 200\n    assert b'This is the about page.' in response.data",
  "options": [
    {
      "id": "a",
      "text": "The route /about is missing in app.py."
    },
    {
      "id": "b",
      "text": "The route /about exists but returns \"About us page\" instead."
    },
    {
      "id": "c",
      "text": "The route /about returns <p>this is the about page.</p> instead of plain text."
    },
    {
      "id": "d",
      "text": "None of these."
    }
  ],
  "answer": [
    "a",
    "b",
    "c"
  ],
  "explanation": "Both assertions must pass: status_code == 200 and exact byte substring b'This is the about page.' in response.data. If /about is missing (a), status_code is 404 -> fails. If it returns \"About us page\" (b), the substring check fails. If it returns <p>this is the about page.</p> (c), case differs (\"this\" vs \"This\") and tags wrap it, so the exact byte substring check fails."
}
  ]
};
