export const JuliaLanguageData = {
  learn: {
    chapters: [
      {
        title: "Julia Basics",
        description: "Introduction to Julia syntax, variables, and type system.",
        topics: [
          {
            name: "Variables and Types",
            content: "Julia is dynamically typed. Variables don't require type declarations: x = 5 or x::Int = 5. Type annotations are optional but improve performance. Use typeof(x) to check variable type."
          },
          {
            name: "Basic Data Types",
            content: "Julia supports Int, Float64, String, Bool, Complex, and Rational types. Example: 3.14 is Float64, 3 is Int, 'hello' is String. Type stability is important for performance."
          },
          {
            name: "String Interpolation",
            content: "Use $ syntax for string interpolation: \"Hello $(name)\". Strings can be concatenated with * operator: \"Hello\" * \" World\". Use * for string operations, not +."
          }
        ]
      },
      {
        title: "Functions and Multiple Dispatch",
        description: "Define functions and understand Julia's multiple dispatch system.",
        topics: [
          {
            name: "Function Definition",
            content: "Define functions with function keyword or shorthand. Example: function greet(name) \"Hello, $name\" end or greet(name) = \"Hello, $name\". Functions return last evaluated expression."
          },
          {
            name: "Multiple Dispatch",
            content: "Julia supports multiple dispatch - methods are selected based on ALL argument types at runtime. Same function name with different type signatures: add(x::Int, y::Int) and add(x::String, y::String)."
          },
          {
            name: "Optional and Keyword Arguments",
            content: "Use ? for default values: func(x, y=5) has optional y. Keyword arguments use semicolon: func(x; y=5). Call with func(1, y=10)."
          }
        ]
      },
      {
        title: "Arrays and Iteration",
        description: "Work with arrays, matrices, and iterative operations in Julia.",
        topics: [
          {
            name: "Arrays and Matrices",
            content: "Create arrays with [1, 2, 3] or Array(). Matrices are 2D arrays: [1 2; 3 4]. Use reshape(), ones(), zeros() for various array operations. Linear algebra operations are built-in."
          },
          {
            name: "Loops and Comprehensions",
            content: "Use for loops: for i in array. Array comprehensions: [x^2 for x in 1:10]. Generator expressions: (x^2 for x in 1:10). These are vectorized and performant."
          },
          {
            name: "Slicing and Indexing",
            content: "Access array elements with [index]. Slicing: array[2:5] gets elements 2-5. Multi-dimensional indexing: matrix[row, col]. Use end to reference last element."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Julia Fundamentals",
        description: "Test your knowledge of Julia basics and syntax.",
        questions: [
          {
            question: "What symbol is used for string concatenation in Julia?",
            answer: "* (asterisk)",
            explanation: "In Julia, strings are concatenated with * operator: \"Hello\" * \" World\" produces \"Hello World\"."
          },
          {
            question: "How do you perform string interpolation in Julia?",
            answer: "Using $ inside double quotes",
            explanation: "Example: \"Hello $(name)\" embeds variable values in strings."
          },
          {
            question: "What is Julia's key dispatch mechanism?",
            answer: "Multiple dispatch",
            explanation: "Julia selects which function to call based on the types of ALL arguments, enabling powerful polymorphism."
          }
        ]
      },
      {
        title: "Functions and Dispatch",
        description: "Practice writing functions with multiple dispatch.",
        questions: [
          {
            question: "How do you define a function in Julia?",
            answer: "Using 'function' keyword or shorthand notation",
            explanation: "Syntax: function greet(name) ... end or greet(name) = ... Both are valid."
          },
          {
            question: "What is the keyword argument separator in Julia?",
            answer: "Semicolon (;)",
            explanation: "Function definition: func(x, y; z=5) separates positional and keyword arguments with semicolon."
          },
          {
            question: "What determines which method Julia calls for a function?",
            answer: "The types of all arguments",
            explanation: "Multiple dispatch selects the most specific method matching the argument types."
          }
        ]
      },
      {
        title: "Arrays and Data Structures",
        description: "Test understanding of arrays and iteration in Julia.",
        questions: [
          {
            question: "How do you create an array in Julia?",
            answer: "Using square brackets [1, 2, 3]",
            explanation: "Arrays can be created with [elements] or Array() constructor."
          },
          {
            question: "What is an array comprehension in Julia?",
            answer: "A concise way to create arrays using [x^2 for x in 1:10]",
            explanation: "Comprehensions generate arrays by applying operations to iteration variables."
          },
          {
            question: "How do you access a range of elements in Julia?",
            answer: "Using slicing notation array[start:end]",
            explanation: "Example: array[2:5] returns elements at indices 2, 3, 4, and 5."
          }
        ]
      }
    ]
  }
};
