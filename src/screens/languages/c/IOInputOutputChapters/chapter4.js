// Chapter 4: Escape Sequences

export const ioChapter4 = {
  id: 'escape_sequences',
  title: 'Chapter 4: Escape Sequences - Special Characters',
  info: `Escape sequences are special character combinations that represent non-printable or special characters.

COMMON ESCAPE SEQUENCES:

\\n  - newline (move to next line)
\\t  - tab (horizontal spacing)
\\r  - carriage return (return to line start)
\\\\  - backslash (literal \\)
\\"  - double quote (literal ")
\\'  - single quote (literal ')
\\0  - null character (string terminator)

WHITESPACE ESCAPES:

\\n  - newline (ASCII 10, LF)
\\t  - tab (ASCII 9, moves ~4-8 spaces)
\\r  - carriage return (ASCII 13, CD)
\\f  - form feed (page break)
\\v  - vertical tab
\\b  - backspace (move left)

SPECIAL ESCAPES:

\\0  - null terminator (ends strings)
\\a  - bell/alert (beep sound)
\\x  - hexadecimal escape (\\x41 = 'A')
\\0  - octal escape (\\101 = 'A')

USAGE EXAMPLES:

printf("Hello\\nWorld");
// Output:
// Hello
// World

printf("Name\\tAge");
// Output: Name    Age (with tab)

printf("He said \\"Hello\\"");
// Output: He said "Hello"

printf("Path: C:\\\\Users\\\\Alice");
// Output: Path: C:\Users\Alice

FORMATTING WITH ESCAPES:

printf("Line 1\\nLine 2\\nLine 3");
// Each on new line

printf("Col1\\tCol2\\tCol3");
// Tab-separated columns

printf("Name: %s\\nAge: %d\\n", name, age);
// Clear output formatting

COMMON MISTAKES:

Mistake 1: Forgetting second back-slash
printf("C:\\Users");     // WRONG - \\U not escape!
printf("C:\\\\Users");   // Correct

Mistake 2: Wrong quote escaping
printf("He said "Hi"");  // WRONG - breaks string
printf("He said \\"Hi\\"");  // Correct

Mistake 3: Forgetting \\n for output separation
printf("Line 1"); printf("Line 2");  // Runs together
printf("Line 1\\n"); printf("Line 2\\n");  // Separated

NOTE ON \\r (Carriage Return):

\\n = newline (down AND left)
\\r = carriage return (left only)

// For progress bar (overwrites):
for (int i = 0; i <= 100; i++) {
    printf("Progress: %d%%\\r", i);
    fflush(stdout);  // Force output NOW
}
// Each iteration overwrites previous line

HEXADECIMAL AND OCTAL:

\\x41 = 'A' (hex)
\\101 = 'A' (octal)
Both represent ASCII character 65

Less commonly used, good for special chars`

,

  useCases: [
    { case: 'Formatted Output', example: 'printf("Line1\\nLine2")' },
    { case: 'Tabular Data', example: 'printf("Col1\\tCol2\\tCol3")' },
    { case: 'File Paths', example: 'printf("C:\\\\Users\\\\file.txt")' },
    { case: 'Quoted Text', example: 'printf("\\"Quoted text\\"")' },
    { case: 'Progress Bars', example: 'Using \\r to overwrite' },
    { case: 'Special Characters', example: '\\a for alert, \\b for backspace' }
  ],

  features: [
    { feature: 'Newline', example: '\\n for line breaks' },
    { feature: 'Tab', example: '\\t for column alignment' },
    { feature: 'Carriage Return', example: '\\r for overwriting' },
    { feature: 'Backslash/Quotes', example: '\\\\, \\"' },
    { feature: 'Null Terminator', example: '\\0 ends strings' },
    { feature: 'Hex/Octal', example: '\\xHH, \\OOO for chars' }
  ],

  tricks: [
    {
      trick: 'Use \\n to separate output lines',
      description: 'Without newline, output runs together',
      example: `// Without \\n - hard to read:
printf("Item 1");
printf("Item 2");
printf("Item 3");
// Output: Item 1Item 2Item 3

// With \\n - clear:
printf("Item 1\\n");
printf("Item 2\\n");
printf("Item 3\\n");
// Output:
// Item 1
// Item 2
// Item 3

// In single printf:
printf("Item 1\\nItem 2\\nItem 3\\n");

// Data display:
int id = 101;
char name[] = "Alice";
printf("ID: %d\\nName: %s\\n", id, name);
// Output:
// ID: 101
// Name: Alice

// Headers and data:
printf("=== Report ===\\n");
printf("Total: 500\\n");
printf("Tax: 50\\n");
printf("Final: 450\\n");`
    },

    {
      trick: 'Use \\t for column alignment',
      description: 'Tab character creates~4-8 space width',
      example: `// Without tabs - misaligned:
printf("Name Score\\n");
printf("Alice 95\\n");
printf("Bob 87\\n");

// With tabs - aligned:
printf("Name\\tScore\\n");
printf("Alice\\t95\\n");
printf("Bob\\t87\\n");
// Output:
// Name    Score
// Alice   95
// Bob     87

// Multiple columns:
printf("ID\\tName\\tDept\\tSalary\\n");
printf("101\\tAlice\\tIT\\t50000\\n");
printf("102\\tBob\\tHR\\t45000\\n");

// Nested tabs for indentation:
printf("Subject:\\n");
printf("\\tChapter 1\\n");
printf("\\tChapter 2\\n");
printf("\\t\\tSection 2.1\\n");
printf("\\t\\tSection 2.2\\n");

// Real example - menu:
printf("OPTIONS:\\n");
printf("1\\tView Records\\n");
printf("2\\tAdd Record\\n");
printf("3\\tDelete Record\\n");`
    },

    {
      trick: 'Double the backslash in paths (\\\\\\\\, not \\\\)',
      description: 'Single backslash starts escape sequence',
      example: `// Windows file paths need escaped backslashes:

// WRONG - \\U not recognized:
char path[] = "C:\\Users\\file.txt";

// Correct - each backslash escaped:
char path[] = "C:\\\\Users\\\\file.txt";
printf("%s\\n", path);
// Output: C:\\Users\\file.txt

// In printf - same rule:
printf("Path: C:\\\\Users\\\\Desktop\\\\file.txt\\n");
// Output: Path: C:\\Users\\Desktop\\file.txt

// Mixed with other escapes:
printf("File: C:\\\\data.txt\\n");
printf("Line 1\\n");
printf("Line 2\\n");

// Important sequences:
\\t    = tab (allowed)
\\n    = newline (allowed)
\\\\    = backslash (allowed)
\\U    = NOT valid escape (U not recognized)
\\d    = NOT valid escape (d not recognized)

// Safe rule: If you want ONE backslash, use TWO`
    },

    {
      trick: 'Use \\" to include quotes inside strings',
      description: 'Escaped quotes allow quotes in output',
      example: `// Without escaping - ERROR:
printf("He said "Hello"");  // Breaks the string!

// With escaping:
printf("He said \\"Hello\\"\\n");
// Output: He said "Hello"

// Single vs double quotes:
printf("Single: 'text'\\n");       // Single OK (no escape)
printf("Double: \\"text\\"\\n");   // Double needs escape
// Output:
// Single: 'text'
// Double: "text"

// Mixing both:
printf("Alice said: \\"Hello, World!\\\"\\n");
// Output: Alice said: "Hello, World!"

// JSON-like output:
printf("{\\"name\\": \\"Alice\\", \\"age\\": 25}\\n");
// Output: {"name": "Alice", "age": 25}

// Real example - formatted text:
printf("Review: \\"Excellent product!\\"\\n");
printf("Quote: \\"To be or not to be\\"\\n");`
    },

    {
      trick: 'Use \\r (carriage return) for progress indicators',
      description: 'Overwrites current line instead of creating new',
      example: `// Simple progress without \\r:
for (int i = 0; i <= 5; i++) {
    printf("Progress: %d/5\\n", i);
}
// Output creates 6 lines

// With \\r - overwrites same line:
for (int i = 0; i <= 5; i++) {
    printf("Progress: %d/5\\r", i);
    fflush(stdout);  // Important!
}
// Output overwrites on same line

// Why fflush() needed:
// Without it, output might buffer
// fflush(stdout) forces immediate output

// Progress bar example:
#include <stdio.h>
#include <unistd.h>  // For sleep

int main() {
    printf("Progress: ");
    for (int i = 0; i <= 100; i += 10) {
        printf("\\r%d%%", i);
        fflush(stdout);
        sleep(1);  // Wait 1 second
    }
    printf("\\n");  // Final newline
    printf("Done!\\n");
    return 0;
}

// Real use: Download progress
printf("Downloading... %d of %d bytes\\r", current, total);`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic Escape Sequences',
      code: `#include <stdio.h>

int main() {
    printf("=== Basic Escape Sequences ===\\n\\n");
    
    // Newline
    printf("Line 1\\n");
    printf("Line 2\\n");
    printf("Line 3\\n\\n");
    
    // Tab spacing
    printf("Item\\tPrice\\tQty\\n");
    printf("Apple\\t$0.50\\t12\\n");
    printf("Banana\\t$0.30\\t8\\n");
    printf("Orange\\t$0.75\\t15\\n\\n");
    
    // Backslash and quotes
    printf("Path: C:\\\\Users\\\\file.txt\\n");
    printf("Quote: \\"Hello World\\"\\n");
    printf("Backslash: \\\\\\n");
    printf("Single quote: 'text'\\n\\n");
    
    // Mixed escapes
    printf("Newsletter\\n");
    printf("=========\\n\\n");
    printf("Title\\tDescription\\n");
    printf("Item 1\\tDetails here\\n");
    printf("Item 2\\tMore info\\n");
    
    return 0;
}`,
      explanation: [
        'Shows newline for line breaks',
        'Shows tab for column formatting',
        'Shows escaping backslashes and quotes',
        'Real-world formatted output'
      ],
      output: `=== Basic Escape Sequences ===

Line 1
Line 2
Line 3

Item    Price   Qty
Apple   $0.50   12
Banana  $0.30   8
Orange  $0.75   15

Path: C:\\Users\\file.txt
Quote: "Hello World"
Backslash: \\
Single quote: 'text'

Newsletter
=========

Title           Description
Item 1          Details here
Item 2          More info`
    },

    {
      example: 'Example 2: Formatted Tables with Escapes',
      code: `#include <stdio.h>

int main() {
    printf("=== Student Scores ===\\n\\n");
    
    // Header
    printf("Name\\t\\tMath\\tEnglish\\tScience\\n");
    printf("===========================================\\n");
    
    // Data
    printf("Alice\\t\\t95\\t88\\t92\\n");
    printf("Bob\\t\\t82\\t90\\t87\\n");
    printf("Charlie\\t\\t78\\t82\\t85\\n");
    printf("Diana\\t\\t91\\t93\\t89\\n");
    printf("===========================================\\n\\n");
    
    // Summary
    printf("Report Generated\\n");
    printf("Section: \\"Mid-term Results\\"\\n");
    printf("Path: C:\\\\Results\\\\Midterm.txt\\n");
    
    return 0;
}`,
      explanation: [
        'Shows table formatting with tabs',
        'Shows header and separator',
        'Shows quoted titles and paths'
      ],
      output: `=== Student Scores ===

Name            Math    English Science
===========================================
Alice           95      88      92
Bob             82      90      87
Charlie         78      82      85
Diana           91      93      89
===========================================

Report Generated
Section: "Mid-term Results"
Path: C:\\Results\\Midterm.txt`
    },

    {
      example: 'Example 3: Menu with Tabs and Alignment',
      code: `#include <stdio.h>

int main() {
    printf("=== STORE MENU ===\\n\\n");
    
    // Menu items with tabs
    printf("Item\\tPrice\\tDescription\\n");
    printf("----\\t-----\\t-----------\\n");
    printf("Coffee\\t$2.50\\tHot or cold\\n");
    printf("Tea\\t$2.00\\tVariety of flavors\\n");
    printf("Juice\\t$3.00\\tFresh squeezed\\n");
    printf("Snack\\t$5.00\\tVarious options\\n\\n");
    
    // Instructions
    printf("Files:\\t\\t\\n");
    printf("\\tMenu: C:\\\\Cafe\\\\menu.txt\\n");
    printf("\\tOrders: C:\\\\Cafe\\\\orders.txt\\n\\n");
    
    // Order format
    printf("Format: \\"Item, Quantity, Price\\"\\n");
    printf("Example: \\"Coffee, 2, $5.00\\"\\n");
    
    return 0;
}`,
      explanation: [
        'Shows menu formatting',
        'Shows file path escaping',
        'Shows quoted format instructions'
      ],
      output: `=== STORE MENU ===

Item    Price   Description
----    -----   -----------
Coffee  $2.50   Hot or cold
Tea     $2.00   Variety of flavors
Juice   $3.00   Fresh squeezed
Snack   $5.00   Various options

Files:

    Menu: C:\\Cafe\\menu.txt
    Orders: C:\\Cafe\\orders.txt

Format: "Item, Quantity, Price"
Example: "Coffee, 2, $5.00"`
    },

    {
      example: 'Example 4: Text Art and Formatting',
      code: `#include <stdio.h>

int main() {
    printf("=== Formatted Display ===\\n\\n");
    
    // Simple box
    printf("\\n");
    printf("*****\\n");
    printf("*   *\\n");
    printf("*   *\\n");
    printf("*****\\n\\n");
    
    // Indented list
    printf("Menu:\\n");
    printf("  1. View\\n");
    printf("  2. Edit\\n");
    printf("    a. Create\\n");
    printf("    b. Modify\\n");
    printf("  3. Delete\\n\\n");
    
    // Certificate-like format
    printf("============================\\n");
    printf("     CERTIFICATE\\n");
    printf("============================\\n\\n");
    printf("Name: Alice Johnson\\n");
    printf("Achievement: \\"Best Programmer\\"\\n");
    printf("Date: 2026-03-01\\n\\n");
    printf("============================\\n");
    
    return 0;
}`,
      explanation: [
        'Shows simple box drawing',
        'Shows indentation with tabs',
        'Shows formatted certificate layout'
      ],
      output: `=== Formatted Display ===


*****
*   *
*   *
*****

Menu:
  1. View
  2. Edit
    a. Create
    b. Modify
  3. Delete

============================
     CERTIFICATE
============================

Name: Alice Johnson
Achievement: "Best Programmer"
Date: 2026-03-01

============================`
    }
  ],

  realWorldApplications: `Every formatted output uses escape sequences. Log files use \\n for readability. Configuration files often have tab-separated values. Error messages use \\n to separate information. Network protocols use \\r\\n for line endings. Understanding escape sequences is fundamental to working with text - whether console output, file I/O, or string manipulation. Many bugs come from misunderstanding escape sequences - like trying to include a quote without escaping it. This knowledge transfers to nearly every programming language.`
};
