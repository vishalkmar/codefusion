// Chapter 3: Format Specifiers

export const ioChapter3 = {
  id: 'format_specifiers',
  title: 'Chapter 3: Format Specifiers - %d, %f, %c, %s and More',
  info: `Format specifiers tell printf() and scanf() HOW to interpret data.

COMMON FORMAT SPECIFIERS:

%d  - decimal integer (int)
%i  - same as %d
%u  - unsigned integer
%x  - hexadecimal (lowercase: 0-9, a-f)
%X  - hexadecimal (uppercase: 0-9, A-F)
%o  - octal (base 8)
%b  - binary (some compilers, not standard)

%f  - floating point (default 6 decimals)
%e  - scientific notation (1.23e+02)
%E  - scientific notation (uppercase)
%g  - general (shortest representation)

%c  - single character
%s  - string (array of characters)

%p  - pointer address (for debugging)
%%  - literal % character

MODIFIERS:

Size modifiers:
h   - short (short int)
l   - long (long int or double)
L   - long double

Examples:
%ld - long decimal
%lf - double floating point
%Lf - long double

Width and Precision:
%5d   - minimum 5 characters wide
%-5d  - left-aligned 5 characters
%05d  - zero-padded 5 characters
%.2f  - 2 decimal places
%8.2f - 8 characters wide, 2 decimals

MATCHING DATA TYPES:

WRONG SPECIFIER = GARBAGE OUTPUT:

int x = 42;
printf("%f", x);   // GARBAGE! x is int, not float
printf("%d", x);   // Correct

float f = 3.14;
printf("%d", f);   // GARBAGE! f is float, not int
printf("%f", f);   // Correct

char c = 'A';
printf("%d", c);   // Gets ASCII value (65) - valid
printf("%c", c);   // Gets character (A) - better

SPECIAL CASES:

Character as number:
char c = 'A';
printf("Character: %c\\n", c);   // A
printf("ASCII: %d\\n", c);       // 65

Number as character:
int ascii = 65;
printf("Character: %c\\n", ascii);  // A
printf("Number: %d\\n", ascii);     // 65

Significant digits (not just decimals):
float pi = 3.14159;
printf("%g\\n", pi);     // 3.14159 (shortest)
printf("%.3g\\n", pi);   // 3.14 (3 significant digits)

PRINTF vs SCANF SPECIFIERS:

printf("%d", 42);         // Output an integer
scanf("%d", &x);          // Input an integer

printf("%f", 3.14);       // Output a float
scanf("%f", &f);          // Input a float

printf("%s", "Hello");    // Output a string
scanf("%s", name);        // Input a string (NO &)

Most printf specifiers work in scanf too!`,

  useCases: [
    { case: 'Integer Output', example: '%d, %x, %o for different bases' },
    { case: 'Float Formatting', example: '%f, %.2f for precision' },
    { case: 'Character/String', example: '%c, %s for text' },
    { case: 'Debugging', example: '%d to see values during execution' },
    { case: 'Data Entry', example: 'scanf with proper specifiers' },
    { case: 'Type Conversion', example: 'Display int as char (ASCII)' }
  ],

  features: [
    { feature: 'Integer Specifiers', example: '%d, %i, %u, %x, %o' },
    { feature: 'Float Specifiers', example: '%f, %e, %g with precision' },
    { feature: 'Character/String', example: '%c, %s' },
    { feature: 'Size Modifiers', example: '%ld, %lf, %Lf' },
    { feature: 'Width/Precision', example: '%5d, %8.2f, %-10s' },
    { feature: 'Conversion', example: 'Display data in different formats' }
  ],

  tricks: [
    {
      trick: 'Match format specifier to data type exactly',
      description: 'Wrong specifier causes undefined behavior',
      example: `// CORRECT matches:
int x = 42;
printf("%d\\n", x);        // int with %d ✓

float pi = 3.14;
printf("%f\\n", pi);       // float with %f ✓

double d = 3.14159;
printf("%lf\\n", d);       // double with %lf ✓

char c = 'A';
printf("%c\\n", c);        // char with %c ✓

char str[] = "Hello";
printf("%s\\n", str);      // string with %s ✓

// WRONG - causes garbage:
int x = 42;
printf("%f\\n", x);        // WRONG! x is int, not float
printf("%c\\n", x);        // WRONG! x is int, not char
printf("%s\\n", x);        // WRONG! x is int, not string

// INTENTIONAL conversions (valid):
char c = 'A';
printf("Character: %c\\n", c);   // Output: A
printf("ASCII code: %d\\n", c);  // Output: 65 (valid)

int ascii = 65;
printf("Code: %d\\n", ascii);    // Output: 65
printf("Character: %c\\n", ascii); // Output: A (valid)`
    },

    {
      trick: 'Use %x and %o for debugging - see values in different bases',
      description: 'Useful for bit operations and flag checking',
      example: `// Same value in different bases:
int num = 255;

printf("Decimal: %d\\n", num);    // 255
printf("Hex: %x\\n", num);        // ff
printf("Hex upper: %X\\n", num);  // FF
printf("Octal: %o\\n", num);      // 377
printf("(All represent same value)\\n\\n");

// Useful for bit patterns:
int flags = 0x0F;  // Binary: 00001111
printf("Flags decimal: %d\\n", flags);
printf("Flags hex: 0x%X\\n", flags);
printf("Flags octal: 0%o\\n", flags);
printf("(Hex clearer for bit patterns)\\n\\n");

// File permissions example:
int perm = 0755;  // Octal notation
printf("Permission: %o\\n", perm);    // 755
printf("Permission decimal: %d\\n", perm);  // Different in decimal

// Colors in hex:
int red = 0xFF0000;
int green = 0x00FF00;
printf("Red: 0x%X\\n", red);      // 0xFF0000
printf("Green: 0x%X\\n", green);  // 0x00FF00`
    },

    {
      trick: '%g for scientific notation with automatic formatting',
      description: 'Choose between fixed and scientific notation',
      example: `// %f always fixed decimal:
float small = 0.0001234;
float big = 1234567;
float normal = 123.45;

printf("With %%f:\\n");
printf("%f\\n", small);   // 0.0001 with trailing zeros
printf("%f\\n", big);     // 1234567.0 (long!)
printf("%f\\n", normal);  // 123.45 (good)

printf("\\nWith %%e (scientific):\\n");
printf("%e\\n", small);   // 1.234000e-04
printf("%e\\n", big);     // 1.234567e+06
printf("%e\\n", normal);  // 1.234500e+02

printf("\\nWith %%g (automatic):\\n");
printf("%g\\n", small);   // 0.0001234 (switches to needed format)
printf("%g\\n", big);     // 1.23457e+06
printf("%g\\n", normal);  // 123.45

printf("\\nWith %%.3g (3 significant digits):\\n");
printf("%.3g\\n", small);   // 0.000123
printf("%.3g\\n", big);     // 1.23e+06
printf("%.3g\\n", normal);  // 123`
    },

    {
      trick: 'Use %p to debug pointer values (addresses)',
      description: 'Shows memory location for troubleshooting',
      example: `// Displaying addresses:
int x = 42;
int *ptr = &x;

printf("Variable x value: %d\\n", x);
printf("Address of x: %p\\n", &x);      // Shows address
printf("Pointer ptr value: %p\\n", ptr); // Shows same address
printf("Value ptr points to: %d\\n", *ptr);  // 42

// Array addresses:
int arr[] = {10, 20, 30};
printf("Array address: %p\\n", (void*)arr);
printf("Element 0 address: %p\\n", (void*)&arr[0]);
printf("Element 1 address: %p\\n", (void*)&arr[1]);
printf("(Notice they differ by size of int)\\n\\n");

// Debugging struct layout:
struct Point {
    int x;
    float y;
};
struct Point p = {5, 3.5};
printf("Struct address: %p\\n", (void*)&p);
printf("Field x address: %p\\n", (void*)&p.x);
printf("Field y address: %p\\n", (void*)&p.y);`
    },

    {
      trick: 'Use %% to print a literal % character',
      description: 'Single % starts format specifier, %% prints literal %',
      example: `// Printing percentages:
float percent = 85.5;
printf("Score: %.1f%%\\n", percent);    // Output: Score: 85.5%

// Discount calculation display:
float price = 100;
float discount = 10;
printf("Price: $%.2f\\n", price);
printf("Discount: %.0f%%\\n", discount);
printf("Final: $%.2f\\n", price * (1 - discount/100));

// Percentage complete:
int done = 75;
int total = 100;
printf("Progress: %d/%d = %d%%\\n", done, total, (done*100)/total);

// Important: Just % doesn't work:
// printf("50%"); // ERROR - % starts format specifier
// printf("50%%"); // Correct - prints 50%`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Integer Format Specifiers',
      code: `#include <stdio.h>

int main() {
    printf("=== Integer Format Specifiers ===\\n\\n");
    
    int num = 255;
    
    // Different bases
    printf("Number: %d\\n", num);
    printf("Hexadecimal (lower): %x\\n", num);
    printf("Hexadecimal (upper): %X\\n", num);
    printf("Octal: %o\\n", num);
    printf("(Same value in different bases)\\n\\n");
    
    // Unsigned
    unsigned int big = 4294967295;
    printf("Signed int max: %d\\n", 2147483647);
    printf("Unsigned can hold: %u\\n", big);
    printf("(Unsigned holds larger values)\\n\\n");
    
    // Width and padding
    int id = 42;
    printf("Default: %d\\n", id);
    printf("Width 5: %5d\\n", id);
    printf("Width 5 left: %-5d|\\n", id);
    printf("Width 5 zero-pad: %05d\\n", id);
    
    return 0;
}`,
      explanation: [
        'Shows different integer bases',
        'Demonstrates unsigned vs signed',
        'Shows width and padding options'
      ],
      output: `=== Integer Format Specifiers ===

Number: 255
Hexadecimal (lower): ff
Hexadecimal (upper): FF
Octal: 377
(Same value in different bases)

Signed int max: 2147483647
Unsigned can hold: 4294967295
(Unsigned holds larger values)

Default: 42
Width 5: 42
Width 5 left: 42   |
Width 5 zero-pad: 00042`
    },

    {
      example: 'Example 2: Float Format Specifiers',
      code: `#include <stdio.h>

int main() {
    printf("=== Float Format Specifiers ===\\n\\n");
    
    float pi = 3.14159;
    double precise = 3.14159265358979;
    
    // Float with different precisions
    printf("float %%f: %f\\n", pi);
    printf("float %%.2f: %.2f\\n", pi);
    printf("float %%.4f: %.4f\\n", pi);
    printf("(Precision = decimal places)\\n\\n");
    
    // Double requires %lf
    printf("double %%f: %f\\n", precise);
    printf("double %%lf: %lf\\n", precise);
    printf("double %%.10f: %.10f\\n", precise);
    printf("(Double has more storage)\\n\\n");
    
    // Scientific notation
    float big = 1234567.89;
    printf("%%f: %f\\n", big);
    printf("%%e: %e\\n", big);
    printf("%%.2e: %.2e\\n", big);
    printf("(Useful for very large/small)\\n\\n");
    
    // Width and precision
    float value = 12.5;
    printf("%10.2f\\n", value);     // Width 10, 2 decimals
    printf("%-10.2f|\\n", value);   // Left-aligned
    printf("%010.2f\\n", value);    // Zero-padded
    
    return 0;
}`,
      explanation: [
        'Shows precision for decimal places',
        'Distinguishes float and double',
        'Shows scientific notation',
        'Shows width and precision combination'
      ],
      output: `=== Float Format Specifiers ===

float %f: 3.141590
float %.2f: 3.14
float %.4f: 3.1416
(Precision = decimal places)

double %f: 3.141593
double %lf: 3.141593
double %.10f: 3.1415926536
(Double has more storage)

%f: 1234567.875000
%e: 1.234568e+06
%.2e: 1.23e+06
(Useful for very large/small)

      12.50
12.50      |
0000012.50`
    },

    {
      example: 'Example 3: Character and String Specifiers',
      code: `#include <stdio.h>

int main() {
    printf("=== Character and String Specifiers ===\\n\\n");
    
    // Character
    char ch = 'A';
    printf("Character %%c: %c\\n", ch);
    printf("ASCII value %%d: %d\\n", ch);
    printf("(Same data, different interpretation)\\n\\n");
    
    // Character from number
    int ascii = 66;  // 'B'
    printf("Number %d as char: %c\\n", ascii, (char)ascii);
    printf("Number %d as int: %d\\n", ascii, ascii);
    printf("(Typecast shows ASCII)\\n\\n");
    
    // String
    char name[] = "Alice";
    printf("String %%s: %s\\n", name);
    printf("String width %%10s: %10s\\n", name);
    printf("String left %%%-10s: %-10s|\\n", name);
    printf("String limit %%.3s: %.3s\\n", name);
    printf("(First 3 chars only)\\n\\n");
    
    // Multiple strings
    char first[] = "John";
    char last[] = "Doe";
    printf("Names: %s %s\\n", first, last);
    printf("Formatted: %-10s %-10s\\n", first, last);
    
    return 0;
}`,
      explanation: [
        'Shows character display and ASCII',
        'Shows conversion between char and int',
        'Shows string formatting and limiting'
      ],
      output: `=== Character and String Specifiers ===

Character %c: A
ASCII value %d: 65
(Same data, different interpretation)

Number 66 as char: B
Number 66 as int: 66
(Typecast shows ASCII)

String %s: Alice
String width %10s:      Alice
String left %-10s: Alice     |
String limit %.3s: Ali
(First 3 chars only)

Names: John Doe
Formatted: John       Doe`
    },

    {
      example: 'Example 4: Mixed Format Specifiers in Data Entry',
      code: `#include <stdio.h>

int main() {
    printf("=== Mixed Format Specifiers ===\\n\\n");
    
    // Read and display in different formats
    int number;
    printf("Enter a number: ");
    scanf("%d", &number);
    
    printf("\\nYou entered:\\n");
    printf("Decimal: %d\\n", number);
    printf("Hex: 0x%X\\n", number);
    printf("Octal: 0%o\\n", number);
    if (number >= 32 && number <= 126) {
        printf("As ASCII character: %c\\n", number);
    }
    printf("\\n");
    
    // Product information
    int id;
    char name[50];
    float price;
    
    printf("Enter product ID: ");
    scanf("%d", &id);
    printf("Enter product name: ");
    scanf("%49s", name);
    printf("Enter price: ");
    scanf("%f", &price);
    
    printf("\\n--- Product Details ---\\n");
    printf("ID (decimal): %d\\n", id);
    printf("ID (hex): 0x%X\\n", id);
    printf("Name: %s\\n", name);
    printf("Price: $%.2f\\n", price);
    
    return 0;
}`,
      explanation: [
        'Shows multiple format conversions',
        'Mixes input and output specifiers',
        'Real-world data entry example'
      ],
      output: `=== Mixed Format Specifiers ===

Enter a number: 65

You entered:
Decimal: 65
Hex: 0x41
Octal: 0101
As ASCII character: A

Enter product ID: 1001
Enter product name: Laptop
Enter price: 999.99

--- Product Details ---
ID (decimal): 1001
ID (hex): 0x3E9
Name: Laptop
Price: $999.99`
    }
  ],

  realWorldApplications: `Format specifiers are the bridge between human-readable output and machine representation. Every display of data uses them. Debugging requires understanding how to view values in different formats. Low-level programming uses hexadecimal heavily. Understanding format specifiers deeply means you can diagnose type mismatches and understand why output is corrupted. This knowledge transfers to many languages - nearly all have similar concepts.`
};
