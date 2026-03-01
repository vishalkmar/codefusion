// Chapter 2: scanf() Basics

export const ioChapter2 = {
  id: 'scanf_basics',
  title: 'Chapter 2: scanf() Basics - Reading User Input',
  info: `scanf() is the fundamental function for reading formatted input from the keyboard.

BASIC SYNTAX:
scanf(format_string, &var1, &var2, ...);

CRITICAL RULE: Always use & (address-of operator) before variables!

WHY & IS NEEDED:
scanf writes data to memory locations
& gives scanf the ADDRESS of the variable
Without &, scanf has nowhere to store the input!

BASIC SCANF EXAMPLES:

int age;
scanf("%d", &age);        // Read an integer
// If user types: 25

float salary;
scanf("%f", &salary);     // Read a float
// If user types: 50000.50

char grade;
scanf("%c", &grade);      // Read a character
// If user types: A

SCANF WITH STRINGS:
char name[50];
scanf("%s", name);        // NO & needed for arrays!
// Arrays already are addresses
// If user types: Alice

FORMAT SPECIFIER MATCHING:
- %d for int
- %f for float
- %lf for double
- %c for char
- %s for string
- %x for hexadecimal input

COMMON MISTAKES:

Mistake 1: Forgetting the &
int x;
scanf("%d", x);           // WRONG! Will crash
scanf("%d", &x);          // CORRECT

Mistake 2: Wrong format specifier
int age;
scanf("%f", &age);        // WRONG! Reading float format
scanf("%d", &age);        // CORRECT

Mistake 3: String array with &
char name[50];
scanf("%s", &name);       // WRONG! Extra & unneeded
scanf("%s", name);        // CORRECT

Mistake 4: No input limit for strings
char name[50];
scanf("%s", name);        // DANGEROUS! Can overflow
scanf("%49s", name);      // SAFE! Max 49 chars + null

MULTIPLE INPUT:
scanf("%d %f %c", &age, &score, &grade);
// Reads: age, space, score, space, grade

RETURN VALUE:
- Number of successfully read items
- Can be less than expected if user enters wrong format
- Useful for validation

BUFFER ISSUES:
scanf() leaves newline in buffer
Can cause problems with next scanf("%c", ...)
Solution: Add spaces in format string
scanf(" %c", &ch);  // Space skips whitespace`

,

  useCases: [
    { case: 'User Input', example: 'Read numbers, text from keyboard' },
    { case: 'Data Entry', example: 'Store form responses' },
    { case: 'Interactive Programs', example: 'Games, quizzes, surveys' },
    { case: 'Calculations', example: 'Get values for computation' },
    { case: 'Validation', example: 'Check if input was read successfully' },
    { case: 'Data Processing', example: 'Convert and store text input' }
  ],

  features: [
    { feature: 'Format Specifiers', example: '%d, %f, %s, %c' },
    { feature: 'Address-of Operator', example: '& for variables (not arrays)' },
    { feature: 'Multiple Inputs', example: 'scanf("%d %f", &x, &y)' },
    { feature: 'Return Value', example: 'Number of items read' },
    { feature: 'Buffer Management', example: 'Spaces in format skip whitespace' },
    { feature: 'String Limits', example: '%49s prevents buffer overflow' }
  ],

  tricks: [
    {
      trick: 'Always use & for variables (except arrays and strings)',
      description: 'The & operator gives scanf the memory address',
      example: `// Variable - needs &
int age;
scanf("%d", &age);          // & gives address
printf("Age: %d\\n", age);  // No & here

// Array (string) - NO & needed
char name[50];
scanf("%49s", name);        // NO & - array already IS address
printf("Name: %s\\n", name);

// Why & is needed:
// scanf needs to WRITE to memory
// Variable 'age' is a NAME for a memory location
// To write there, scanf needs the ADDRESS
// & provides that address

// COMMON MISTAKE:
int x;
scanf("%d", x);             // CRASH! x is not an address
scanf("%d", &x);            // CORRECT

// Multiple variables:
int id, score;
scanf("%d %d", &id, &score);  // Both need &

// Floating point:
float price;
double precise;
scanf("%f", &price);        // Float with %f
scanf("%lf", &precise);     // Double with %lf (note the l)`
    },

    {
      trick: 'Use %chs or add space before %c to handle newlines',
      description: 'scanf leaves newline in buffer',
      example: `// PROBLEM SCENARIO:
int age;
char grade;
printf("Enter age: ");
scanf("%d", &age);           // User types: 25<ENTER>
printf("Enter grade: ");
scanf("%c", &grade);         // Reads the newline, NOT the letter!

// SOLUTION 1: Space before %c
printf("Enter age: ");
scanf("%d", &age);
printf("Enter grade: ");
scanf(" %c", &grade);        // Space skips whitespace/newline
// Now correctly reads the letter

// SOLUTION 2: Use fgets for strings
char name[50];
printf("Enter name: ");
fgets(name, sizeof(name), stdin);  // Safer for strings

// SOLUTION 3: Flush the buffer
printf("Enter age: ");
scanf("%d", &age);
// Clear newline from buffer
while (getchar() != '\\n');
printf("Enter grade: ");
scanf("%c", &grade);         // Now works!

// Real example - simple data entry:
int id;
float score;
char status;
printf("Enter ID: ");
scanf("%d", &id);
printf("Enter score: ");
scanf("%f", &score);
printf("Enter status (P/F): ");
scanf(" %c", &status);       // Space handles newline`
    },

    {
      trick: 'Check return value for input validation',
      description: 'Know if scanf actually read the value',
      example: `// Unvalidated (risky):
int age;
printf("Enter your age: ");
scanf("%d", &age);
printf("You are %d\\n", age);  // If user typed 'abc', age = garbage!

// With validation:
int age;
printf("Enter your age: ");
int result = scanf("%d", &age);
if (result == 1) {
    printf("You are %d\\n", age);
} else {
    printf("Invalid input!\\n");
}

// For multiple inputs:
int id, age;
printf("Enter ID and age: ");
int result = scanf("%d %d", &id, &age);
if (result == 2) {
    printf("ID: %d, Age: %d\\n", id, age);
} else {
    printf("Error reading input!\\n");
}

// Common validation pattern:
int x;
printf("Enter a number: ");
while (scanf("%d", &x) != 1) {
    printf("Invalid! Enter again: ");
    while (getchar() != '\\n');  // Clear bad input
}
printf("You entered: %d\\n", x);`
    },

    {
      trick: 'Limit string input to prevent buffer overflow',
      description: 'Without limit, user can overflow buffer',
      example: `// DANGEROUS - Buffer Overflow!
char name[10];
printf("Enter name: ");
scanf("%s", name);            // UNSAFE!
// If user enters "VeryLongNameHere", overflows buffer!

// SAFE - Limit input
char name[10];
printf("Enter name: ");
scanf("%9s", name);           // Max 9 chars + null terminator
// If user enters long name, only first 9 chars read

// Size calculation:
// Buffer size = 10
// Max read = 10 - 1 = 9 (leave room for null terminator)

// Robust pattern:
#define NAME_SIZE 50
char name[NAME_SIZE];
printf("Enter name: ");
scanf("%49s", name);          // 50-1 = 49

// Or use sizeof:
char name[50];
printf("Enter name: ");
scanf("%49s", name);          // Direct number

// Multiple strings:
char first[20], last[20];
printf("Enter first and last name: ");
scanf("%19s %19s", first, last);  // Both limited

// Real example - safe data entry:
#define ID_SIZE 5
#define NAME_SIZE 30
char id[ID_SIZE];
char name[NAME_SIZE];
printf("Enter ID (max 4 chars): ");
scanf("%4s", id);
printf("Enter name (max 29 chars): ");
scanf("%29s", name);`
    },

    {
      trick: 'Use multiple scanf() calls carefully - handle whitespace',
      description: 'Whitespace between inputs needs care',
      example: `// Example: Read age, name, grade
int age;
char name[30];
char grade;

// Approach 1 - Space in format (handles whitespace)
printf("Enter age, name, and grade: ");
scanf("%d %s %c", &age, name, &grade);
// Works if user enters: 25 Alice A

// Approach 2 - More control
printf("Enter age: ");
scanf("%d", &age);
printf("Enter name: ");
scanf("%s", name);
printf("Enter grade: ");
scanf(" %c", &grade);  // Space before %c
// Clearer prompts, easier debugging

// Tricky: Multiple characters separated by \\n
char ch1, ch2;
// Just scanf("%c %c", &ch1, &ch2); won't work right
// because of newline in buffer

// Need to clear buffer:
printf("Enter two characters:\\n");
scanf("%c", &ch1);           // First char
while (getchar() != '\\n');   // Clear newline
scanf("%c", &ch2);           // Reads second char
printf("You entered: %c and %c\\n", ch1, ch2);

// Better approach - use fgets for complex parsing
char buffer[100];
printf("Enter data: ");
fgets(buffer, sizeof(buffer), stdin);
// Parse buffer with sscanf() later`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic scanf() and Variable Input',
      code: `#include <stdio.h>

int main() {
    printf("=== Basic scanf() Demo ===\\n\\n");
    
    // Read an integer
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    printf("You are %d years old\\n\\n", age);
    
    // Read a float
    float height;
    printf("Enter your height (meters): ");
    scanf("%f", &height);
    printf("Your height: %.2f meters\\n\\n", height);
    
    // Read a character
    char grade;
    printf("Enter your grade (A-F): ");
    scanf(" %c", &grade);  // Space before %c
    printf("Your grade: %c\\n\\n", grade);
    
    // Read a string
    char name[30];
    printf("Enter your name: ");
    scanf("%s", name);     // NO & for strings
    printf("Hello, %s!\\n", name);
    
    return 0;
}`,
      explanation: [
        'Shows reading integer, float, character, string',
        'Demonstrates & operator usage',
        'Shows space before %c to skip newline',
        'Shows no & needed for string arrays'
      ],
      output: `=== Basic scanf() Demo ===

Enter your age: 25
You are 25 years old

Enter your height (meters): 1.75
Your height: 1.75 meters

Enter your grade (A-F): A
Your grade: A

Enter your name: Alice
Hello, Alice!`
    },

    {
      example: 'Example 2: Multiple Inputs and Validation',
      code: `#include <stdio.h>

int main() {
    printf("=== Input Validation ===\\n\\n");
    
    // Read multiple values
    int id, age;
    printf("Enter ID and age: ");
    int result = scanf("%d %d", &id, &age);
    
    if (result == 2) {
        printf("ID: %d, Age: %d\\n\\n", id, age);
    } else {
        printf("ERROR: Could not read both values!\\n\\n");
    }
    
    // Read with individual prompts
    float weight;
    printf("Enter weight (kg): ");
    int w_result = scanf("%f", &weight);
    
    if (w_result == 1) {
        printf("Weight recorded: %.2f kg\\n\\n", weight);
    } else {
        printf("ERROR: Invalid weight input!\\n\\n");
    }
    
    // Try to read integer but user enters text
    int score;
    printf("Enter score (0-100): ");
    int s_result = scanf("%d", &score);
    
    if (s_result == 1) {
        printf("Score: %d\\n", score);
    } else {
        printf("ERROR: Score must be a number!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Shows reading multiple values',
        'Demonstrates return value checking',
        'Shows validation of input'
      ],
      output: `=== Input Validation ===

Enter ID and age: 101 25
ID: 101, Age: 25

Enter weight (kg): 75.5
Weight recorded: 75.50

Enter score (0-100): NotANumber
ERROR: Score must be a number!`
    },

    {
      example: 'Example 3: String Input with Size Limits',
      code: `#include <stdio.h>

int main() {
    printf("=== Safe String Input ===\\n\\n");
    
    // Simple string input (no limit - DANGEROUS)
    char city[10];
    printf("Enter city name (max 9 characters): ");
    scanf("%9s", city);  // SAFE - limits to 9 chars
    printf("City: %s\\n\\n", city);
    
    // Multiple strings with limits
    char first[20], last[20];
    printf("Enter first and last name: ");
    scanf("%19s %19s", first, last);
    printf("Full name: %s %s\\n\\n", first, last);
    
    // String with other data types
    int id;
    char department[20];
    float salary;
    
    printf("Enter ID, department, salary: ");
    scanf("%d %19s %f", &id, department, &salary);
    printf("ID: %d\\n", id);
    printf("Department: %s\\n", department);
    printf("Salary: %f\\n", salary);
    
    return 0;
}`,
      explanation: [
        'Shows safe string input with size limits',
        'Demonstrates %Ns format for limiting chars',
        'Shows mixing strings with other types'
      ],
      output: `=== Safe String Input ===

Enter city name (max 9 characters): London
City: London

Enter first and last name: John Doe
Full name: John Doe

Enter ID, department, salary: 101 Marketing 50000
ID: 101
Department: Marketing
Salary: 50000.000000`
    },

    {
      example: 'Example 4: Simple Calculator with Input',
      code: `#include <stdio.h>

int main() {
    printf("=== Simple Calculator ===\\n\\n");
    
    // Get two numbers from user
    int num1, num2;
    printf("Enter first number: ");
    scanf("%d", &num1);
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    // Perform operations
    printf("\\n--- Results ---\\n");
    printf("%d + %d = %d\\n", num1, num2, num1 + num2);
    printf("%d - %d = %d\\n", num1, num2, num1 - num2);
    printf("%d * %d = %d\\n", num1, num2, num1 * num2);
    
    if (num2 != 0) {
        printf("%d / %d = %d\\n", num1, num2, num1 / num2);
        printf("%d %% %d = %d\\n", num1, num2, num1 % num2);
    } else {
        printf("Cannot divide by zero!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Shows reading multiple integers',
        'Demonstrates calculator operations',
        'Shows error checking (division by zero)'
      ],
      output: `=== Simple Calculator ===

Enter first number: 12
Enter second number: 5

--- Results ---
12 + 5 = 17
12 - 5 = 7
12 * 5 = 60
12 / 5 = 2
12 % 5 = 2`
    }
  ],

  realWorldApplications: `scanf() powers every interactive C program - from calculators to games to data entry systems. Understanding scanf() properly prevents crashes from buffer overflows and data corruption. Professional programs use enhanced input handling with validation, but scanf() is the foundation. Many beginners struggle with the & operator, but once understood, it's a powerful concept for understanding pointers. In real applications, most code sacrifices scanf() convenience for safer functions like fgets(), but scanf() remains important for quick programs and for understanding C fundamentals.`
};
