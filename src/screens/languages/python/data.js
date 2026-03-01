export const PythonLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Getting Started',
        description: 'Introduction to Python programming',
        topics: [
          {
            name: 'What is Python?',
            content: 'Python is a high-level, interpreted programming language known for its readable syntax and simplicity. Created in 1989 by Guido van Rossum, Python is used for web development, data science, AI, automation, and more. It\'s perfect for beginners and powerful for experts.',
          },
          {
            name: 'Installation & Setup',
            content: 'Download Python from python.org and install it. Use a code editor like VS Code or PyCharm. Run Python in terminal: python --version. Write scripts in .py files. Interactive mode: python (then type code directly).',
          },
          {
            name: 'Hello World Program',
            content: 'Your first program: print("Hello, World!"). The print() function outputs text. Save as hello.py and run: python hello.py. Python is whitespace-sensitive - proper indentation matters!',
          },
        ],
      },
      {
        title: 'Chapter 2: Basic Concepts',
        description: 'Variables, data types, and operators',
        topics: [
          {
            name: 'Variables & Data Types',
            content: 'Python has flexible typing. Create variables: x = 5 (int), y = 3.14 (float), name = "John" (str), active = True (bool). Python automatically detects type. Use type() to check: type(x). Lists store multiple values: nums = [1, 2, 3].',
          },
          {
            name: 'Operators',
            content: 'Arithmetic: +, -, *, /, //, % (modulo), ** (power). Comparison: ==, !=, <, >, <=, >=. Logical: and, or, not. String: + (concatenate), * (repeat). Assignment: =, +=, -=, etc.',
          },
          {
            name: 'Input & Output',
            content: 'Output with print(). Input: name = input("Enter name: "). Convert types: int(), float(), str(). Format strings: f"Hello {name}" or "Hello {}".format(name). Print multiple: print(a, b, c).',
          },
        ],
      },
      {
        title: 'Chapter 3: Control Flow',
        description: 'Conditions and loops',
        topics: [
          {
            name: 'If Statements',
            content: 'Basic: if condition: code. With alternatives: if x > 5: big() elif x == 5: medium() else: small(). Python uses colons and indentation. Multiple conditions: if x > 0 and y < 10:. Nested ifs possible.',
          },
          {
            name: 'Loops',
            content: 'For loop: for i in range(5): print(i). Iterate lists: for item in mylist:. While loop: while x < 10: x += 1. Break exits loop, continue skips iteration. Loop-else: runs if loop completes normally.',
          },
          {
            name: 'List Comprehension',
            content: 'Concise syntax for creating lists. [x*2 for x in range(5)] creates [0,2,4,6,8]. With condition: [x for x in nums if x > 5]. Replaces many loops. Very Pythonic and efficient.',
          },
        ],
      },
      {
        title: 'Chapter 4: Functions & Modules',
        description: 'Reusable code and libraries',
        topics: [
          {
            name: 'Defining Functions',
            content: 'def add(a, b): return a + b. Parameters are placeholders, arguments are values. Return sends results back. Default parameters: def greet(name="User"):. Multiple returns: return x, y.',
          },
          {
            name: 'Advanced Function Features',
            content: '*args allows variable arguments: def func(*args). **kwargs allows keyword arguments: def func(**kwargs). Lambda functions: square = lambda x: x**2. Use for simple, one-line functions. Map, filter, reduce work with lambdas.',
          },
          {
            name: 'Modules & Libraries',
            content: 'Import modules: import math, from math import sqrt. Popular: datetime, json, requests, numpy, pandas. pip install package_name. Organize code in .py files. from mymodule import function. Use __name__ == "__main__" for runnable scripts.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Basics',
        description: 'Test fundamental Python concepts',
        questions: [
          {
            question: 'How do you create a variable in Python?',
            answer: 'Simply assign a value: x = 5 or name = "John". Python infers the type automatically.',
            explanation: 'Python uses dynamic typing, so you don\'t declare types. The same variable can hold different types later.',
          },
          {
            question: 'What\'s the difference between "/" and "//" operators?',
            answer: '/ is division (returns float): 5/2 = 2.5. // is floor division (returns int): 5//2 = 2.',
            explanation: 'Use / for normal division, // for integer results. % gives remainder.',
          },
          {
            question: 'Write code to get user input and print it.',
            answer: 'name = input("Enter your name: ")\\nprint(f"Hello, {name}")',
            explanation: 'input() waits for user typing and returns a string. f-strings format output elegantly.',
          },
        ],
      },
      {
        title: 'Control Flow',
        description: 'Master conditionals and loops',
        questions: [
          {
            question: 'How do you write an if-elif-else statement?',
            answer: 'if x > 10:\\n    print("Big")\\nelif x > 5:\\n    print("Medium")\\nelse:\\n    print("Small")',
            explanation: 'Python uses colons and indentation (CRITICAL). Use elif for multiple conditions. Else catches remaining cases.',
          },
          {
            question: 'Create a list of squares from 1 to 5 using list comprehension.',
            answer: 'squares = [x**2 for x in range(1, 6)]  # Result: [1, 4, 9, 16, 25]',
            explanation: 'List comprehension [expression for item in iterable] is more Pythonic than loops.',
          },
          {
            question: 'How do break and continue work in loops?',
            answer: 'break exits loop immediately. continue skips current iteration and continues next.',
            explanation: 'Use break to stop early, continue to skip to next iteration without finishing current block.',
          },
        ],
      },
      {
        title: 'Functions',
        description: 'Practice with functions',
        questions: [
          {
            question: 'What\'s the purpose of the return statement?',
            answer: 'return sends a value back to the caller and exits the function.',
            explanation: 'Functions without explicit return send None. Return can send single or multiple values (as tuple).',
          },
          {
            question: 'Write a function that calculates factorial.',
            answer: 'def factorial(n):\\n    if n <= 1:\\n        return 1\\n    return n * factorial(n-1)',
            explanation: 'Recursion (function calling itself) is elegant for factorial. Base case essential to avoid infinite recursion.',
          },
          {
            question: 'What are *args and **kwargs?',
            answer: '*args allows multiple positional arguments as tuple. **kwargs allows multiple keyword arguments as dict.',
            explanation: 'Use when function needs variable number of arguments. Common pattern in Python libraries.',
          },
        ],
      },
    ],
  },
};