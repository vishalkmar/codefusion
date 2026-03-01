// Chapter 1: printf() Formatting

export const ioChapter1 = {
  id: 'printf_formatting',
  title: 'Chapter 1: printf() Formatting - Complete Output Control',
  info: `printf() is the fundamental C function for formatted output to the console.

BASIC SYNTAX:
printf(format_string, arg1, arg2, ...);

FORMAT STRING:
- Contains text to print
- Contains format specifiers (%d, %f, %s, etc.)
- Can contain escape sequences (\\n, \\t, etc.)

SIMPLE PRINTF EXAMPLES:

printf("Hello, World!\\n");
// Output: Hello, World! (with newline)

printf("The number is %d\\n", 42);
// Output: The number is 42

printf("%d + %d = %d\\n", 5, 3, 8);
// Output: 5 + 3 = 8

FIELD WIDTH (minimum characters):
printf("%5d\\n", 42);      // "   42" (right-aligned in 5 chars)
printf("%-5d\\n", 42);     // "42   " (left-aligned in 5 chars)

PRECISION (decimal places for floats):
printf("%.2f\\n", 3.14159);  // "3.14"
printf("%8.2f\\n", 3.14159); // "    3.14" (8 chars wide, 2 decimals)

ZERO PADDING:
printf("%05d\\n", 42);   // "00042"
printf("%08.2f\\n", 99.5);  // "00099.50"

COMMON MISTAKES:
1. Forgetting the \\n (newline) - output doesn't separate properly
2. Too many or too few arguments
3. Wrong format specifier for data type
4. Not escaping special characters

PRINTF RETURN VALUE:
- Returns number of characters printed
- Helpful for debugging or file I/O`,

  useCases: [
    { case: 'Display Numbers', example: 'printf("%d %f %x\\n", int_val, float_val, hex_val)' },
    { case: 'Formatted Reports', example: 'Aligned columns with field width' },
    { case: 'Debugging Output', example: 'Print variable values during development' },
    { case: 'Menu Systems', example: 'Display formatted options and prompts' },
    { case: 'Data Formatting', example: 'Decimal places, padding, alignment' },
    { case: 'File Output', example: 'Same function works for fprintf()' }
  ],

  features: [
    { feature: 'Format Specifiers', example: '%d, %f, %s, %c, %x, %o' },
    { feature: 'Field Width', example: '%5d, %-10s for alignment' },
    { feature: 'Precision', example: '%.2f for decimal places' },
    { feature: 'Padding', example: '%05d for zero-padding' },
    { feature: 'Escape Sequences', example: '\\n newline, \\t tab' },
    { feature: 'Return Value', example: 'Number of characters printed' }
  ],

  tricks: [
    {
      trick: 'Always end with \\n for readable output',
      description: 'Without newline, next output appears on same line',
      example: `// BAD - output runs together:
printf("Name:");
printf("Age:");
printf("City:");
// Output: Name:Age:City:

// GOOD - each on new line:
printf("Name:\\n");
printf("Age:\\n");
printf("City:\\n");
// Output:
// Name:
// Age:
// City:

// Practical example:
int age = 25;
printf("You are %d years old\\n", age);  // Newline important`
    },

    {
      trick: 'Use field width for aligned columns',
      description: 'Right-align numbers, left-align text',
      example: `// Unaligned (hard to read):
printf("%s: %d\\n", "Score", 85);
printf("%s: %d\\n", "Average", 92);
printf("%s: %d\\n", "Maximum", 100);
// Output:
// Score: 85
// Average: 92
// Maximum: 100
// (Column misaligned)

// Aligned with field width:
printf("%-10s: %3d\\n", "Score", 85);
printf("%-10s: %3d\\n", "Average", 92);
printf("%-10s: %3d\\n", "Maximum", 100);
// Output:
// Score     :  85
// Average   :  92
// Maximum   : 100
// (Nicely aligned)

// Table headers:
printf("%-15s %10s %10s\\n", "Product", "Price", "Quantity");
printf("%-15s %10.2f %10d\\n", "Apple", 0.50, 12);
printf("%-15s %10.2f %10d\\n", "Banana", 0.30, 25);`
    },

    {
      trick: 'Precision controls decimal places, not rounding direction',
      description: 'Always be explicit about decimal precision',
      example: `// Without precision (full float):
float price = 19.9999;
printf("Price: %f\\n", price);
// Output: Price: 19.999900

// With precision (2 decimals):
printf("Price: %.2f\\n", price);
// Output: Price: 20.00
// NOTE: Rounded (not truncated)

// Currency formatting:
printf("Total: $%.2f\\n", 99.999);   // Output: Total: $100.00
printf("Total: $%.2f\\n", 99.991);   // Output: Total: $99.99

// Precision for strings (not common):
printf("%.3s\\n", "Hello");          // Output: Hel (first 3 chars)

// Field width + precision:
printf("%10.2f\\n", 3.14);
// Output: "      3.14" (10 chars wide, 2 decimals)

// Real example - grade report:
float gpa = 3.8765;
printf("GPA: %5.2f\\n", gpa);  // Output: " 3.88"`
    },

    {
      trick: 'Understand format specifier types completely',
      description: 'Wrong specifier = garbage or crash',
      example: `// %d for integers:
int count = 42;
printf("Count: %d\\n", count);  // Output: Count: 42

// %f for floats/doubles:
float temperature = 98.6;
printf("Temp: %f\\n", temperature);  // Output: Temp: 98.600006

// %c for single character:
char grade = 'A';
printf("Grade: %c\\n", grade);  // Output: Grade: A

// %s for strings:
char name[] = "Alice";
printf("Name: %s\\n", name);  // Output: Name: Alice

// %x for hexadecimal:
int binary = 255;
printf("Hex: %x\\n", binary);  // Output: Hex: ff

// %o for octal:
printf("Octal: %o\\n", binary);  // Output: Octal: 377

// WRONG - format mismatch:
int x = 42;
printf("Value: %f\\n", x);  // GARBAGE OUTPUT!

// Correct:
printf("Value: %d\\n", x);  // Output: Value: 42

// Real example - mixed types:
int id = 101;
float score = 85.5;
char status = 'P';
printf("ID:%d | Score:%.1f | Status:%c\\n", id, score, status);
// Output: ID:101 | Score:85.5 | Status:P`
    },

    {
      trick: 'Use printf return value for validation',
      description: 'Debugging tool - counts characters printed',
      example: `// Simple logging:
int chars_printed = printf("Hello World\\n");
// chars_printed = 12 (includes newline)

// Useful for finding output issues:
int result = printf("Test: %d\\n", 42);
printf("Printed %d characters\\n", result);
// Output:
// Test: 42
// Printed 13 characters

// Real-world example - error detection:
int len = printf("%d", 12345);
if (len != 5) {
    printf("ERROR: Printf failed!\\n");
}

// Logging with timestamps (overkill but possible):
printf("[LOG:%d] Value: %d\\n", 1, 100);  // See how many chars
printf("[LOG:%d] Value: %d\\n", 2, 200);  // Compare`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic printf() Usage and Output',
      code: `#include <stdio.h>

int main() {
    printf("=== printf() Basics ===\\n\\n");
    
    // Simple text
    printf("Hello, World!\\n");
    printf("Welcome to C programming\\n\\n");
    
    // Numbers
    int age = 25;
    float salary = 50000.75;
    char grade = 'A';
    
    printf("Age: %d\\n", age);
    printf("Salary: %f\\n", salary);
    printf("Grade: %c\\n\\n", grade);
    
    // Multiple values in one printf
    printf("Person: %d years old, earns $%.2f, grade %c\\n", 
           age, salary, grade);
    
    // Basic math output
    printf("5 + 3 = %d\\n", 5 + 3);
    printf("10 / 2 = %d\\n", 10 / 2);
    printf("3.5 * 2 = %.1f\\n\\n", 3.5 * 2);
    
    // Return value
    int chars = printf("Testing return value\\n");
    printf("That line printed %d characters\\n", chars);
    
    return 0;
}`,
      explanation: [
        'Shows basic text output',
        'Demonstrates format specifiers',
        'Shows multiple values in single printf',
        'Demonstrates arithmetic in printf',
        'Shows printf return value'
      ],
      output: `=== printf() Basics ===

Hello, World!
Welcome to C programming

Age: 25
Salary: 50000.750000
Grade: A

Person: 25 years old, earns $50000.75, grade A

5 + 3 = 8
10 / 2 = 5
3.5 * 2 = 7.0

Testing return value
That line printed 24 characters`
    },

    {
      example: 'Example 2: Field Width and Alignment',
      code: `#include <stdio.h>

int main() {
    printf("=== Field Width and Alignment ===\\n\\n");
    
    // Right-aligned (default)
    printf("Right-aligned integers:\\n");
    printf("%5d\\n", 42);
    printf("%5d\\n", 100);
    printf("%5d\\n", 9);
    printf("(5 characters wide)\\n\\n");
    
    // Left-aligned
    printf("Left-aligned integers:\\n");
    printf("%-5d|\\n", 42);
    printf("%-5d|\\n", 100);
    printf("%-5d|\\n", 9);
    printf("(5 characters wide, | shows end)\\n\\n");
    
    // Column alignment example
    printf("--- Student Scores ---\\n");
    printf("%-15s %5s %5s\\n", "Name", "Math", "English");
    printf("%-15s %5d %5d\\n", "Alice", 95, 88);
    printf("%-15s %5d %5d\\n", "Bob", 82, 90);
    printf("%-15s %5d %5d\\n", "Charlie", 78, 85);
    printf("\\nAligned columns\\n");
    
    return 0;
}`,
      explanation: [
        'Shows field width padding',
        'Demonstrates right and left alignment',
        'Real-world column alignment example',
        'Shows how alignment improves readability'
      ],
      output: `=== Field Width and Alignment ===

Right-aligned integers:
   42
  100
    9
(5 characters wide)

Left-aligned integers:
42   |
100  |
9    |
(5 characters wide, | shows end)

--- Student Scores ---
Name                Math English
Alice               95   88
Bob                 82   90
Charlie             78   85

Aligned columns`
    },

    {
      example: 'Example 3: Precision with Floating Point Numbers',
      code: `#include <stdio.h>

int main() {
    printf("=== Floating Point Precision ===\\n\\n");
    
    float pi = 3.14159265;
    
    // Default precision (6 decimal places)
    printf("Default: %f\\n", pi);
    printf("(6 decimal places by default)\\n\\n");
    
    // Various precisions
    printf("%.0f\\n", pi);    // 3
    printf("%.1f\\n", pi);    // 3.1
    printf("%.2f\\n", pi);    // 3.14
    printf("%.3f\\n", pi);    // 3.142
    printf("%.5f\\n", pi);    // 3.14159
    printf("(Different precisions)\\n\\n");
    
    // Width and precision combined
    printf("Width + Precision:\\n");
    printf("%10.2f\\n", pi);      // "      3.14"
    printf("%8.1f\\n", pi);       // "     3.1"
    printf("%5.0f\\n", pi);       // "    3"
    printf("(First number = width, second = decimals)\\n\\n");
    
    // Real-world example: prices
    printf("--- Price List ---\\n");
    float apple_price = 0.5;
    float banana_price = 0.3;
    float orange_price = 0.75;
    
    printf("Apple:  $%.2f\\n", apple_price);
    printf("Banana: $%.2f\\n", banana_price);
    printf("Orange: $%.2f\\n", orange_price);
    
    return 0;
}`,
      explanation: [
        'Shows various precision levels',
        'Demonstrates width + precision combination',
        'Real-world currency formatting example'
      ],
      output: `=== Floating Point Precision ===

Default: 3.141593
(6 decimal places by default)

3
3.1
3.14
3.142
3.14159
(Different precisions)

Width + Precision:
      3.14
     3.1
    3
(First number = width, second = decimals)

--- Price List ---
Apple:  $0.50
Banana: $0.30
Orange: $0.75`
    },

    {
      example: 'Example 4: Format Specifiers and Data Types',
      code: `#include <stdio.h>

int main() {
    printf("=== Format Specifiers Demo ===\\n\\n");
    
    // Integers with different bases
    int number = 255;
    printf("Decimal: %d\\n", number);
    printf("Hexadecimal: %x (lowercase), %X (uppercase)\\n", number, number);
    printf("Octal: %o\\n", number);
    printf("(255 in different bases)\\n\\n");
    
    // Character
    char letter = 'A';
    printf("Character: %c\\n", letter);
    printf("Character as ASCII: %d\\n", letter);
    printf("(A is ASCII 65)\\n\\n");
    
    // Strings
    char name[] = "Alice";
    printf("String: %s\\n", name);
    printf("Part of string: %.3s\\n", name);
    printf("(Only first 3 chars)\\n\\n");
    
    // Floating point
    float temp = 98.6;
    double precise = 3.14159265358979;
    printf("Float: %f\\n", temp);
    printf("Float precise: %.2f\\n", temp);
    printf("Double: %lf\\n", precise);
    printf("Double precise: %.10f\\n", precise);
    printf("(Double has more precision)\\n\\n");
    
    // Unsigned
    unsigned int big = 4294967295;
    printf("Unsigned: %u\\n", big);
    printf("(Can store larger positive values)\\n");
    
    return 0;
}`,
      explanation: [
        'Shows hexadecimal and octal output',
        'Demonstrates character and ASCII display',
        'Shows string formatting with precision',
        'Compares float and double precision',
        'Shows unsigned integer usage'
      ],
      output: `=== Format Specifiers Demo ===

Decimal: 255
Hexadecimal: ff (lowercase), FF (uppercase)
Octal: 377
(255 in different bases)

Character: A
Character as ASCII: 65
(A is ASCII 65)

String: Alice
Part of string: Ali
(Only first 3 chars)

Float: 98.600000
Float precise: 98.60
Double: 3.141593
Double precise: 3.1415926536
(Double has more precision)

Unsigned: 4294967295
(Can store larger positive values)`
    }
  ],

  realWorldApplications: `printf() is the foundation of console-based C programs. Every debugging session uses printf() to trace execution. Log systems use printf() variants. Even modern programs use it for simple diagnostics. Understanding printf() well means you can format output correctly for reports, dashboards, and data displays. Many beginners underestimate printf()'s importance, but professionals know that readable output is crucial for testing and debugging. The difference between a program that works and one that's maintainable often comes down to clear, well-formatted output. That's why printf() mastery is worth the investment.`
};
