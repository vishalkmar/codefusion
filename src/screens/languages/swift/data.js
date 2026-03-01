export const SwiftLanguageData = {
  learn: {
    chapters: [
      {
        title: "Swift Fundamentals",
        description: "Learn the basics of Swift programming language, including variables, data types, and basic syntax.",
        topics: [
          {
            name: "Variables and Constants",
            content: "In Swift, use 'var' for variables and 'let' for constants. Variables can be changed after declaration, while constants cannot. Example: let name = \"John\" creates an immutable constant."
          },
          {
            name: "Data Types",
            content: "Swift supports Int, Double, Float, String, and Bool data types. Type inference allows Swift to automatically determine the type. Example: let age = 25 infers Int type."
          },
          {
            name: "Basic Operations",
            content: "Perform arithmetic operations using +, -, *, /, and %. String concatenation uses + operator or string interpolation with \\(variable) syntax."
          }
        ]
      },
      {
        title: "Control Flow",
        description: "Master if-else statements, loops, and switch cases in Swift.",
        topics: [
          {
            name: "If-Else Statements",
            content: "Use if, else if, and else to create conditional logic. Swift allows optional binding with 'if let' to safely unwrap optional values."
          },
          {
            name: "Loops",
            content: "Swift supports for-in loops for iterating over ranges and collections. Use while and repeat-while loops for condition-based iteration."
          },
          {
            name: "Switch Statements",
            content: "Switch cases must be exhaustive. Each case requires a break or continue statement. Use 'default' to handle remaining cases."
          }
        ]
      },
      {
        title: "Functions and Closures",
        description: "Understand functions, parameters, return types, and closures in Swift.",
        topics: [
          {
            name: "Defining Functions",
            content: "Use 'func' keyword to define functions. Specify parameter types and return type. Example: func greet(name: String) -> String { return \"Hello, \\(name)\" }"
          },
          {
            name: "Parameters and Return Types",
            content: "Functions can have multiple parameters, default values, and return multiple values using tuples. Omit return type if function returns Void."
          },
          {
            name: "Closures",
            content: "Closures are self-contained blocks of code. They can capture values from their surrounding scope. Use { } syntax or as trailing closures in function calls."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Variables and Data Types Quiz",
        description: "Test your knowledge of Swift variables, constants, and data types.",
        questions: [
          {
            question: "What keyword is used to declare a constant in Swift?",
            answer: "let",
            explanation: "In Swift, 'let' declares a constant that cannot be modified after initialization, while 'var' is used for variables."
          },
          {
            question: "Which of these is NOT a basic Swift data type?",
            answer: "Array",
            explanation: "Array is a collection type, not a basic data type. Basic types are Int, Double, Float, String, and Bool."
          },
          {
            question: "What happens if you try to modify a constant declared with 'let'?",
            answer: "You get a compile error",
            explanation: "Constants cannot be changed after initialization. Attempting to modify them results in a compilation error."
          }
        ]
      },
      {
        title: "Control Flow Practice",
        description: "Practice if-else statements, loops, and conditional logic in Swift.",
        questions: [
          {
            question: "Which loop iterates over a range of numbers?",
            answer: "for-in",
            explanation: "The for-in loop is used to iterate over ranges and collections in Swift."
          },
          {
            question: "What is optional binding used for in Swift?",
            answer: "Safely unwrap optional values",
            explanation: "'if let' syntax allows you to safely unwrap optionals and check if they contain a value."
          },
          {
            question: "Must switch statements in Swift be exhaustive?",
            answer: "Yes",
            explanation: "Swift requires switch statements to handle all possible values, either explicitly or with a default case."
          }
        ]
      },
      {
        title: "Functions and Closures Challenge",
        description: "Test your understanding of functions, parameters, and closures.",
        questions: [
          {
            question: "What keyword starts a function definition in Swift?",
            answer: "func",
            explanation: "'func' keyword is used to define functions in Swift, followed by the function name and parameters."
          },
          {
            question: "How can a function return multiple values in Swift?",
            answer: "Using tuples",
            explanation: "Tuples allow functions to return multiple values as a single grouped type."
          },
          {
            question: "What is a key feature of closures in Swift?",
            answer: "They can capture values from their surrounding scope",
            explanation: "Closures are self-contained blocks that can access and modify variables from their enclosing context."
          }
        ]
      }
    ]
  }
};
