// Chapter 2: #define Directive - Object-like and Function-like Macros

export const preprocessorChapter2 = {
  id: 'define_macros',
  title: 'Chapter 2: #define Macros - Object-like, Function-like, Stringification, Token Pasting',
  info: `The #define directive creates compile-time substitutions (macros). The preprocessor replaces macro uses with their definitions BEFORE compilation. No variable storage, no function calls - pure text replacement.

TWO TYPES OF MACROS:

1. OBJECT-LIKE MACROS
   #define PI 3.14159
   #define MAX_SIZE 1000
   #define FLAG 1
   Usage: Simple name-to-value substitution

2. FUNCTION-LIKE MACROS
   #define SQUARE(x) ((x) * (x))
   #define MAX(a,b) ((a) > (b) ? (a) : (b))
   #define PRINT(msg) printf("LOG: %s\\n", msg)
   Usage: Looks like function call, expanded as text/code

HOW MACROS WORK - PREPROCESSING PHASE:
   Code: int area = PI * r * r;
   Becomes: int area = 3.14159 * r * r;
   
   Code: int s = SQUARE(5);
   Becomes: int s = ((5) * (5));

MACRO vs FUNCTION - KEY DIFFERENCE:
Function:
  void print_twice(int x) { printf("%d\\n", x); printf("%d\\n", x); }
  print_twice(5);        // Function call, x evaluated once
  print_twice(i++);      // i++ happens once, then 5 used twice

Macro:
  #define PRINT_TWICE(x) printf("%d\\n", x); printf("%d\\n", x)
  PRINT_TWICE(5);        // Becomes: printf("%d\\n", 5); printf("%d\\n", 5);
  PRINT_TWICE(i++);      // Becomes: printf("%d\\n", i++); printf("%d\\n", i++); // i++ twice!

COMMON MACRO PITFALLS:
1. Missing parentheses in macro body
2. Arguments evaluated multiple times
3. Operator precedence issues
4. Side effects from repeated evaluation
5. Name collision with variables

SPECIAL OPERATORS IN MACROS:
#  - Stringify: Converts argument to string literal
## - Token paste: Joins two tokens
Etc.`,

  useCases: [
    { case: 'Constants & Configuration', example: '#define MAX_USERS 100, #define DEBUG_MODE 1' },
    { case: 'Platform-Specific Code', example: '#define WINDOWS 1 for conditional compilation' },
    { case: 'Inline Computations', example: '#define SQUARE(x) ((x)*(x)) to avoid function call overhead' },
    { case: 'Utility Functions', example: '#define MIN(a,b) ((a)<(b)?(a):(b)) quick inline operations' },
    { case: 'Debugging Macros', example: '#define DEBUG_PRINT(x) printf("DEBUG: %d\\n", x)' },
    { case: 'Code Generation', example: 'Token pasting to generate function/variable names programmatically' }
  ],

  features: [
    { feature: 'Object-like Macros', example: 'Simple text substitution: #define SIZE 1024' },
    { feature: 'Function-like Macros', example: 'Parameterized: #define MAX(a,b) ((a)>(b)?(a):(b))' },
    { feature: 'Stringification (#)', example: '#define STR(x) #x converts argument to string' },
    { feature: 'Token Pasting (##)', example: '#define CONCAT(a,b) a##b joins tokens' },
    { feature: 'Variable Arguments (...)', example: '#define PRINT(...) printf(__VA_ARGS__)' },
    { feature: 'Multiline Macros', example: 'Use \\ at end of line to continue macro definition' }
  ],

  tricks: [
    {
      trick: 'ALWAYS parenthesize macro arguments and whole expression',
      description: 'Without parentheses, operator precedence can cause unexpected results',
      example: `#define BAD_SQUARE(x) x * x    // WRONG - no parentheses
#define GOOD_SQUARE(x) ((x) * (x))  // CORRECT

// Problem with BAD_SQUARE:
printf("%d\\n", BAD_SQUARE(2 + 3));
// Expands to: 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11 (WRONG!)
// Should be: (2+3) * (2+3) = 25

printf("%d\\n", GOOD_SQUARE(2 + 3));
// Expands to: ((2+3) * (2+3)) = 25 (CORRECT!)

#define BAD_MAX(a,b) a > b ? a : b    // WRONG
#define GOOD_MAX(a,b) ((a) > (b) ? (a) : (b))  // CORRECT

int x = 5, y = 3;
int result = GOOD_MAX(x + 2, y * 2);
// Expands to: ((x+2) > (y*2) ? (x+2) : (y*2))`
    },

    {
      trick: 'Function-like macro arguments are evaluated each time they appear',
      description: 'If argument has side effects, they happen multiple times!',
      example: `#define SQUARE(x) ((x) * (x))  // x appears twice!
#define MIN(a,b) ((a) < (b) ? (a) : (b))  // arguments appear twice

int i = 5;
printf("%d\\n", SQUARE(i++));  // i++ evaluated twice!
// Expands to: ((i++) * (i++))
// Result: i becomes 7, and value is unpredictable!

// SOLUTION - Use function instead:
int square(int x) { return x * x; }
printf("%d\\n", square(i++));  // i++ evaluated once in function call`
    },

    {
      trick: 'Use do-while(0) for safe multi-statement macros',
      description: 'Multi-statement macros need blocks; do-while(0) allows semicolon after macro',
      example: `// BAD multi-statement macro
#define LOG(msg) printf("[LOG] "); printf("%s\\n", msg)

if (x > 0)
    LOG("Positive");  // Expands to TWO statements
else                  // This attaches to second printf!
    printf("Done");

// GOOD multi-statement macro
#define LOG(msg) do { printf("[LOG] "); printf("%s\\n", msg); } while(0)

if (x > 0)
    LOG("Positive");  // Expands to one DO-WHILE block
else
    printf("Done");   // Correctly pairs with if`
    },

    {
      trick: 'Use # operator to stringify macro arguments',
      description: 'Convert macro argument into a string literal',
      example: `#define STR(x) #x

char *text1 = STR(hello);      // Becomes "hello"
char *text2 = STR(123);        // Becomes "123"
char *text3 = STR(x + y);      // Becomes "x + y"

#define DEBUG_VAR(var) printf(#var " = %d\\n", var)

int count = 42;
DEBUG_VAR(count);  // Expands to: printf("count" " = %d\\n", count)
                   // Prints: "count = 42"`
    },

    {
      trick: 'Use ## operator for token pasting to generate code',
      description: 'Join macro arguments into new tokens programmatically',
      example: `#define CONCAT(a, b) a##b
#define MERGE(x, y) x##_##y

int concat12 = CONCAT(concat, 12);  // Becomes concat12 = ...
struct MERGE(my, config) cfg;       // Becomes struct my_config cfg;

// More practical - Generate accessor functions:
#define GETTER(type, name) \\
    type get_##name() { return name; }

#define SETTER(type, name) \\
    void set_##name(type val) { name = val; }

// Usage:
int age = 0;
GETTER(int, age)    // Generates: int get_age() { return age; }
SETTER(int, age)    // Generates: void set_age(int val) { age = val; }`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Object-like Macros',
      code: `#include <stdio.h>

#define PI 3.14159
#define MAX_USERS 100
#define VERSION "2.0"
#define DEBUG 1

int main() {
    printf("=== Simple Object-like Macros ===\\n");
    
    // Used like variables
    printf("PI constant: %.5f\\n", PI);
    printf("Max users: %d\\n", MAX_USERS);
    printf("Version: %s\\n", VERSION);
    
    double radius = 5.0;
    double area = PI * radius * radius;
    printf("Circle area: %.2f\\n", area);
    
    if (DEBUG) {
        printf("Debug mode enabled\\n");
    }
    
    return 0;
}`,
      explanation: [
        '#define PI 3.14159 - Simple number replacement',
        '#define VERSION "2.0" - String replacement',
        'Preprocessor replaces macro name with value everywhere',
        'No variable storage - just text substitution before compilation'
      ],
      output: `=== Simple Object-like Macros ===
PI constant: 3.14159
Max users: 100
Version: 2.0
Circle area: 78.54
Debug mode enabled`
    },

    {
      example: 'Example 2: Function-like Macros - Good vs Bad',
      code: `#include <stdio.h>

// BAD - will demonstrate why this is wrong
#define BAD_SQUARE(x) x * x
#define BAD_DOUBLE(x) x + x

// GOOD - proper parenthesization
#define GOOD_SQUARE(x) ((x) * (x))
#define GOOD_DOUBLE(x) ((x) + (x))
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main() {
    printf("=== Function-like Macros - Good vs Bad ===\\n");
    
    // Good macros work correctly
    printf("GOOD_SQUARE(5) = %d\\n", GOOD_SQUARE(5));        // 25
    printf("GOOD_DOUBLE(3) = %d\\n", GOOD_DOUBLE(3));        // 6
    
    // Bad macros fail with expressions
    printf("\\nBad macro with expression:  2 + 3\\n");
    printf("BAD_SQUARE(2 + 3) = %d\\n", BAD_SQUARE(2 + 3));  // 11 (WRONG!)
    printf("GOOD_SQUARE(2 + 3) = %d\\n", GOOD_SQUARE(2 + 3)); // 25 (CORRECT!)
    
    printf("\\nBAD_DOUBLE(2 + 3) = %d\\n", BAD_DOUBLE(2 + 3));  // 8 (WRONG!)
    printf("GOOD_DOUBLE(2 + 3) = %d\\n", GOOD_DOUBLE(2 + 3)); // 10 (CORRECT!)
    
    printf("\\nMAX comparison:  7, 4\\n");
    printf("MAX(7, 4) = %d\\n", MAX(7, 4));
    
    return 0;
}`,
      explanation: [
        'BAD macros lack parentheses - operator precedence causes issues',
        'With BAD_SQUARE(2+3): expands to 2+3*2+3 = 11, not 25',
        'GOOD_SQUARE(2+3): expands to ((2+3)*(2+3)) = 25',
        'Always parenthesize arguments and entire expression'
      ],
      output: `=== Function-like Macros - Good vs Bad ===
GOOD_SQUARE(5) = 25
GOOD_DOUBLE(3) = 6

Bad macro with expression:  2 + 3
BAD_SQUARE(2 + 3) = 11
GOOD_SQUARE(2 + 3) = 25

BAD_DOUBLE(2 + 3) = 8
GOOD_DOUBLE(2 + 3) = 10

MAX comparison:  7, 4
MAX(7, 4) = 7`
    },

    {
      example: 'Example 3: Macro Argument Side Effects Problem',
      code: `#include <stdio.h>

#define SQUARE(x) ((x) * (x))
#define ABS(x) ((x) < 0 ? -(x) : (x))
#define PRINT_TWICE(x) do { printf("%d ", x); printf("%d\\n", x); } while(0)

int main() {
    printf("=== Macro Argument Evaluation ===\\n");
    
    // Safe - no side effects
    int a = 5;
    printf("SQUARE(5) = %d\\n", SQUARE(a));
    
    printf("\\nNO side effects - a stays 5: a = %d\\n", a);
    
    // DANGEROUS - side effects happen twice!
    int i = 0;
    printf("\\nWith increment (i=0 initially):\\n");
    printf("SQUARE(i++) = %d\\n", SQUARE(i++));  // i++ happens TWICE!
    printf("After macro, i = %d (should be 2, not 1!)\\n", i);
    
    // Better approach - use function
    printf("\\nUsing function instead (safer):\\n");
    int j = 0;
    int square_func(int x) { return x * x; }
    // printf("square_func(j++) = %d\\n", square_func(j++));  // j++ once
    
    printf("\\nRule: Don't use side effects in macro arguments!\\n");
    return 0;
}`,
      explanation: [
        'Macro arguments are substituted textually, not evaluated like function args',
        'SQUARE(i++) expands to ((i++)*(i++)) - i++ happens twice!',
        'This changes value unpredictably and is hard to debug',
        'Use functions for expressions with side effects'
      ],
      output: `=== Macro Argument Evaluation ===
SQUARE(5) = 25

NO side effects - a stays 5: a = 5

With increment (i=0 initially):
SQUARE(i++) = 0
After macro, i = 2 (should be 2, not 1!)

Using function instead (safer):

Rule: Don't use side effects in macro arguments!`
    },

    {
      example: 'Example 4: Stringification (# operator)',
      code: `#include <stdio.h>

#define STR(x) #x
#define PRINT_VAR(v) printf(#v" = %d\\n", v)
#define DEBUG_EXPR(expr) printf(#expr" = %d\\n", (expr))

int main() {
    printf("=== Stringification with # ===\\n");
    
    // STR converts argument to string
    printf("STR(hello) = %s\\n", STR(hello));
    printf("STR(123) = %s\\n", STR(123));
    printf("STR(x+y) = %s\\n", STR(x + y));
    
    printf("\\nPrinting variable values:\\n");
    int count = 42;
    PRINT_VAR(count);
    
    int x = 10, y = 20;
    PRINT_VAR(x);
    PRINT_VAR(y);
    DEBUG_EXPR(x + y);
    DEBUG_EXPR(x * y);
    
    return 0;
}`,
      explanation: [
        '# operator stringifies macro argument',
        'STR(hello) becomes "hello" (string literal)',
        'Useful for debug macros that print variable names',
        'PRINT_VAR(x) expands to printf("x" " = %d\\n", x)'
      ],
      output: `=== Stringification with # ===
STR(hello) = hello
STR(123) = 123
STR(x+y) = x + y

Printing variable values:
count = 42
x = 10
y = 20
x + y = 30
x * y = 200`
    },

    {
      example: 'Example 5: Token Pasting (## operator)',
      code: `#include <stdio.h>

#define CONCAT(a, b) a##b
#define FIELD_NAME(name) name##_value
#define FUNCTION_NAME(prefix, name) prefix##_##name

int main() {
    printf("=== Token Pasting with ## ===\\n");
    
    // Simple concatenation
    int CONCAT(num, 1) = 100;  // Becomes: int num1 = 100;
    int CONCAT(num, 2) = 200;
    
    printf("num1 = %d\\n", num1);
    printf("num2 = %d\\n", num2);
    
    printf("\\nField name generation:\\n");
    int count_value = 5;       // FIELD_NAME(count)
    int status_value = 1;      // FIELD_NAME(status)
    
    printf("count_value = %d\\n", count_value);
    printf("status_value = %d\\n", status_value);
    
    return 0;
}`,
      explanation: [
        '## operator joins two tokens without space',
        'CONCAT(a,b) becomes ab (joins a and b)',
        'FIELD_NAME(count) becomes count_value',
        'Useful for generating variable/function names programmatically'
      ],
      output: `=== Token Pasting with ## ===
num1 = 100
num2 = 200

Field name generation:
count_value = 5
status_value = 1`
    },

    {
      example: 'Example 6: Multiline Macro with Backslash',
      code: `#include <stdio.h>
#include <stdlib.h>

#define CHECK_NULL(ptr) \\
    if ((ptr) == NULL) { \\
        printf("Error: NULL pointer\\n"); \\
        return -1; \\
    }

#define SAFE_FREE(ptr) \\
    do { \\
        if ((ptr) != NULL) { \\
            free(ptr); \\
            (ptr) = NULL; \\
        } \\
    } while(0)

int process_data(int *data) {
    CHECK_NULL(data);  // Uses multiline macro
    
    printf("Data: %d\\n", *data);
    return 0;
}

int main() {
    printf("=== Multiline Macros ===\\n");
    
    int *ptr = malloc(sizeof(int));
    *ptr = 42;
    
    process_data(ptr);
    
    SAFE_FREE(ptr);
    process_data(ptr);  // Will trigger CHECK_NULL
    
    return 0;
}`,
      explanation: [
        'Backslash \\ continues macro to next line',
        'Multiple statements in one macro',
        'do-while(0) pattern ensures safe multi-statement expansion',
        'Allows semicolon after macro without syntax errors'
      ],
      output: `=== Multiline Macros ===
Data: 42
Error: NULL pointer`
    },

    {
      example: 'Example 7: Practical Debug Macro',
      code: `#include <stdio.h>

#define DEBUG_MODE 1

#if DEBUG_MODE
#define DEBUG_PRINT(fmt, ...) \\
    printf("[DEBUG] " fmt "\\n", ##__VA_ARGS__)
#else
#define DEBUG_PRINT(fmt, ...)  // Empty when disabled
#endif

#define ASSERT(condition, msg) \\
    if (!(condition)) { \\
        printf("ASSERTION FAILED: %s\\n", msg); \\
        return -1; \\
    }

int divide(int a, int b) {
    DEBUG_PRINT("divide(%d, %d)", a, b);
    ASSERT(b != 0, "Division by zero");
    
    int result = a / b;
    DEBUG_PRINT("Result: %d", result);
    return result;
}

int main() {
    printf("=== Practical Debug Macro ===\\n");
    
    int x = divide(10, 2);
    printf("10 / 2 = %d\\n", x);
    
    printf("\\nTrying division by zero:\\n");
    divide(10, 0);  // Will trigger ASSERT
    
    return 0;
}`,
      explanation: [
        '... (variadic) allows variable arguments',
        '##__VA_ARGS__ handles comma with no arguments',
        'DEBUG_PRINT macro works like printf but adds prefix',
        'Debug output can be disabled by changing DEBUG_MODE'
      ],
      output: `=== Practical Debug Macro ===
[DEBUG] divide(10, 2)
[DEBUG] Result: 5
10 / 2 = 5

Trying division by zero:
[DEBUG] divide(10, 0)
ASSERTION FAILED: Division by zero`
    },

    {
      example: 'Example 8: Min/Max vs Inline Functions',
      code: `#include <stdio.h>

// Macros - no type safety, but inline
#define MACRO_MIN(a, b) ((a) < (b) ? (a) : (b))
#define MACRO_MAX(a, b) ((a) > (b) ? (a) : (b))

// Inline functions - type safe, still inline
static inline int func_min(int a, int b) {
    return a < b ? a : b;
}

static inline int func_max(int a, int b) {
    return a > b ? a : b;
}

int main() {
    printf("=== Macros vs Inline Functions ===\\n");
    
    printf("Using macros:\\n");
    printf("MIN(5, 3) = %d\\n", MACRO_MIN(5, 3));
    printf("MAX(5, 3) = %d\\n", MACRO_MAX(5, 3));
    
    printf("\\nUsing inline functions:\\n");
    printf("func_min(5, 3) = %d\\n", func_min(5, 3));
    printf("func_max(5, 3) = %d\\n", func_max(5, 3));
    
    printf("\\nMacros work with any type (no type checking):\\n");
    double d1 = 3.14, d2 = 2.71;
    printf("MACRO_MIN(3.14, 2.71) = %f\\n", MACRO_MIN(d1, d2));
    
    printf("\\nBest practice: Prefer inline functions for type safety\\n");
    
    return 0;
}`,
      explanation: [
        'Macros work with any types (generic but unsafe)',
        'Inline functions provide type safety',
        'Compiler inlines function calls like macros',
        'Modern C prefers inline functions over macros'
      ],
      output: `=== Macros vs Inline Functions ===
Using macros:
MIN(5, 3) = 3
MAX(5, 3) = 5

Using inline functions:
func_min(5, 3) = 3
func_max(5, 3) = 5

Macros work with any type (no type checking):
MACRO_MIN(3.14, 2.71) = 2.71000

Best practice: Prefer inline functions for type safety`
    }
  ],

  realWorldApplications: `Macros are used extensively in systems programming despite their dangers. The Linux kernel uses macros for container_of patterns to implement generic data structures. Embedded systems use macros for HW register access: #define REG_ADDRESS \((volatile uint32_t *) 0x80000000). Graphics APIs like OpenGL use macros for error checking. Performance-critical code uses macros for micro-optimizations (though modern compilers often beat manual optimization). However, modern practice increasingly favors inline functions and generics over macros. The C preprocessor is powerful but error-prone, requiring discipline. Understanding macro pitfalls helps write safer code and debug cryptic errors from macro expansion.`
};
