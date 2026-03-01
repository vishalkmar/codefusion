// Chapter 1: #include Directive - Including System and Local Headers

export const preprocessorChapter1 = {
  id: 'include_directive',
  title: 'Chapter 1: #include Directive - System vs Local Headers, Search Paths',
  info: `The #include directive tells the preprocessor to insert the contents of another file at that location. It's the primary mechanism for code reuse and modularization in C.

TWO FORMS OF #include:

1. #include <filename>
   - Searches in SYSTEM/STANDARD library directories
   - Usually in /usr/include (Linux), Windows\System32, etc
   - For standard C library headers (stdio.h, stdlib.h, math.h)
   - For third-party installed libraries
   - Example: #include <stdio.h>

2. #include "filename"
   - Searches in CURRENT DIRECTORY first
   - Then searches in system directories (fallback)
   - For your own header files and local project headers
   - For files you control and modify
   - Example: #include "myheader.h"

SEARCH PATH ORDER FOR #include "file":
1. Current directory (where source file is)
2. Project include directories (if configured)
3. System header directories (then like <> search)

SEARCH PATH ORDER FOR #include <file>:
1. System/compiler include directories only
2. Never looks in current directory

HEADER FILE PURPOSE:
- Declaration of functions
- Type definitions (structs, enums)
- Macro definitions
- External variable declarations
- Constants

TYPICAL HEADER (.h) STRUCTURE:
#ifndef FILENAME_H
#define FILENAME_H
// Declarations here
#endif

This prevents multiple inclusion (circular includes).

PROCESSING:
Preprocessor stage (before compilation):
  1. Find #include directive
  2. Locate the file (using appropriate search path)
  3. Read entire file content
  4. Replace #include line with file content
  5. Continue preprocessing`,

  useCases: [
    { case: 'Standard Library Functions', example: '#include <stdio.h> for printf, scanf, file operations' },
    { case: 'Math Operations', example: '#include <math.h> for sin, cos, sqrt, pow functions' },
    { case: 'Local Utility Functions', example: '#include "utils.h" for project-specific helper functions' },
    { case: 'Reusable Data Structures', example: '#include "linkedlist.h" for custom data structure implementations' },
    { case: 'Configuration Files', example: '#include "config.h" for project-wide constants and settings' },
    { case: 'Third-Party Libraries', example: '#include <sqlite3.h> for installed external library functions' }
  ],

  features: [
    { feature: 'Header Guards', example: 'Use #ifndef to prevent multiple inclusion of same header' },
    { feature: 'Angle Bracket Search', example: '#include <header> searches system directories exclusively' },
    { feature: 'Quotes Search', example: '#include "header" searches current directory first, then system' },
    { feature: 'Nested Includes', example: 'Headers can include other headers (but use guards to avoid issues)' },
    { feature: 'Escape Sequences', example: 'Use ../ to include from parent directories' },
    { feature: 'Include Paths', example: 'Compiler use -I flag to add custom include directories' }
  ],

  tricks: [
    {
      trick: 'Use header guards to prevent multiple inclusion issues',
      description: 'If a header is included multiple times, definitions get redeclared causing errors',
      example: `// math_utils.h
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int subtract(int a, int b);

#endif

// Without header guards:
// If included twice, function declarations duplicate -> ERROR
// With header guards: Second inclusion skipped by preprocessor`
    },
    {
      trick: 'Include only forward declarations in headers, implementation in .c files',
      description: 'Headers should declare what is available, .c files provide actual implementation',
      example: `// mylib.h (header - declarations only)
int calculate(int x, int y);
void process(char *data);

// mylib.c (implementation)
int calculate(int x, int y) {
    return x * y;  // Implementation here
}

void process(char *data) {
    printf("Processing: %s\\n", data);
}`
    },
    {
      trick: '#include "header.h" looks in CURRENT directory first, system second',
      description: 'If you have local version of system header, local wins. Can shadow system headers.',
      example: `// Project structure:
project/
  ├── stdio.h (local version)
  ├── main.c
  └── utils.c

// In main.c:
#include "stdio.h"  // Gets LOCAL stdio.h, not system one
#include <stdio.h>  // Still tries system first, but finds yours

// WARNING: Shadowing system headers usually BAD!`
    },
    {
      trick: 'Use -I flag to add custom include directories',
      description: 'Tell compiler where to find your headers beyond current and system dirs',
      example: `// Compile with:
gcc -I./include -I../common main.c -o program

// Now can do:
#include <myheader.h>  // Searches ./include and ../common

// Directory structure:
project/
  ├── include/
  │   └── myheader.h
  ├── main.c
  └── ../common/
      └── helpers.h`
    },
    {
      trick: 'Avoid circular includes using forward declarations',
      description: 'When file A includes B and B includes A, use forward declarations instead',
      example: `// file_a.h
#ifndef FILE_A_H
#define FILE_A_H

#include "file_b.h"  // This includes file_b.h
struct A {
    struct B *bptr;
};
#endif

// file_b.h
#ifndef FILE_B_H
#define FILE_B_H

#include "file_a.h"  // THIS CREATES CIRCULAR INCLUDE!
struct B {
    struct A *aptr;
};
#endif

// SOLUTION - Use forward declaration:
// file_a.h
#ifndef FILE_A_H
#define FILE_A_H

struct B;  // Forward declaration - just tell it struct exists
struct A {
    struct B *bptr;  // Pointer is OK with forward declaration
};
#endif

// file_b.h
#ifndef FILE_B_H
#define FILE_B_H

struct A;  // Forward declaration
struct B {
    struct A *aptr;
};
#endif`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Including Standard Library Header',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Standard Library Includes ===\\n");
    
    // stdio.h functions
    printf("Enter a number: ");
    int num;
    scanf("%d", &num);
    
    // stdlib.h functions
    int *arr = malloc(num * sizeof(int));
    if (!arr) {
        printf("Memory allocation failed\\n");
        return 1;
    }
    
    printf("Allocated %d integers\\n", num);
    free(arr);
    
    return 0;
}`,
      explanation: [
        '#include <stdio.h> - includes standard I/O header',
        '#include <stdlib.h> - includes standard library (malloc, free)',
        'These are system headers using < > brackets',
        'Functions printf, scanf, malloc, free now available'
      ],
      output: `=== Standard Library Includes ===
Enter a number: 5
Allocated 5 integers`
    },

    {
      example: 'Example 2: Including Local Header File',
      code: `// main.c
#include <stdio.h>
#include "mymath.h"  // Local header

int main() {
    printf("=== Local Header Includes ===\\n");
    
    int result = multiply(7, 8);
    printf("7 * 8 = %d\\n", result);
    
    double area = circle_area(5.0);
    printf("Circle area (r=5): %.2f\\n", area);
    
    return 0;
}

// mymath.h (local header file)
#ifndef MYMATH_H
#define MYMATH_H

int multiply(int a, int b);
double circle_area(double radius);

#endif

// mymath.c (implementation)
#include "mymath.h"
#include <math.h>

int multiply(int a, int b) {
    return a * b;
}

double circle_area(double radius) {
    return 3.14159 * radius * radius;
}`,
      explanation: [
        '#include "mymath.h" - includes local header with quotes',
        'Header guard (#ifndef, #define, #endif) prevents duplication',
        'Header declares function prototypes',
        'Implementation in .c file (note: real project would compile both .c files)'
      ],
      output: `=== Local Header Includes ===
7 * 8 = 56
Circle area (r=5): 78.54`
    },

    {
      example: 'Example 3: Header with Multiple Components',
      code: `// person.h
#ifndef PERSON_H
#define PERSON_H

// Type definitions
typedef struct {
    int id;
    char name[50];
    int age;
} Person;

// Function declarations
Person create_person(int id, const char *name, int age);
void display_person(Person p);
int get_adult_years(Person p);

#endif

// main.c
#include <stdio.h>
#include <string.h>
#include "person.h"

Person create_person(int id, const char *name, int age) {
    Person p;
    p.id = id;
    strcpy(p.name, name);
    p.age = age;
    return p;
}

void display_person(Person p) {
    printf("ID: %d, Name: %s, Age: %d\\n", p.id, p.name, p.age);
}

int get_adult_years(Person p) {
    return p.age >= 18 ? p.age - 18 : 0;
}

int main() {
    printf("=== Header with Structs and Functions ===\\n");
    
    Person p = create_person(1, "Alice", 25);
    display_person(p);
    
    printf("Adult years: %d\\n", get_adult_years(p));
    
    return 0;
}`,
      explanation: [
        'Header defines typedef struct',
        'Header declares multiple related functions',
        'All in one header for coordinated data structure',
        'Include file gives access to both type and functions'
      ],
      output: `=== Header with Structs and Functions ===
ID: 1, Name: Alice, Age: 25
Adult years: 7`
    },

    {
      example: 'Example 4: Header Guards Preventing Duplication',
      code: `// colors.h
#ifndef COLORS_H
#define COLORS_H

typedef struct {
    unsigned char r, g, b;
} Color;

Color red()   { return (Color){255, 0, 0}; }
Color green() { return (Color){0, 255, 0}; }
Color blue()  { return (Color){0, 0, 255}; }

#endif

// file1.c
#include "colors.h"
#include "colors.h"  // Included twice

// With header guards: color.h content included once
// (Second #ifndef prevents re-inclusion)

// Without header guards:
// Color struct defined twice -> ERROR
// Functions defined twice -> ERROR

int main() {
    Color c = red();
    printf("Red: RGB(%d, %d, %d)\\n", c.r, c.g, c.b);
    return 0;
}`,
      explanation: [
        '#ifndef COLORS_H - check if not already included',
        'If not included: define COLORS_H and include content',
        'If already included: skip entire file',
        'Prevents duplicate type/function definitions'
      ],
      output: `Red: RGB(255, 0, 0)`
    },

    {
      example: 'Example 5: Nested Headers (Header Including Other Headers)',
      code: `// logger.h
#ifndef LOGGER_H
#define LOGGER_H

#include <stdio.h>  // Nested include

void log_info(const char *msg);
void log_error(const char *msg);

#endif

// utils.h
#ifndef UTILS_H
#define UTILS_H

#include "logger.h"  // This file includes logger.h

void process_data(int val);

#endif

// main.c
#include "utils.h"  // Includes utils.h which includes logger.h

// logger.c implementation
#include "logger.h"

void log_info(const char *msg) {
    printf("[INFO] %s\\n", msg);
}

void log_error(const char *msg) {
    printf("[ERROR] %s\\n", msg);
}

// utils.c implementation
#include "utils.h"

void process_data(int val) {
    if (val < 0) {
        log_error("Negative value");
    } else {
        log_info("Processing complete");
    }
}

int main() {
    printf("=== Nested Headers ===\\n");
    process_data(42);
    process_data(-5);
    return 0;
}`,
      explanation: [
        'logger.h includes stdio.h (from standard library)',
        'utils.h includes logger.h (local header)',
        'main includes only utils.h, but gets both headers',
        'Header guards prevent circular dependencies'
      ],
      output: `=== Nested Headers ===
[INFO] Processing complete
[ERROR] Negative value`
    }
  ],

  realWorldApplications: `#include is fundamental to every C program. The C standard library (stdio.h, stdlib.h, math.h, string.h, time.h) becomes accessible through includes. Large projects organize code into modules - each module has a header (.h) declaring what's public and implementation (.c) providing details. Database libraries like SQLite expose functionality via headers. Graphics libraries (OpenGL, SDL) require numerous header includes. Operating system APIs provide headers for system calls. Build systems understand header dependencies for efficient recompilation. Professional projects structure code with clean header organization to manage complexity and enable code reuse across teams and projects.`
};
