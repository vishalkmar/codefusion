export const DartLanguageData = {
  learn: {
    chapters: [
      {
        title: "Dart Basics",
        description: "Introduction to Dart syntax, variables, and data types.",
        topics: [
          {
            name: "Variables and Types",
            content: "Dart uses 'var', 'int', 'String', 'double', and 'bool' for variable declarations. Use 'var' for type inference or explicitly specify the type. Example: var name = 'hello' or String name = 'hello'."
          },
          {
            name: "String Interpolation",
            content: "Dart allows string interpolation using ${expression} syntax. Example: 'Hello ${firstName} ${lastName}' embeds variable values directly in strings."
          },
          {
            name: "Null Safety",
            content: "Dart 2.12+ includes null safety. Use '?' to indicate nullable types and '!' to assert non-null. Example: String? nullable, String nonNullable."
          }
        ]
      },
      {
        title: "Functions and Control Flow",
        description: "Write functions, use conditionals, and iteration in Dart.",
        topics: [
          {
            name: "Function Declaration",
            content: "Use returnType functionName(parameters) { } syntax. Arrow functions can be used: => expression. Example: int add(int a, int b) => a + b;"
          },
          {
            name: "Named and Default Parameters",
            content: "Dart supports named parameters with {} and default values. Example: void greet({String name = 'Guest'}) allows calling greet() or greet(name: 'John')."
          },
          {
            name: "Loops and Conditionals",
            content: "Use if-else, for, while, and do-while loops. Dart also supports for-in loops for iterating collections. Break and continue statements work as expected."
          }
        ]
      },
      {
        title: "Object-Oriented Programming",
        description: "Learn classes, inheritance, and object-oriented concepts in Dart.",
        topics: [
          {
            name: "Classes and Objects",
            content: "Define classes with properties and methods. Use 'new' keyword or shorthand to create instances. Example: class Person { String name; void greet() {} }"
          },
          {
            name: "Constructors",
            content: "Dart supports default constructors, named constructors, and factory constructors. Use ':' syntax for initializer lists. Example: Person(this.name);"
          },
          {
            name: "Inheritance",
            content: "Use 'extends' keyword to inherit from a class. Use 'super' to call parent constructors and methods. Override methods with @override annotation."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Dart Fundamentals Quiz",
        description: "Test your knowledge of Dart basics and syntax.",
        questions: [
          {
            question: "What keyword in Dart allows type inference?",
            answer: "var",
            explanation: "'var' keyword allows Dart to infer the variable type based on the assigned value."
          },
          {
            question: "How do you interpolate variables in Dart strings?",
            answer: "Using ${variable}",
            explanation: "Dart string interpolation uses ${expression} syntax to embed variables in strings."
          },
          {
            question: "What is null safety in Dart 2.12+?",
            answer: "A feature to handle null values safely",
            explanation: "Null safety prevents null reference errors by distinguishing between nullable and non-nullable types using '?' and '!' operators."
          }
        ]
      },
      {
        title: "Functions and Control Flow",
        description: "Practice writing functions and control flow statements.",
        questions: [
          {
            question: "How do you define default parameter values in Dart?",
            answer: "Using = syntax in function parameters",
            explanation: "Example: void greet(String name = 'Guest') sets 'Guest' as default value for name parameter."
          },
          {
            question: "What is the syntax for arrow functions in Dart?",
            answer: "returnType functionName(params) => expression;",
            explanation: "Arrow functions use => for single-expression functions, providing concise syntax."
          },
          {
            question: "Which loop type is best for iterating over a list in Dart?",
            answer: "for-in loop",
            explanation: "for-in loops iterate directly over collection elements: for (var item in list) { }"
          }
        ]
      },
      {
        title: "OOP in Dart",
        description: "Test understanding of classes, inheritance, and OOP concepts.",
        questions: [
          {
            question: "How do you inherit from a class in Dart?",
            answer: "Using the 'extends' keyword",
            explanation: "class Child extends Parent { } creates inheritance relationship in Dart."
          },
          {
            question: "What is the purpose of a constructor in Dart?",
            answer: "To initialize object properties when creating an instance",
            explanation: "Constructors are special methods called when an object is instantiated to set initial values."
          },
          {
            question: "How do you call a parent class method in Dart?",
            answer: "Using the 'super' keyword",
            explanation: "'super.methodName()' calls the parent class's implementation of a method."
          }
        ]
      }
    ]
  }
};
