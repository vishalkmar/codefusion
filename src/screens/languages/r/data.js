export const RLanguageData = {
  learn: {
    chapters: [
      {
        title: "R Fundamentals",
        description: "Learn basic R syntax, variables, data types, and operations.",
        topics: [
          {
            name: "Variables and Assignment",
            content: "Use <- or = for assignment in R. Example: x <- 5 or x = 5 creates variable x with value 5. R is case-sensitive, so 'x' and 'X' are different variables."
          },
          {
            name: "Data Types",
            content: "R supports numeric (integer and double), character (strings), logical (TRUE/FALSE), and complex numbers. Use class() function to check data type: class(5) returns 'numeric'."
          },
          {
            name: "Vectors",
            content: "Vectors are collections of elements of the same type. Create with c() function: c(1, 2, 3) creates a numeric vector. Vectorization is R's key strength for fast computation."
          }
        ]
      },
      {
        title: "Functions and Control Flow",
        description: "Write functions, use conditionals, and loops in R.",
        topics: [
          {
            name: "Function Definition",
            content: "Define functions with: functionName <- function(parameters) { body; return(value) }. The last expression is automatically returned if no explicit return statement."
          },
          {
            name: "Conditionals",
            content: "Use if, else if, and else for conditional logic. Syntax: if (condition) { } else { }. R also supports ifelse() vectorized function for element-wise conditions."
          },
          {
            name: "Loops",
            content: "R supports for, while, and repeat loops. Use break and next to control loop flow. Example: for (i in 1:10) { print(i) } iterates from 1 to 10."
          }
        ]
      },
      {
        title: "Data Structures and Manipulation",
        description: "Work with lists, data frames, and matrices in R.",
        topics: [
          {
            name: "Lists",
            content: "Lists store collections of different data types. Create with list(): list(name='John', age=25). Access elements with [[ ]] or $ notation."
          },
          {
            name: "Data Frames",
            content: "Data frames are table-like structures with rows and columns. Each column is a vector of same length. Use data.frame() to create: data.frame(x=1:3, y=c('a','b','c'))"
          },
          {
            name: "Matrices",
            content: "Matrices are 2D arrays of same data type. Create with matrix(): matrix(1:6, nrow=2, ncol=3). Use [row, col] notation to access elements."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "R Basics Quiz",
        description: "Test your knowledge of R fundamentals and syntax.",
        questions: [
          {
            question: "What symbol is commonly used for assignment in R?",
            answer: "<-",
            explanation: "The arrow operator <- is the preferred assignment operator in R, though = also works. Example: x <- 10 assigns 10 to variable x."
          },
          {
            question: "How do you create a vector in R?",
            answer: "Using the c() function",
            explanation: "c() combines values into a vector. Example: c(1, 2, 3, 4) creates a numeric vector with four elements."
          },
          {
            question: "What function checks the data type of an object in R?",
            answer: "class()",
            explanation: "class() returns the class/type of an object. Example: class('hello') returns 'character'."
          }
        ]
      },
      {
        title: "Functions and Control Flow",
        description: "Practice writing functions and control flow in R.",
        questions: [
          {
            question: "How do you define a function in R?",
            answer: "Using function() keyword",
            explanation: "Syntax: myFunc <- function(params) { body }. The function() keyword defines the function."
          },
          {
            question: "What is the return value of a function if no return() is specified?",
            answer: "The last evaluated expression",
            explanation: "R automatically returns the last expression evaluated in the function body."
          },
          {
            question: "Which loop construct iterates over a range or vector in R?",
            answer: "for loop",
            explanation: "for (i in 1:10) { } iterates over values 1 through 10. Objects like vectors can also be iterated: for (item in myVector) { }"
          }
        ]
      },
      {
        title: "Data Structures",
        description: "Test understanding of R data frames, lists, and matrices.",
        questions: [
          {
            question: "What data structure is best for storing tabular data in R?",
            answer: "Data frame",
            explanation: "Data frames store data in table format with rows and columns, similar to SQL tables or spreadsheets."
          },
          {
            question: "How do you access a column in a data frame?",
            answer: "Using $ notation or [[ ]]",
            explanation: "Example: df$columnName or df[['columnName']] accesses a specific column."
          },
          {
            question: "What is the difference between a list and a vector in R?",
            answer: "Lists can contain different data types, vectors contain same type",
            explanation: "Vectors must have elements of the same data type, while lists can mix different types."
          }
        ]
      }
    ]
  }
};
