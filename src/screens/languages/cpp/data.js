export const CppLanguageData = {
  learn: {
    chapters: [
      {
        title: 'Chapter 1: Fundamentals',
        description: 'Learn the basics of C++ programming',
        topics: [
          {
            name: 'What is C++?',
            content: 'C++ is a powerful, general-purpose programming language that extends C with object-oriented features. It offers high performance and low-level memory access, making it ideal for system software, game engines, and performance-critical applications. C++ combines procedural, object-oriented, and functional programming paradigms.',
          },
          {
            name: 'Variables & Data Types',
            content: 'C++ requires explicit type declarations. Basic types include int, float, double, char, bool, and void. Use int for integers, float/double for decimals, char for single characters. String is a class in C++. Arrays are fixed-size: int arr[5]. Variables must be declared before use. Memory size varies by system.',
          },
          {
            name: 'Operators & Expressions',
            content: 'Arithmetic operators: +, -, *, /, %. Comparison: ==, !=, <, >, <=, >=. Logical: &&, ||, !. Assignment: =, +=, -=, *=, /=. Bitwise operators for low-level operations: &, |, ^, ~, <<, >>. Operator precedence matters - use parentheses for clarity.',
          },
          {
            name: 'Input & Output',
            content: 'Use cout << variable to output: cout << "Hello" << x;. Use cin >> variable to input: cin >> age;. Include #include <iostream>. endl flushes buffer and adds newline. String getline() reads entire line: getline(cin, name);. Format output with iomanip library.',
          },
        ],
      },
      {
        title: 'Chapter 2: Control Flow & Functions',
        description: 'Master conditional statements, loops, and functions',
        topics: [
          {
            name: 'Conditionals',
            content: 'If statements: if (condition) { code }. Else if: if () {} else if () {}. Switch for multiple values: switch(x) { case 1: break; }. Ternary: condition ? true : false. Be careful with operator precedence. Nested conditions are allowed but reduce readability.',
          },
          {
            name: 'Loops',
            content: 'For loop: for (int i = 0; i < n; i++). While: while (condition). Do-while executes once: do { } while (condition);. Range-based for (C++11): for (int x : arr). Break exits loop, continue skips iteration. Loop control statements are common in arrays and collections.',
          },
          {
            name: 'Functions',
            content: 'Declare: returnType name(parameters) { code; return value; }. Pass by value (copy) or by reference (&): void func(int &x). Default parameters: void func(int x = 5). Function overloading allows same name with different parameters. Inline functions optimize performance for small functions.',
          },
          {
            name: 'Pointers & References',
            content: 'Pointers store memory addresses: int *ptr = &var;. Dereference with *: *ptr = 5. References are alias: int &ref = var;. Different from pointers - references can\'t be null or reassigned. Use pointers for dynamic memory (new/delete), references for function parameters.',
          },
        ],
      },
      {
        title: 'Chapter 3: Object-Oriented Programming',
        description: 'Learn classes, objects, and OOP concepts',
        topics: [
          {
            name: 'Classes & Objects',
            content: 'Classes define blueprints: class Car { public: string color; }; Objects instantiate classes: Car car1; Access members with dot notation: car1.color = "red"; Private members are accessed only by class methods. Constructors initialize objects: Car() { color = "blue"; }. Destructor ~Car() cleans up.',
          },
          {
            name: 'Inheritance',
            content: 'Create hierarchies: class Vehicle { }; class Car : public Vehicle { }. Derived classes inherit public/protected members. Override methods in derived class. Virtual functions: virtual void move();. Base class pointers can point to derived objects. Useful for code reuse and polymorphism.',
          },
          {
            name: 'Encapsulation & Polymorphism',
            content: 'Private members hide implementation details. Public methods expose interface. Protected allows derived classes access. Polymorphism through virtual functions enables run-time flexibility. Abstract classes (pure virtual) define interfaces. Override with derived class implementations.',
          },
        ],
      },
    ],
  },
  practice: {
    chapters: [
      {
        title: 'Variables & Data Types',
        description: 'Test understanding of C++ types and variables',
        questions: [
          {
            question: 'What is the difference between int and float?',
            answer: 'int stores integers (whole numbers), float stores decimal numbers with single precision.',
            explanation: 'int uses less memory and no decimal point. float has precision errors from binary representation. Use double for higher precision decimals.',
          },
          {
            question: 'How do you declare a pointer variable?',
            answer: 'int *ptr; or int* ptr; - both are valid syntax.',
            explanation: 'The * indicates the variable is a pointer. Get address with &var, dereference with *ptr. Pointers are critical for dynamic memory and complex data structures.',
          },
          {
            question: 'What is the size of a pointer in C++?',
            answer: 'Typically 8 bytes on 64-bit systems, 4 bytes on 32-bit systems.',
            explanation: 'Use sizeof(ptr) to check in your system. All pointers same size regardless of type they point to.',
          },
        ],
      },
      {
        title: 'Functions & Pointers',
        description: 'Practice functions, references, and pointers',
        questions: [
          {
            question: 'Write a function that swaps two integers using pointers.',
            answer: 'void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }',
            explanation: 'Pointers allow modification of original variables. Pass by reference would also work: void swap(int &a, int &b).',
          },
          {
            question: 'What is the difference between pass by value and pass by reference?',
            answer: 'Pass by value (int x): function receives copy. Pass by reference (int &x): function accesses original variable.',
            explanation: 'References and pointers both modify original. References safer - always valid. Pointers can be null or dangling.',
          },
          {
            question: 'How do you allocate dynamic memory in C++?',
            answer: 'int *ptr = new int; or array: int *arr = new int[10];. Free with delete ptr; or delete[] arr;',
            explanation: 'new allocates on heap, delete frees it. Must match new with delete, new[] with delete[]. Forgetting delete causes memory leaks.',
          },
        ],
      },
      {
        title: 'Classes & OOP',
        description: 'Master object-oriented programming concepts',
        questions: [
          {
            question: 'What is the purpose of a constructor?',
            answer: 'Constructor initializes object data members when object is created. Name matches class name.',
            explanation: 'Constructors called automatically when object instantiated. Multiple constructors allowed (overloading). Initialize all members properly to avoid undefined behavior.',
          },
          {
            question: 'What is the difference between public and private members?',
            answer: 'Public members accessible outside class, private members only accessible within class methods.',
            explanation: 'Use private for data, public for interface. This encapsulation prevents misuse and allows internal refactoring without external impact.',
          },
          {
            question: 'What are virtual functions and when do you use them?',
            answer: 'Virtual functions allow derived classes to override base class methods. Used for polymorphism: virtual void func();',
            explanation: 'Virtual functions enable dynamic dispatch - function called based on object type, not pointer type. Essential for OOP design patterns.',
          },
        ],
      },
    ],
  },
};
