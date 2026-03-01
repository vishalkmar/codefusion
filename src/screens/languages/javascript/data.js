export const JavaScriptLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Fundamentals',
        description: 'Learn the basics of JavaScript programming',
        topics: [
          {
            name: 'What is JavaScript?',
            content: 'JavaScript is a versatile programming language primarily used for web development. It runs in web browsers and can also run on servers using Node.js. JavaScript is dynamic, weakly typed, and supports functional programming paradigms. It\'s essential for creating interactive web applications and is one of the most popular languages today.',
          },
          {
            name: 'Variables',
            content: 'Variables are containers for storing data values. JavaScript has three ways to declare variables: var, let, and const. Use const by default, let when you need to reassign, and avoid var in modern code. Variables can hold any data type: numbers, strings, booleans, objects, arrays, and more.',
          },
          {
            name: 'Data Types',
            content: 'JavaScript has several primitive data types: Number (integers and decimals), String (text), Boolean (true/false), Undefined (variable declared but no value), Null (intentional absence of value). Non-primitive types include Objects, Arrays, and Functions. You can check types using the typeof operator.',
          },
          {
            name: 'Operators',
            content: 'JavaScript supports arithmetic operators (+, -, *, /, %), comparison operators (==, ===, !=, <, >), logical operators (&&, ||, !), and assignment operators (=, +=, -=). The === operator checks both value and type, while == only checks value. Use === for safer comparisons.',
          },
        ],
      },
      {
        title: 'Chapter 2: Control Flow',
        description: 'Master conditional statements and loops',
        topics: [
          {
            name: 'If Statements',
            content: 'If statements allow you to execute code based on conditions. Syntax: if (condition) { code }. You can combine with else if and else clauses. Conditions should evaluate to boolean values. Use proper indentation for readability. Nested if statements can check multiple conditions.',
          },
          {
            name: 'Loops',
            content: 'Loops repeat code blocks. For loop: iterate a specific number of times. While loop: iterate while condition is true. Do-while: execute once before checking condition. For-in: iterate over object properties. For-of: iterate over iterable values. Break exits loop, continue skips iteration.',
          },
          {
            name: 'Switch Statements',
            content: 'Switch statements are cleaner alternatives to multiple if-else. Syntax: switch(value) { case 1: code; break; default: code }. Each case needs break to prevent fall-through. Default case is optional but recommended. Compare using strict equality (===).',
          },
        ],
      },
      {
        title: 'Chapter 3: Functions',
        description: 'Create reusable code with functions',
        topics: [
          {
            name: 'Function Basics',
            content: 'Functions are reusable blocks of code. Declaration: function name(parameters) { code; return value }. Arrow functions: (params) => { code }. Functions can take parameters and return values. Scope matters - variables inside functions are local. Hoisting moves function declarations to top of scope.',
          },
          {
            name: 'Parameters & Arguments',
            content: 'Parameters are placeholders in function definition. Arguments are actual values passed when calling. JavaScript allows more arguments than parameters (ignored) or fewer (undefined). Use default parameters: function(a = 5) {}. Rest parameters collect extras: function(a, ...rest) {}.',
          },
          {
            name: 'Arrow Functions',
            content: 'Modern syntax for functions. Single parameter: x => x * 2. Multiple: (x, y) => x + y. No parameters: () => "value". Single statement returns implicitly. Multi-line needs curly braces and return. Arrow functions bind "this" differently - useful in callbacks.',
          },
        ],
      },
      {
        title: 'Chapter 4: Arrays & Objects',
        description: 'Work with collections of data',
        topics: [
          {
            name: 'Arrays',
            content: 'Arrays store multiple values: const arr = [1, 2, 3]. Access by index: arr[0]. Methods: push/pop (end), shift/unshift (start), slice (copy), splice (modify). Iteration: forEach, map, filter, reduce. Arrays are objects with numeric keys. Use array methods for clean, functional code.',
          },
          {
            name: 'Objects',
            content: 'Objects store key-value pairs: const obj = {name: "John", age: 30}. Access: obj.name or obj["name"]. Add/modify: obj.city = "NYC". Delete: delete obj.age. Methods can be defined as functions. Objects are reference types - changes affect original.',
          },
          {
            name: 'Array Methods',
            content: 'map() transforms each element, filter() keeps matching elements, reduce() combines to single value, find() returns first match, some/every check conditions. Chaining: arr.filter().map().reduce(). These are core functional programming tools.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Data Types',
        description: 'Test your understanding of basic concepts',
        questions: [
          {
            question: 'What is the difference between "==" and "===" in JavaScript?',
            answer: '"==" compares values (loose equality), "===" compares both values and types (strict equality).',
            explanation: 'Use === in production to avoid type coercion bugs. Example: 5 == "5" is true, but 5 === "5" is false.',
          },
          {
            question: 'How do you declare a constant variable?',
            answer: 'Using const keyword: const PI = 3.14159;',
            explanation: 'const creates variables that cannot be reassigned. Use const for variables that shouldn\'t change to prevent accidental modifications.',
          },
          {
            question: 'What is hoisting in JavaScript?',
            answer: 'Hoisting moves declarations to the top of scope during compilation.',
            explanation: 'Function declarations are fully hoisted (can be called before declaration). Variable declarations (var, let, const) are hoisted but not initialized.',
          },
        ],
      },
      {
        title: 'Functions & Control Flow',
        description: 'Practice with functions and conditionals',
        questions: [
          {
            question: 'Write a function that returns the larger of two numbers.',
            answer: 'function max(a, b) { return a > b ? a : b; } or const max = (a, b) => a > b ? a : b;',
            explanation: 'Ternary operator condition ? true : false is concise. Could also use if/else statement.',
          },
          {
            question: 'What does the return keyword do?',
            answer: 'return exits the function and sends a value back to the caller.',
            explanation: 'Functions without return send undefined. Only one return statement executes per function call.',
          },
          {
            question: 'Explain arrow functions vs regular functions.',
            answer: 'Arrow functions are concise syntax with different "this" binding. const fn = () => {}',
            explanation: 'Arrow functions don\'t have their own "this" - useful in callbacks. Regular functions create new "this" context when called as methods.',
          },
        ],
      },
      {
        title: 'Arrays & Objects',
        description: 'Master collections and iteration',
        questions: [
          {
            question: 'How do you add an element to the end of an array?',
            answer: 'Using push(): arr.push(newElement); or spread: arr = [...arr, newElement];',
            explanation: 'push() modifies the original array and returns new length. Spread creates new array without modifying original.',
          },
          {
            question: 'What is the difference between map and forEach?',
            answer: 'map() creates new array with transformed elements, forEach() just iterates without returning anything.',
            explanation: 'Use map() when you need the results, forEach() for side effects. map() is better for functional programming.',
          },
          {
            question: 'How do you check if an object has a property?',
            answer: 'Using "in" operator: "property" in obj, or hasOwnProperty(): obj.hasOwnProperty("property")',
            explanation: '"in" checks own and inherited properties. hasOwnProperty() only checks own properties.',
          },
        ],
      },
    ],
  },
};
