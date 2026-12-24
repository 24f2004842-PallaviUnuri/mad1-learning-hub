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
    "b"
  ],
  "explanation": "generate_series(3) contains 9, so test_case1 passes. generate_series(6) ends at 18, so 21 is absent and test_case2 fails. generate_series(8) ends at 24, so 30 is absent and test_case3 fails. The summary is 2 failed and 1 passed."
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
},
{
  "id": "6406531852127",
  "type": "multiple",
  "topic": "Running pytest from the command line",
  "prompt": "Which commands are valid for running pytest from the command line?",
  "options": [
    {
      "id": "a",
      "code": "pytest"
    },
    {
      "id": "b",
      "code": "pytest test_file.py"
    },
    {
      "id": "c",
      "code": "pytest -run"
    },
    {
      "id": "d",
      "code": "pytest -k \"login\""
    }
  ],
  "answer": [
    "a",
    "b",
    "d"
  ],
  "explanation": "pytest discovers tests by default, accepts a test file path, and supports -k to select tests by name. -run is not the option for running tests."
},
{
  "id": "6406531852128",
  "type": "single",
  "topic": "Python assertions and exceptions",
  "prompt": "Which assertion raises an exception when evaluated with this function?",
  "code": "def max_value(nums):\n    if not nums:\n        return None\n    return max(nums)\n\ndef test_max_value():\n    # Assertions to test max_value\n    pass",
  "options": [
    {
      "id": "a",
      "code": "assert max_value([3, 7, 2]) == 7"
    },
    {
      "id": "b",
      "code": "assert max_value([]) is None"
    },
    {
      "id": "c",
      "code": "assert max_value(\"abczfk\") == \"z\""
    },
    {
      "id": "d",
      "code": "assert max_value(1) == 1"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The first three assertions pass. An integer is not iterable, so max(1) raises TypeError."
},
{
  "id": "6406531852133",
  "type": "single",
  "topic": "Python logging levels",
  "prompt": "What will be displayed in the output?",
  "code": "import logging\n\nlogging.basicConfig(level=logging.INFO,\n                    format='%(levelname)s:%(name)s:%(message)s')\n\nlogging.debug(\"Debug message\")\nlogging.info(\"Info message\")\nlogging.warning(\"Warning message\")",
  "options": [
    {
      "id": "a",
      "text": "All three messages will be displayed"
    },
    {
      "id": "b",
      "text": "Only the info and warning messages will be displayed"
    },
    {
      "id": "c",
      "text": "Only the warning message will be displayed"
    },
    {
      "id": "d",
      "text": "Only the info and debug messages will be displayed"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "With the logging level set to INFO, INFO and WARNING messages are emitted. DEBUG is below the configured threshold."
},
{
  "id": "6406531852134",
  "type": "single",
  "topic": "Pytest fixture scope",
  "prompt": "When running pytest -v, how many times will the sample_data fixture be executed?",
  "code": "import pytest\n\n@pytest.fixture\ndef sample_data():\n    return {\"name\": \"John\", \"age\": 30}\n\ndef test_name(sample_data):\n    assert sample_data[\"name\"] == \"John\"\n\ndef test_age(sample_data):\n    assert sample_data[\"age\"] == 30",
  "options": [
    {
      "id": "a",
      "text": "Once for all tests"
    },
    {
      "id": "b",
      "text": "Twice, once for each test"
    },
    {
      "id": "c",
      "text": "Once during collection phase only"
    },
    {
      "id": "d",
      "text": "It depends on the pytest configuration"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The default fixture scope is function. Each of the two tests requests sample_data, so it is created twice."
},
{
  "id": "6406531852135",
  "type": "single",
  "topic": "Pytest marker expressions",
  "prompt": "Running pytest -m \"unit and not slow\" will execute which tests?",
  "code": "@pytest.mark.slow\ndef test_database():\n    pass\n\n@pytest.mark.unit\ndef test_calculation():\n    pass\n\n@pytest.mark.slow\n@pytest.mark.unit\ndef test_complex():\n    pass",
  "options": [
    {
      "id": "a",
      "text": "test_database and test_complex"
    },
    {
      "id": "b",
      "text": "Only test_calculation"
    },
    {
      "id": "c",
      "text": "test_calculation and test_complex"
    },
    {
      "id": "d",
      "text": "All three tests"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The expression selects tests marked unit and excludes tests marked slow. Only test_calculation meets both conditions."
},
{
  "id": "6406532265552",
  "type": "single",
  "topic": "Pytest fixture execution",
  "prompt": "What is the output of pytest -v test_fixture.py? Assume the tests run in the same session and global state is preserved.",
  "code": "import pytest\n\nvalue = 0\n\n@pytest.fixture\ndef update():\n    global value\n    value = value + 1\n    return value\n\ndef test_case1(update):\n    assert update == 1\n\ndef test_case2(update):\n    assert update == 2",
  "options": [
    {
      "id": "a",
      "text": "test_case1 FAILED\ntest_case2 FAILED"
    },
    {
      "id": "b",
      "text": "test_case1 PASSED\ntest_case2 FAILED"
    },
    {
      "id": "c",
      "text": "test_case1 FAILED\ntest_case2 PASSED"
    },
    {
      "id": "d",
      "text": "test_case1 PASSED\ntest_case2 PASSED"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The function-scoped fixture runs for each test and increments the global value. The first test receives 1 and the second receives 2."
},
{
  "id": "6406532265554",
  "type": "single",
  "topic": "Pytest marker selection",
  "prompt": "Which command produces the output 2 passed, 2 deselected for this test file?",
  "code": "import pytest\n\ndef calculate_tax(amount):\n    return amount * 0.1\n\ndef process_payment(amount):\n    if amount <= 0:\n        raise ValueError(\"Invalid amount\")\n    return amount\n\n@pytest.mark.unit\ndef test_tax_calculation():\n    assert calculate_tax(100) == 10\n\n@pytest.mark.integration\ndef test_payment_processing():\n    assert process_payment(50) == 50\n\n@pytest.mark.slow\n@pytest.mark.integration\ndef test_full_transaction():\n    result = process_payment(calculate_tax(200))\n    assert result == 2\n\n@pytest.mark.unit\ndef test_negative_tax():\n    assert calculate_tax(-50) == -5",
  "options": [
    {
      "id": "a",
      "code": "pytest payment_tests.py -m unit"
    },
    {
      "id": "b",
      "code": "pytest payment_tests.py -m integration"
    },
    {
      "id": "c",
      "code": "pytest payment_tests.py -m \"not slow\""
    },
    {
      "id": "d",
      "code": "pytest payment_tests.py -m \"slow or integration\""
    },
    {
      "id": "e",
      "text": "None of these"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Two tests have the unit marker. Selecting unit runs those two and deselects the other two."
},
{
  "id": "6406532265585",
  "type": "single",
  "topic": "Unit testing and TDD",
  "prompt": "Statement 1: Unit testing is strictly a black-box technique because developers only care about final function output.\nStatement 2: Test-driven development asks developers to write unit tests before the production implementation.\nChoose the correct option.",
  "options": [
    {
      "id": "a",
      "text": "Both statements are correct"
    },
    {
      "id": "b",
      "text": "Both statements are incorrect"
    },
    {
      "id": "c",
      "text": "Statement 1 is incorrect, but Statement 2 is correct"
    },
    {
      "id": "d",
      "text": "Statement 1 is correct, but Statement 2 is incorrect"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Unit tests can use knowledge of implementation details. TDD starts by writing a failing test before implementing the behavior."
},
{
  "id": "6406531404641",
  "type": "single",
  "topic": "Software testing types",
  "prompt": "Match the five testing types in the table to their focus areas.",
  "image": "../assets/images/questions/mad1/6406531404641-testing.png",
  "imageAlt": "Table matching unit, integration, system, system automation, and acceptance tests to focus areas",
  "options": [
    {
      "id": "a",
      "text": "1-a, 2-c, 3-b, 4-d, 5-e"
    },
    {
      "id": "b",
      "text": "1-b, 2-c, 3-a, 4-e, 5-d"
    },
    {
      "id": "c",
      "text": "1-e, 2-d, 3-b, 4-a, 5-c"
    },
    {
      "id": "d",
      "text": "1-e, 2-d, 3-c, 4-a, 5-b"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Unit tests cover small units, integration tests cover connected modules, system tests cover the whole application, automation can simulate browser interaction, and acceptance testing involves users."
},
{
  "id": "6406531404645",
  "type": "single",
  "topic": "Python logging thresholds",
  "prompt": "What is logged when running python logger_test.py -5?",
  "code": "import logging\nimport sys\n\nlogging.basicConfig(level=logging.WARNING,\n                    format=\"%(asctime)s - %(levelname)s - %(message)s\")\n\ndef process_data(num):\n    logging.debug(\"Starting data processing\")\n    logging.info(\"Processing number: %d\", num)\n    if num == 0:\n        logging.warning(\"Zero value detected - potential division by zero\")\n        return None\n    elif num < 0:\n        logging.error(\"Negative number provided: %d\", num)\n        return None\n    result = 100 / num\n    logging.info(\"Calculation completed successfully\")\n    return result\n\ntry:\n    input_num = int(sys.argv[1])\n    result = process_data(input_num)\n    if result:\n        print(f\"Result: {result}\")\nexcept IndexError:\n    logging.critical(\"No command line argument provided\")\nexcept ValueError:\n    logging.error(\"Invalid input - not a number\")",
  "options": [
    {
      "id": "a",
      "text": "DEBUG, INFO, and ERROR messages"
    },
    {
      "id": "b",
      "text": "A WARNING about division by zero and an ERROR about -5"
    },
    {
      "id": "c",
      "text": "Two INFO messages and an ERROR"
    },
    {
      "id": "d",
      "text": "Only an ERROR: Negative number provided: -5"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The WARNING threshold suppresses DEBUG and INFO. A negative number triggers the ERROR branch and returns None."
},
{
  "id": "6406531404647",
  "type": "multiple",
  "topic": "Flask testing with pytest",
  "prompt": "Which statements about testing Flask with pytest are true?",
  "options": [
    {
      "id": "a",
      "text": "You must import FlaskClient from flask.testing."
    },
    {
      "id": "b",
      "text": "Tests use the test_ prefix by default."
    },
    {
      "id": "c",
      "text": "Routes cannot be tested using client.get()."
    },
    {
      "id": "d",
      "text": "Fixtures help simulate isolated environments."
    }
  ],
  "answer": [
    "b",
    "d"
  ],
  "explanation": "Pytest discovers test_ functions by default. Flask's test client can issue requests, and fixtures can supply fresh clients."
},
{
  "id": "6406531404650",
  "type": "single",
  "topic": "Pytest marker expressions",
  "prompt": "Which command produces 1 passed and 3 deselected for this test file?",
  "code": "import pytest\n\ndef multiply(a, b):\n    return a * b\n\ndef divide(a, b):\n    if b == 0:\n        raise ValueError(\"Cannot divide by zero\")\n    return a / b\n\n@pytest.mark.unit\ndef test_multiply_positive():\n    assert multiply(3, 4) == 12\n\n@pytest.mark.integration\ndef test_divide_normal():\n    assert divide(10, 2) == 5.0\n\n@pytest.mark.slow\n@pytest.mark.integration\ndef test_complex_calculation():\n    result = divide(multiply(6, 7), 2)\n    assert result == 21.0\n\n@pytest.mark.unit\ndef test_multiply_negative():\n    assert multiply(-2, 3) == -6",
  "options": [
    {
      "id": "a",
      "code": "pytest math_tests.py -m unit"
    },
    {
      "id": "b",
      "code": "pytest math_tests.py -m \"slow and integration\""
    },
    {
      "id": "c",
      "code": "pytest math_tests.py -m integration"
    },
    {
      "id": "d",
      "code": "pytest math_tests.py -m \"not slow\""
    },
    {
      "id": "e",
      "text": "None of these"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Only test_complex_calculation has both slow and integration markers. The paper also marks not slow, but that selects three tests."
},
{
  "id": "6406531423236",
  "type": "single",
  "topic": "Pytest assertion summary",
  "prompt": "What is the result of pytest -v main_test.py?",
  "code": "import pytest\n\nclass TestGroup:\n    def do_something(self, x, y):\n        return x % y\n\n    def test_one(self):\n        assert self.do_something(10, 5) == 0, \"Is 5 factor of 10?\"\n\n    def test_two(self):\n        assert self.do_something(32, 5) == 0, \"Is 5 factor of 32?\"",
  "options": [
    {
      "id": "a",
      "text": "One failed, one passed"
    },
    {
      "id": "b",
      "text": "Two passed"
    },
    {
      "id": "c",
      "text": "Two failed"
    },
    {
      "id": "d",
      "text": "One passed, one skipped"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "10 % 5 is zero, so test_one passes. 32 % 5 is 2, so test_two fails."
},
{
  "id": "6406531231120",
  "type": "single",
  "topic": "Pytest marker selection",
  "prompt": "What happens when pytest -m check runs? Assume the marker is registered and all selected tests run normally.",
  "options": [
    {
      "id": "a",
      "text": "2 passed, 1 deselected"
    },
    {
      "id": "b",
      "text": "2 passed"
    },
    {
      "id": "c",
      "text": "1 passed, 1 failed"
    },
    {
      "id": "d",
      "text": "2 passed, 1 failed"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Only the two tests marked check are selected. Both assertions pass; the unmarked test is deselected.",
  "code": "import pytest\n\n@pytest.fixture\ndef students():\n    return {\"names\": [\"ravi\", \"raj\"], \"ages\": [12, 9]}\n\n@pytest.mark.check\ndef test_name(students):\n    assert \"ravi\" in students[\"names\"]\n\n@pytest.mark.check\ndef test_age(students):\n    assert students[\"ages\"][0] > 9\n\ndef test_check(students):\n    assert \"raj\" not in students[\"names\"]"
},
{
  "id": "6406531231124",
  "type": "single",
  "topic": "Pytest keyword selection and fixtures",
  "prompt": "A fixture returns 39. Three selected tests assert that it is divisible by 3, 6 and 13 respectively. What is the result of pytest -k divisible?",
  "options": [
    {
      "id": "a",
      "text": "1 passed"
    },
    {
      "id": "b",
      "text": "3 passed"
    },
    {
      "id": "c",
      "text": "1 failed, 2 passed"
    },
    {
      "id": "d",
      "text": "3 errors"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "39 is divisible by 3 and 13, but not by 6. All three test names match divisible.",
  "code": "# conftest.py\nimport pytest\n\n@pytest.fixture\ndef divisible_by_39():\n    return 39\n\n# test_multiples.py\ndef test_divisible_by_3(divisible_by_39):\n    assert divisible_by_39 % 3 == 0\n\ndef test_divisible_by_6(divisible_by_39):\n    assert divisible_by_39 % 6 == 0\n\ndef test_divisible_by_13(divisible_by_39):\n    assert divisible_by_39 % 13 == 0"
}
]
};
