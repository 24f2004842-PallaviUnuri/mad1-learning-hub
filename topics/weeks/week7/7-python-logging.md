---
title: Python Logging
---

# Python Logging

Logging records events while a program runs. It helps you understand what happened, find errors and follow the sequence of operations. Unlike a plain `print()`, a log message has a severity level and can be filtered or formatted.

# 1. Start with a log message

Python includes the `logging` module.

```python
import logging

logging.warning("A value is missing")
logging.error("Calculation failed")
```

With the usual default configuration, WARNING and ERROR appear. The default threshold is WARNING, so DEBUG and INFO are normally hidden.

# 2. Understand the levels

| Level | Value | Typical use |
| --- | ---: | --- |
| DEBUG | 10 | Detailed information for tracing execution |
| INFO | 20 | A normal event, such as a completed calculation |
| WARNING | 30 | Something unexpected that may need attention |
| ERROR | 40 | An operation failed |
| CRITICAL | 50 | A serious failure |

The configured threshold includes messages at that level and above.

- DEBUG shows all five levels.
- INFO shows INFO, WARNING, ERROR and CRITICAL.
- WARNING shows WARNING, ERROR and CRITICAL.
- ERROR shows ERROR and CRITICAL.
- CRITICAL shows only CRITICAL.

# 3. Set the level with basicConfig

```python
import logging

logging.basicConfig(level=logging.INFO)
logging.debug("Starting")
logging.info("Processing")
logging.warning("Value is missing")
```

Output on the default logging stream

```text
INFO:root:Processing
WARNING:root:Value is missing
```

DEBUG is below INFO and is filtered out. For a fresh script, `basicConfig` sets up the root logger. If handlers already exist, calling it again usually has no effect unless configured with `force=True`. Flask and test runners may already configure logging.

# 4. Read the message format

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s:%(name)s:%(message)s"
)
logging.info("Ready")
```

This prints `INFO:root:Ready` on the logging stream.

| Field | Meaning |
| --- | --- |
| `%(levelname)s` | Severity name, such as INFO |
| `%(name)s` | Logger name, such as root |
| `%(message)s` | The message after inserting arguments |
| `%(asctime)s` | Time of the log record |

For example, `format="%(asctime)s - %(levelname)s - %(message)s"` adds a timestamp. The exact time changes each run. Logging normally writes to standard error, while `print()` normally writes to standard output.

# 5. Insert values into messages

```python
import logging

logging.basicConfig(level=logging.INFO)
number = 7
logging.info("Processing number: %d", number)
```

The message becomes `Processing number: 7`. The logging module formats the arguments when it needs the message. A log call does not stop a function or return a result for you.

# 6. Follow branches and command-line arguments

Consider a fresh script named `calculate.py`.

```python
import logging
import sys

logging.basicConfig(
    level=logging.WARNING,
    format="%(levelname)s - %(message)s"
)

def calculate(number):
    logging.debug("Starting calculation")
    logging.info("Processing number: %d", number)
    if number == 0:
        logging.warning("Cannot divide by zero")
        return None
    if number < 0:
        logging.error("Negative number: %d", number)
        return None
    result = 100 / number
    logging.info("Calculation completed")
    return result

try:
    number = int(sys.argv[1])
    result = calculate(number)
    if result is not None:
        print("Result:", result)
except IndexError:
    logging.critical("No argument provided")
except ValueError:
    logging.error("Argument must be an integer")
```

| Command | Visible output |
| --- | --- |
| `python calculate.py -5` | `ERROR - Negative number: -5` |
| `python calculate.py 0` | `WARNING - Cannot divide by zero` |
| `python calculate.py 4` | `Result: 25.0` |
| `python calculate.py` | `CRITICAL - No argument provided` |
| `python calculate.py abc` | `ERROR - Argument must be an integer` |

For `-5`, the DEBUG and INFO calls run but are filtered. The negative branch logs ERROR and returns None, so the print statement is skipped. The zero branch is not taken. For `4`, the INFO completion message is hidden and the result is printed.

# 7. Solve output questions step by step

1. Find the effective logging level in `basicConfig` or the logger configuration.
2. Read the command-line arguments and convert them if the code does so.
3. Follow only the branches that execute, including early returns and exceptions.
4. List the log calls reached in order.
5. Remove messages below the threshold.
6. Include any separate `print()` output and apply the requested format.

For purpose questions, remember that logging records events for later inspection. Recording an event does not itself change application behaviour.

# 8. Practice checks

## Check 1

```python
import logging
logging.basicConfig(level=logging.INFO, format="%(message)s")
logging.debug("A")
logging.info("B")
logging.warning("C")
```

What appears?

- A. A, B and C
- B. B and C
- C. C only

**Answer — B.** DEBUG is below INFO. INFO and WARNING meet the threshold.

## Check 2

```python
import logging
logging.basicConfig(level=logging.ERROR, format="%(message)s")
logging.warning("Retrying")
logging.error("Failed")
logging.critical("Stopped")
```

**Answer —** `Failed` followed by `Stopped`. WARNING is below ERROR.

## Check 3

In the `calculate.py` example, what changes when the threshold is INFO and the argument is `-5`?

**Answer —** The INFO message `Processing number: -5` appears before the ERROR. DEBUG remains hidden and the function returns before the completion message.

## Check 4

Why might a program show a result even when all its INFO messages are hidden?

**Answer —** A separate `print()` is not controlled by the logging threshold.
