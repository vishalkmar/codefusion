export const MatlabLanguageData = {
  learn: {
    chapters: [
      {
        title: "MATLAB Fundamentals",
        description: "Learn MATLAB syntax, variables, matrices, and basic operations.",
        topics: [
          {
            name: "Variables and Assignment",
            content: "Variables are created by assignment: x = 5. MATLAB is dynamically typed. Use clear to remove variables. Semicolon at end suppresses output: x = 5; Variables are stored in memory and accessible in Command Window."
          },
          {
            name: "Matrices and Arrays",
            content: "MATLAB is built around matrices. Create with [1 2 3; 4 5 6] for 2D or [1, 2, 3] for vectors. Use ones(), zeros(), and rand() functions. Indexing: A(1,1) or A(2,:) for row."
          },
          {
            name: "Operations",
            content: "Element-wise operations use .* ./ .^ for multiplication, division, power. Matrix operations use * / ^. Example: [1 2] * [3; 4] = 11, but [1 2] .* [3 4] = [3 8]."
          }
        ]
      },
      {
        title: "Functions and Scripts",
        description: "Define functions and write scripts in MATLAB.",
        topics: [
          {
            name: "Function Definition",
            content: "Create .m files with function keyword: function [output] = funcName(input). Multiple outputs in brackets: function [x, y] = func(a). Return values assigned to output variables."
          },
          {
            name: "Scripts",
            content: "Scripts are .m files without function declaration. Execute with script name. Variables created in scripts are available in workspace. Use % for comments and %% for sections."
          },
          {
            name: "Input and Output",
            content: "Use input('prompt') to get user input. disp() displays values. fprintf() formats output. sprintf() returns formatted string. title, xlabel, ylabel add labels to plots."
          }
        ]
      },
      {
        title: "Control Flow and Visualization",
        description: "Loops, conditionals, and plotting in MATLAB.",
        topics: [
          {
            name: "Conditionals",
            content: "if condition, statements, elseif condition, statements, else, statements, end. switch-case also supported. Comparison operators: ==, ~=, <, >, <=, >=."
          },
          {
            name: "Loops",
            content: "for loops: for i = 1:10, end. While loops: while condition, end. break and continue work as expected. Vectorization is preferred over loops for efficiency."
          },
          {
            name: "Plotting",
            content: "plot(x, y) creates line plot. bar(), histogram(), scatter() for other charts. hold on/off overlays plots. figure creates new window. clf clears, close closes figures."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "MATLAB Basics",
        description: "Test your knowledge of MATLAB variables and operations.",
        questions: [
          {
            question: "What does a semicolon do at the end of a MATLAB statement?",
            answer: "Suppresses output display",
            explanation: "x = 5; executes silently, x = 5 displays the result in Command Window."
          },
          {
            question: "How do you create a matrix in MATLAB?",
            answer: "Using square brackets [1 2 3; 4 5 6]",
            explanation: "Spaces or commas separate columns, semicolons separate rows. [1 2 3] is a row vector, [1; 2; 3] is a column vector."
          },
          {
            question: "What is the difference between * and .* in MATLAB?",
            answer: "* is matrix multiplication, .* is element-wise",
            explanation: "Matrix operations use *, element-wise uses .* Example: [1 2] * [3; 4] multiplies matrices, [1 2] .* [3 4] multiplies elements."
          }
        ]
      },
      {
        title: "Functions and Scripts",
        description: "Practice writing MATLAB functions and scripts.",
        questions: [
          {
            question: "What keyword starts a MATLAB function definition?",
            answer: "function",
            explanation: "Syntax: function [outputs] = functionName(inputs) ... end"
          },
          {
            question: "How do you return multiple values from a MATLAB function?",
            answer: "Using [output1, output2] bracket notation",
            explanation: "function [x, y] = myFunc(input) defines a function returning two values."
          },
          {
            question: "What is the difference between a script and a function in MATLAB?",
            answer: "Scripts have no input/output, functions do",
            explanation: "Scripts execute in workspace and share variables. Functions have local scope and defined inputs/outputs."
          }
        ]
      },
      {
        title: "Control Flow and Plotting",
        description: "Test understanding of MATLAB control structures and visualization.",
        questions: [
          {
            question: "How do you create a for loop in MATLAB?",
            answer: "for variable = start:end, statements, end",
            explanation: "for i = 1:5, disp(i), end prints numbers 1-5."
          },
          {
            question: "What function creates a line plot in MATLAB?",
            answer: "plot()",
            explanation: "plot(x, y) creates a 2D line plot. plot(x) uses index as x-values."
          },
          {
            question: "How do you overlay multiple plots in MATLAB?",
            answer: "Using hold on",
            explanation: "hold on allows subsequent plots to be added to the same figure. hold off returns to default behavior."
          }
        ]
      }
    ]
  }
};
