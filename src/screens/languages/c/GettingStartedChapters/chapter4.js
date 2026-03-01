// Chapter 4: First Program - Hello World and Basics
export const gettingStartedChapter4 = {
  id: 'first_program',
  title: 'Chapter 4: First Program - Hello World and Your First Code',
  description: 'Create your first C program: Hello World, output, and basic input',
  info: `Your first C program is traditionally "Hello World" - a simple program that prints text. This teaches you how to:
- Write C source code
- Compile into executable
- Run the program
- Debug basic errors

Every C program has same structure: include libraries, define main function, write statements, return exit code. This chapter shows the simplest possible programs and gradually builds complexity.`,

  useCases: [
    { case: 'Learning Basics', example: 'Understand C syntax and workflow' },
    { case: 'Setup Verification', example: 'Ensure compiler and environment work' },
    { case: 'Template for Projects', example: 'Start of every new C project' },
    { case: 'Teaching', example: 'Teach others C fundamentals' },
    { case: 'Quick Test', example: 'Test if idea will work in C' },
    { case: 'Debugging', example: 'Isolate problems in complex code' }
  ],

  features: [
    { feature: 'Simple Structure', explanation: 'Includes, main function, statements' },
    { feature: 'Output Support', explanation: 'printf() for displaying results' },
    { feature: 'Input Support', explanation: 'scanf() for reading user input' },
    { feature: 'Quick Compile', explanation: 'One command to create executable' },
    { feature: 'Immediate Feedback', explanation: 'Run and see results instantly' }
  ],

  types: [
    {
      type: 'Pure Output Program',
      definition: 'Prints information, no input',
      example: 'Hello World, displaying calculations',
      use: 'Testing, learning output'
    },
    {
      type: 'Input and Output Program',
      definition: 'Gets user input, displays result',
      example: 'Calculator, user interaction',
      use: 'Interactive programs'
    },
    {
      type: 'File I/O Program',
      definition: 'Reads/writes files',
      example: 'Read config file, write output',
      use: 'Data processing'
    }
  ],

  sections: [
    {
      sectionTitle: 'Your Very First Program',
      sectionDescription: 'Step by step guide to Hello World',
      content: 'Step 1: Create file named hello.c. Step 2: Type the code (shown in examples). Step 3: Save file. Step 4: Open terminal/command prompt. Step 5: Navigate to file location. Step 6: Compile: gcc hello.c -o hello. Step 7: Run: ./hello (Linux/Mac) or hello.exe (Windows). Step 8: See output: Hello, World! Success! You have run your first C program.'
    },
    {
      sectionTitle: 'Understanding Each Part',
      sectionDescription: 'What each line does',
      content: '#include <stdio.h> - Load standard input/output library. int main() - Entry point function (starts here). { } - Code block boundaries. printf(...) - Function that prints to screen. "..." - String (text) to print. \\n - Newline character (goes to next line). return 0 - Exit successfully (0 = success, non-zero = error). C enforces this structure - must have main() to be executable.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Classic Hello World',
      code: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
      explanation: [
        '#include <stdio.h> imports stdio library',
        'int main() is entry point function',
        'Function always returns int (0 = success)',
        'printf() prints text to console',
        '"Hello, World!" is string literal',
        '\\n is newline (goes to next line)',
        'Semicolon ends statement',
        'return 0 indicates successful exit',
        'Simplest valid C program',
        'First step in learning C'
      ],
      output: 'Hello, World!'
    },

    {
      example: 'Example 2: Multiple Output Statements',
      code: `#include <stdio.h>

int main() {
    printf("Line 1\\n");
    printf("Line 2\\n");
    printf("Line 3\\n");
    
    printf("\\nFormatting:\\n");
    printf("Tab:   \\twith tab\\n");
    printf("Quote: \\"Hello\\"\\n");
    printf("Backslash: \\\\\\\\\\n");
    
    return 0;
}`,
      explanation: [
        'Multiple printf() calls print multiple lines',
        '\\n after each line moves to next',
        'Blank printf("\\n") prints empty line',
        '\\t is tab character (indent)',
        '\\" is escaped quote (shows as ")',
        '\\\\ is escaped backslash (shows as single \\)',
        'Escape sequences affect output',
        'printf can be called many times',
        'Each statement must end with ;',
        'Execution top to bottom'
      ],
      output: 'Line 1\nLine 2\nLine 3\n\nFormatting:\nTab:   \twith tab\nQuote: "Hello"\nBackslash: \\\\'
    },

    {
      example: 'Example 3: Using Variables and printf Formatting',
      code: `#include <stdio.h>

int main() {
    // Simple variables
    int age = 25;
    float height = 5.9;
    char initial = 'J';
    
    // Output with formatting
    printf("Age: %d\\n", age);
    printf("Height: %.1f\\n", height);
    printf("Initial: %c\\n", initial);
    
    // Calculations in printf
    int a = 10, b = 5;
    printf("%d + %d = %d\\n", a, b, a+b);
    printf("%d * %d = %d\\n", a, b, a*b);
    
    // Multiple values
    printf("Details: %d years old, %.1f tall, initial %c\\n", 
           age, height, initial);
    
    return 0;
}`,
      explanation: [
        '%d formats integer',
        '%.1f formats float with 1 decimal',
        '%c formats single character',
        'printf replaces format specifiers with values',
        'Number of values must match specifiers',
        'Types must match (int for %d, float for %f)',
        'Can do calculations in printf arguments',
        'Format string first, then values',
        'Useful for displaying results',
        'Most flexible output method'
      ],
      output: 'Age: 25\nHeight: 5.9\nInitial: J\n10 + 5 = 15\n10 * 5 = 50\nDetails: 25 years old, 5.9 tall, initial J'
    },

    {
      example: 'Example 4: Getting User Input',
      code: `#include <stdio.h>

int main() {
    // Getting integer input
    int number;
    printf("Enter an integer: ");
    scanf("%d", &number);
    printf("You entered: %d\\n\\n", number);
    
    // Getting float input
    float value;
    printf("Enter a decimal number: ");
    scanf("%f", &value);
    printf("You entered: %.2f\\n\\n", value);
    
    // Getting character input
    char ch;
    printf("Enter a character: ");
    scanf("%c", &ch);
    printf("You entered: %c\\n\\n", ch);
    
    // Complete program with interaction
    int num1, num2;
    printf("Enter two numbers: ");
    scanf("%d %d", &num1, &num2);
    
    printf("Sum: %d\\n", num1 + num2);
    printf("Product: %d\\n", num1 * num2);
    
    return 0;
}`,
      explanation: [
        'scanf() reads input from user',
        '& gets address of variable (required!)',
        '%d for integer, %f for float, %c for char',
        'scanf waits for user to type',
        'Press ENTER after input',
        'Multiple values: scanf("%d %d", &a, &b)',
        'Spaces in format string skip whitespace',
        'No & with scanf is common error',
        'Input must match type (int for %d)',
        'Combining input and output creates interaction'
      ],
      output: 'Enter an integer: 42\nYou entered: 42\n\nEnter a decimal number: 3.14\nYou entered: 3.14\n\nEnter a character: A\nYou entered: A\n\nEnter two numbers: 5 3\nSum: 8\nProduct: 15'
    },

    {
      example: 'Example 5: First Simple Calculator',
      code: `#include <stdio.h>

int main() {
    printf("=== Simple Calculator ===\\n\\n");
    
    // Get numbers from user
    float num1, num2;
    printf("Enter first number: ");
    scanf("%f", &num1);
    
    printf("Enter second number: ");
    scanf("%f", &num2);
    
    // Perform calculations
    float sum = num1 + num2;
    float diff = num1 - num2;
    float prod = num1 * num2;
    float quot = num1 / num2;
    
    // Display results
    printf("\\n=== Results ===\\n");
    printf("%.2f + %.2f = %.2f\\n", num1, num2, sum);
    printf("%.2f - %.2f = %.2f\\n", num1, num2, diff);
    printf("%.2f * %.2f = %.2f\\n", num1, num2, prod);
    printf("%.2f / %.2f = %.2f\\n", num1, num2, quot);
    
    return 0;
}`,
      explanation: [
        'Combination of input and output',
        'Variables store intermediate results',
        'Calculations performed on user input',
        'Results formatted with %.2f',
        'Interactive program flow',
        'Real-world use case: calculator',
        'Can extend with more operations',
        'Same pattern for many programs',
        'User-friendly with clear prompts',
        'Demonstrates basic programming'
      ],
      output: '=== Simple Calculator ===\n\nEnter first number: 10\nEnter second number: 3\n\n=== Results ===\n10.00 + 3.00 = 13.00\n10.00 - 3.00 = 7.00\n10.00 * 3.00 = 30.00\n10.00 / 3.00 = 3.33'
    },

    {
      example: 'Example 6: Displaying Patterns',
      code: `#include <stdio.h>

int main() {
    printf("=== Pattern Programs ===\\n\\n");
    
    // Triangle pattern
    printf("Triangle 1:\\n");
    for (int i = 1; i <= 5; i++) {
        for (int j = 0; j < i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    // Rectangle pattern
    printf("\\nRectangle:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 5; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    // Pyramid pattern
    printf("\\nPyramid:\\n");
    for (int i = 1; i <= 5; i++) {
        for (int j = 5 - i; j > 0; j--) {
            printf(" ");
        }
        for (int j = 0; j < (2*i-1); j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Nested loops create patterns',
        'Outer loop: rows',
        'Inner loop: columns',
        'printf prints one character at a time',
        'Triangle grows: 1 to 5 stars',
        'Rectangle: consistent 5x3',
        'Pyramid: centered with spaces',
        'String patterns use same technique',
        'Fundamental loop skill',
        'Practice with modifications'
      ],
      output: '=== Pattern Programs ===\n\nTriangle 1:\n*\n**\n***\n****\n*****\n\nRectangle:\n*****\n*****\n*****\n\nPyramid:\n    *\n   ***\n  *****\n *******\n*********'
    },

    {
      example: 'Example 7: Temperature Converter',
      code: `#include <stdio.h>

int main() {
    printf("=== Temperature Converter ===\\n\\n");
    
    float celsius;
    printf("Enter temperature in Celsius: ");
    scanf("%f", &celsius);
    
    // Convert to Fahrenheit
    float fahrenheit = (celsius * 9/5) + 32;
    
    // Display results
    printf("\\n%f°C = %.2f°F\\n", celsius, fahrenheit);
    
    // Also convert to Kelvin
    float kelvin = celsius + 273.15;
    printf("%f°C = %.2f K\\n", celsius, kelvin);
    
    // Classification
    printf("\\nTemperature Classification:\\n");
    if (celsius < 0) {
        printf("Below freezing!\\n");
    } else if (celsius < 20) {
        printf("Cold\\n");
    } else if (celsius < 30) {
        printf("Moderate\\n");
    } else {
        printf("Hot!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Formula: F = C * 9/5 + 32',
        'User input converted to output',
        'Multiple output formats',
        'Conditional logic based on value',
        'Real-world application',
        'Demonstrates calculation',
        'Shows if-else statements',
        'Practical and useful',
        'Expandable with more conversions',
        'Example of complete program'
      ],
      output: '=== Temperature Converter ===\n\nEnter temperature in Celsius: 25\n\n25.00°C = 77.00°F\n25.00°C = 298.15 K\n\nTemperature Classification:\nModerate'
    },

    {
      example: 'Example 8: Number Guessing Game',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));  // Seed random number
    
    int secret = (rand() % 100) + 1;  // Random 1-100
    int guess;
    int attempts = 0;
    
    printf("=== Guessing Game ===\\n");
    printf("Guess a number (1-100)\\n\\n");
    
    while (guess != secret) {
        printf("Try #%d: ", attempts + 1);
        scanf("%d", &guess);
        attempts++;
        
        if (guess < secret) {
            printf("Too low! Try higher.\\n\\n");
        } else if (guess > secret) {
            printf("Too high! Try lower.\\n\\n");
        } else {
            printf("Correct! You won!\\n");
            printf("It took %d attempts.\\n", attempts);
        }
    }
    
    return 0;
}`,
      explanation: [
        'rand() generates random number',
        'srand(time(0)) seeds random generator',
        'while loop continues until guess correct',
        'Compares user input to secret',
        'Gives hints (too high/low)',
        'Counts attempts (difficulty measure)',
        'Game loop pattern repeats',
        'Interactive and engaging',
        'Demonstrates many concepts',
        'Fun to play and learn'
      ],
      output: '=== Guessing Game ===\nGuess a number (1-100)\n\nTry #1: 50\nToo low! Try higher.\n\nTry #2: 75\nToo high! Try lower.\n\nTry #3: 62\nCorrect! You won!\nIt took 3 attempts.'
    },

    {
      example: 'Example 9: Personal Information Display',
      code: `#include <stdio.h>

int main() {
    printf("=== Personal Profile ===\\n\\n");
    
    // Input
    char name[50];
    int age;
    float height;
    char city[50];
    
    printf("Enter your name: ");
    scanf("%s", name);
    
    printf("Enter your age: ");
    scanf("%d", &age);
    
    printf("Enter your height (in feet): ");
    scanf("%f", &height);
    
    printf("Enter your city: ");
    scanf("%s", city);
    
    // Display profile
    printf("\\n=== Your Profile ===\\n");
    printf("Name: %s\\n", name);
    printf("Age: %d\\n", age);
    printf("Height: %.1f feet\\n", height);
    printf("City: %s\\n", city);
    printf("Country: USA\\n");
    
    // Calculate info
    printf("\\n=== Calculated Info ===\\n");
    printf("Birth year (approx): %d\\n", 2024 - age);
    printf("Height in inches: %.1f\\n", height * 12);
    
    return 0;
}`,
      explanation: [
        'Multiple input types: string, int, float',
        '%s reads string (word or sequence)',
        'scanf for each input type different',
        'Stored in variables for later use',
        'Formatted output displays information',
        'Calculations on stored values',
        'Strings with %s in printf and scanf',
        'Real-world data collection',
        'Profile display with formatted output',
        'Practical program structure'
      ],
      output: '=== Personal Profile ===\n\nEnter your name: John\nEnter your age: 25\nEnter your height (in feet): 5.9\nEnter your city: NewYork\n\n=== Your Profile ===\nName: John\nAge: 25\nHeight: 5.9 feet\nCity: NewYork\nCountry: USA\n\n=== Calculated Info ===\nBirth year (approx): 1999\nHeight in inches: 70.8'
    },

    {
      example: 'Example 10: Complete Program - Grade Calculator',
      code: `#include <stdio.h>

int main() {
    printf("=== Grade Calculator ===\\n\\n");
    
    // Input marks
    int marks1, marks2, marks3;
    
    printf("Enter mark 1 (out of 100): ");
    scanf("%d", &marks1);
    
    printf("Enter mark 2 (out of 100): ");
    scanf("%d", &marks2);
    
    printf("Enter mark 3 (out of 100): ");
    scanf("%d", &marks3);
    
    // Calculate average
    float average = (marks1 + marks2 + marks3) / 3.0;
    
    // Determine grade
    char grade;
    if (average >= 90) {
        grade = 'A';
    } else if (average >= 80) {
        grade = 'B';
    } else if (average >= 70) {
        grade = 'C';
    } else if (average >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }
    
    // Display results
    printf("\\n=== Results ===\\n");
    printf("Mark 1: %d\\n", marks1);
    printf("Mark 2: %d\\n", marks2);
    printf("Mark 3: %d\\n", marks3);
    printf("Average: %.2f\\n", average);
    printf("Grade: %c\\n", grade);
    
    return 0;
}`,
      explanation: [
        'Complete real-world program',
        'Input validation not shown (for simplicity)',
        'Multiple inputs read sequentially',
        'Average calculated from sum/3',
        'Conditional logic determines grade',
        'If-else chain checks ranges',
        'Results displayed formatted',
        'Professional output layout',
        'Reusable for different subjects',
        'Great first real program'
      ],
      output: '=== Grade Calculator ===\n\nEnter mark 1 (out of 100): 85\nEnter mark 2 (out of 100): 92\nEnter mark 3 (out of 100): 88\n\n=== Results ===\nMark 1: 85\nMark 2: 92\nMark 3: 88\nAverage: 88.33\nGrade: B'
    }
  ],

  keyPoints: [
    '#include <stdio.h> imports input/output library',
    'int main() is entry point of every C program',
    'printf() outputs text to console',
    'scanf() reads input from user (requires &)',
    '%d formats integer, %f formats float, %c formats char, %s formats string',
    'Escape sequences: \\n newline, \\t tab, \\" quote',
    'Nested loops create patterns',
    'if-else conditionals make decisions',
    'Variables store data for later use',
    'Combine input, calculation, output for complete programs'
  ]
};
