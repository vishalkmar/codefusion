// Chapter 5: Common I/O Mistakes

export const ioChapter5 = {
  id: 'common_io_mistakes',
  title: 'Chapter 5: Common I/O Mistakes - Avoid These Traps',
  info: `Thousands of programs have bugs due to common I/O mistakes. Learn to avoid them.

TOP 10 I/O MISTAKES:

1. FORGETTING THE &
   int x;
   scanf("%d", x);           // WRONG!
   scanf("%d", &x);          // CORRECT

2. WRONG FORMAT SPECIFIER
   int age;
   scanf("%f", &age);        // WRONG! %f is for float
   scanf("%d", &age);        // CORRECT

3. BUFFER OVERFLOW
   char name[10];
   scanf("%s", name);        // DANGEROUS!
   scanf("%9s", name);       // SAFE

4. FORGETTING NEWLINE
   printf("Test");           // Output not on new line
   printf("Test\\n");        // Proper output

5. NEWLINE IN BUFFER
   scanf("%d", &x);
   scanf("%c", &c);          // Reads newline!
   // Fix: scanf(" %c", &c);

6. WRONG ESCAPE SEQUENCE
   printf("C:\Users");       // \\U not valid!
   printf("C:\\Users");      // CORRECT

7. USING GETS() [DEPRECATED]
   gets(buffer);             // Unsafe, removed in C11
   fgets(buffer, size, stdin); // Use this instead

8. NO RETURN VALUE CHECK
   int x;
   scanf("%d", &x);
   if (x > 0) ... // x might be garbage!
   // Fix: check (scanf() == 1)

9. MISMATCHED ARRAY & POINTER
   char str[50];
   scanf("%s", &str);        // Extra & for array!
   scanf("%s", str);         // CORRECT

10. EXCEEDING BUFFER SIZE
    char name[5];
    scanf("%s", name);       // User enters "VeryLongName"
    // BOOM! Buffer overflow

CRASH SCENARIOS:

Scenario 1: Format Mismatch
int x;
printf("%s", x);  // Expects address, got int - CRASH!

Scenario 2: Uninitialized Pointer
int *p;
scanf("%d", p);   // p doesn't point anywhere - CRASH!

Scenario 3: Array Out of Bounds
char str[10];
for (int i = 0; i < 20; i++) {
    str[i] = getchar();  // Writes past end - CRASH!
}

Scenario 4: String Without Null Term
char name[4];
strcpy(name, "VeryLong");  // Exceeds 4 bytes - CRASH!

VALIDATION TECHNIQUES:

Check return value:
int result = scanf("%d", &x);
if (result != 1) { printf("Invalid input!\\n"); }

Range checking:
int age;
scanf("%d", &age);
if (age < 0 || age > 120) { printf("Invalid age!\\n"); }

Buffer size protection:
char name[50];
scanf("%49s", name);  // Max 49 + null

State machine approach:
Validate BEFORE using the data

PERFORMANCE TIPS:

Flushing output:
printf(...);
fflush(stdout);  // Force immediate output

Use " \\n" instead of fflush():
printf("...\\n");  // Often flushes anyway

Buffer I/O faster than unbuffered`,

  useCases: [
    { case: 'Debugging I/O Issues', example: 'Find why input/output wrong' },
    { case: 'Input Validation', example: 'Ensure data is valid' },
    { case: 'Security', example: 'Prevent buffer overflow attacks' },
    { case: 'Crash Prevention', example: 'Avoid undefined behavior' },
    { case: 'Data Integrity', example: 'Ensure correct data capture' },
    { case: 'User Experience', example: 'Clear prompts and feedback' }
  ],

  features: [
    { feature: 'Type Safety', example: 'Match format to data type' },
    { feature: 'Buffer Protection', example: 'Limit string input size' },
    { feature: 'Error Detection', example: 'Check return values' },
    { feature: 'Input Validation', example: 'Verify data before use' },
    { feature: 'Output Clarity', example: 'Use newlines properly' },
    { feature: 'Edge Cases', example: 'Handle empty/invalid input' }
  ],

  tricks: [
    {
      trick: 'Mistake: Forgetting & with scanf for variables',
      description: 'scanf needs address, not value',
      example: `// WRONG - crashes or garbage:
int age;
scanf("%d", age);           // age is value, not address!

// CORRECT - using & to get address:
int age;
scanf("%d", &age);          // & gives address

// Why the crash:
// scanf tries to WRITE to memory at address 'age'
// 'age' without & is just the value
// scanf writes to random memory - CRASH!

// Multiple variables:
int id, score;
scanf("%d %d", &id, &score);  // Both need &

// Arrays don't need &:
char name[50];
scanf("%s", name);            // Array IS address already
scanf("%s", &name);           // Extra & is wrong

// Common mix-up:
int x;
char str[20];
scanf("%d", &x);              // Correct for int
scanf("%s", str);             // Correct for string (no &)

// Debugging aid:
// If your program crashes on scanf, first suspect: forgot &`
    },

    {
      trick: 'Mistake: Wrong format specifier causes garbage output',
      description: 'Specifier must match data type exactly',
      example: `// Type mismatch problems:

// Integer mismatches:
int x = 42;
printf("%f", x);            // GARBAGE! x is int, not float
printf("%s", x);            // GARBAGE! x is int, not string
printf("%d", x);            // CORRECT

// Float mismatches:
float f = 3.14;
printf("%d", f);            // GARBAGE! f is float, not int
printf("%d", f);            // WRONG!
printf("%f", f);            // CORRECT

// String mismatches:
char str[] = "Hello";
printf("%d", str);          // Prints address in decimal
printf("%s", str);          // CORRECT - prints string

// Important: %d vs %lf
int x;
double d;
scanf("%d", &x);            // int uses %d
scanf("%lf", &d);           // double uses %lf (note the 'l')

// Quick reference:
int temp;
scanf("%d", &temp);         // %d for int

float temp2;
scanf("%f", &temp2);        // %f for float

double temp3;
scanf("%lf", &temp3);       // %lf for double (NOT %f)

// Debugging: If output is garbage, check format specifiers!`
    },

    {
      trick: 'Mistake: Buffer overflow from unlimited string input',
      description: 'Always limit scanf string input',
      example: `// DANGEROUS - can overflow:
char name[10];
scanf("%s", name);          // What if user enters 50 chars?
// Buffer overflow! Corrupts memory!

// SAFE - limit input:
char name[10];
scanf("%9s", name);         // Max 9 chars (10-1 for null)

// Size calculation:
// Buffer = 10 bytes
// String = at most 9 chars + 1 null terminator
// So: %9s

// Formula: %Ns where N = buffer_size - 1

// Real examples:
char email[50];
scanf("%49s", email);       // Max 49 chars

char password[30];
scanf("%29s", password);    // Max 29 chars

char address[100];
scanf("%99s", address);     // Max 99 chars

// Multiple strings:
char first[20], last[20];
scanf("%19s %19s", first, last);  // Both limited

// Avoid deprecated functions:
// gets(str);        // NO! Unsafe, removed from C11
// fgets(str, 50, stdin);  // YES! Safe alternative

// If user enters too many chars:
// Your program doesn't crash
// Extra chars stay in buffer
// Next scanf() might read them

// Common fix - clear buffer:
while (getchar() != '\\n');  // Clear remaining input`
    },

    {
      trick: 'Mistake: Forgetting \\n causes output to pile up',
      description: 'Newline separates output lines clearly',
      example: `// WITHOUT \\n - messy:
printf("Name: ");
printf("Alice");
printf("Age: ");
printf("25");
// Output: Name: AliceAge: 25
// Hard to read!

// WITH \\n - clear:
printf("Name: %s\\n", "Alice");
printf("Age: %d\\n", 25);
// Output:
// Name: Alice
// Age: 25
// Clear!

// Practical example - bad:
printf("Item");
printf(": ");
printf("Laptop");
// Output: Item: Laptop (running together)

// Better:
printf("Item: Laptop\\n");
printf("Price: $999\\n");

// Even better with formatting:
printf("%-20s: %s\\n", "Item", "Laptop");
printf("%-20s: $%.2f\\n", "Price", 999.99);

// Common mistake in loops:
for (int i = 0; i < 3; i++) {
    printf(i);              // WRONG - no separation
}
// Output: 012

for (int i = 0; i < 3; i++) {
    printf("%d\\n", i);     // CORRECT
}
// Output:
// 0
// 1
// 2`
    },

    {
      trick: 'Mistake: Newline in buffer causes scanf("%c") to read it',
      description: 'scanf leaves newline after reading numbers',
      example: `// Problem scenario:
int age;
char grade;
printf("Enter age: ");
scanf("%d", &age);           // User types: 25<ENTER>
// After scanf: age=25, but \\n still in buffer!
printf("Enter grade: ");
scanf("%c", &grade);         // Reads \\n, not the letter!
// grade = '\\n' (not 'A' like intended)

// Solution 1: Space before %c
printf("Enter age: ");
scanf("%d", &age);
printf("Enter grade: ");
scanf(" %c", &grade);        // Space skips whitespace!
// Now grade correctly gets 'A'

// Solution 2: Clear buffer manually
printf("Enter age: ");
scanf("%d", &age);
while (getchar() != '\\n');   // Consume newline
printf("Enter grade: ");
scanf("%c", &grade);

// Solution 3: Get both as string
printf("Enter age: ");
scanf("%d", &age);
// Skip rest of line
char dummy;
scanf("%c", &dummy);         // Read the newline
printf("Enter grade: ");
scanf("%c", &grade);

// Real safe pattern:
int x;
float f;
char c;
printf("Enter: ");
scanf("%d %f ", &x, &f);    // Space in format skips whitespace
scanf("%c", &c);

// Alternative - safer approach:
char line[100];
printf("Enter your choice: ");
fgets(line, sizeof(line), stdin);  // Gets whole line
sscanf(line, "%d", &choice);  // Parse it`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Common Mistakes Demonstrated',
      code: `#include <stdio.h>

int main() {
    printf("=== I/O Mistakes ===\\n\\n");
    
    // Correct: Variable input with &
    printf("--- Correct Input ---\\n");
    int age;
    float height;
    printf("Enter age: ");
    scanf("%d", &age);           // & is required!
    printf("Enter height: ");
    scanf("%f", &height);        // & is required!
    printf("Age: %d, Height: %.2f\\n\\n", age, height);
    
    // Correct: String input without &
    char name[30];
    printf("Enter name: ");
    scanf("%29s", name);         // NO & for arrays, limited to 29
    printf("Name: %s\\n\\n", name);
    
    // Correct: Using newline in output
    printf("--- Clear Output ---\\n");
    printf("Item 1\\n");
    printf("Item 2\\n");
    printf("Item 3\\n");
    printf("(Each on own line)\\n\\n");
    
    // Correct: Checking return value
    printf("--- Validation ---\\n");
    int score;
    printf("Enter score: ");
    int result = scanf("%d", &score);
    if (result == 1) {
        printf("Score recorded: %d\\n", score);
    } else {
        printf("Invalid input!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Shows correct & usage for variables',
        'Shows correct string input (no &)',
        'Shows newline usage',
        'Shows return value checking'
      ],
      output: `=== I/O Mistakes ===

--- Correct Input ---
Enter age: 25
Enter height: 1.75
Age: 25, Height: 1.75

Enter name: Alice
Name: Alice

--- Clear Output ---
Item 1
Item 2
Item 3
(Each on own line)

--- Validation ---
Enter score: 95
Score recorded: 95`
    },

    {
      example: 'Example 2: Safe vs Unsafe String Input',
      code: `#include <stdio.h>

int main() {
    printf("=== Safe String Input ===\\n\\n");
    
    // SAFE - limited string input
    char city[10];           // 10 byte buffer
    printf("Enter city (max 9 chars): ");
    scanf("%9s", city);      // Max 9 chars (leave 1 for null)
    printf("City: %s\\n\\n", city);
    
    // SAFE - multiple limited strings
    char first[20], last[20];
    printf("Enter first and last name: ");
    scanf("%19s %19s", first, last);
    printf("Full name: %s %s\\n\\n", first, last);
    
    // SAFE - mixed types with limits
    int id;
    char department[20];
    printf("Enter ID and department: ");
    scanf("%d %19s", &id, department);
    printf("ID: %d, Dept: %s\\n\\n", id, department);
    
    // Safe formula:
    // char buffer[N];
    // scanf("%N-1s", buffer);
    
    return 0;
}`,
      explanation: [
        'Shows safe buffer limits',
        'Multiple limited strings',
        'Mixed types with proper limits'
      ],
      output: `=== Safe String Input ===

Enter city (max 9 chars): London
City: London

Enter first and last name: John Doe
Full name: John Doe

Enter ID and department: 101 Engineering
ID: 101, Dept: Engineering

Safe formula:
char buffer[N];
scanf("%N-1s", buffer);`
    },

    {
      example: 'Example 3: Format Specifier Matching',
      code: `#include <stdio.h>

int main() {
    printf("=== Format Specifier Matching ===\\n\\n");
    
    // Integers
    int count = 42;
    printf("%%d for int: %d\\n", count);      // Correct
    
    // Floats
    float temp = 98.6;
    printf("%%f for float: %f\\n", temp);     // Correct
    
    // Doubles
    double pi = 3.14159265;
    printf("%%lf for double: %lf\\n", pi);    // Correct (%%lf)
    
    // Characters
    char grade = 'A';
    printf("%%c for char: %c\\n", grade);     // Correct
    
    // Strings
    char name[] = "Alice";
    printf("%%s for string: %s\\n", name);    // Correct
    
    printf("\\nWrong matches cause garbage:\\n");
    printf("Using %%s for int: %s\\n", count);  // Garbage!
    printf("Using %%d for float: %d\\n", temp); // Garbage!
    printf("Using %%f for char: %f\\n", grade); // Garbage!
    
    return 0;
}`,
      explanation: [
        'Shows correct format/type matching',
        'Demonstrates wrong matches',
        'Shows output when mismatched'
      ],
      output: `=== Format Specifier Matching ===

%d for int: 42
%f for float: 98.600000
%lf for double: 3.141593
%c for char: A
%s for string: Alice

Wrong matches cause garbage:
Using %s for int: (garbage address)
Using %d for float: (garbage value)
Using %f for char: (garbage value)`
    },

    {
      example: 'Example 4: Input Validation Best Practices',
      code: `#include <stdio.h>

int main() {
    printf("=== Input Validation ===\\n\\n");
    
    // Safe data entry
    int age;
    printf("Enter your age: ");
    int result = scanf("%d", &age);
    
    // Check if read successful
    if (result != 1) {
        printf("ERROR: Invalid age input!\\n");
        return 1;
    }
    
    // Check if in valid range
    if (age < 0 || age > 150) {
        printf("ERROR: Age must be 0-150!\\n");
        return 1;
    }
    
    printf("Age accepted: %d\\n\\n", age);
    
    // Product price validation
    float price;
    printf("Enter price: ");
    int p_result = scanf("%f", &price);
    
    if (p_result != 1) {
        printf("ERROR: Invalid price!\\n");
        return 1;
    }
    
    if (price < 0 || price > 10000) {
        printf("ERROR: Price must be 0-10000!\\n");
        return 1;
    }
    
    printf("Price accepted: $%.2f\\n", price);
    
    return 0;
}`,
      explanation: [
        'Shows return value checking',
        'Shows range validation',
        'Best practice for safe input'
      ],
      output: `=== Input Validation ===

Enter your age: 25
Age accepted: 25

Enter price: 99.99
Price accepted: $99.99`
    }
  ],

  realWorldApplications: `Production systems fail due to I/O bugs - buffer overflows, type mismatches, invalid input. Security vulnerabilities often exploit I/O mistakes. Every professional program validates input and checks return values. Understanding these mistakes means the difference between code that "works" and code that's production-ready. These basics, done correctly, prevent 90% of I/O-related crashes and security issues. This knowledge transfers to other languages - every language has I/O functions with similar pitfalls.`
};
