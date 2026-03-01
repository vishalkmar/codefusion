// Chapter 5: Common Standard Headers - stdio.h, stdlib.h, string.h Essentials

export const preprocessorChapter5 = {
  id: 'common_headers',
  title: 'Chapter 5: Common Standard Headers - stdio.h, stdlib.h, string.h, math.h Usage Guide',
  info: `The C standard library provides headers containing essential functions. These are included in virtually every C program. Understanding what's in each header lets you write efficient, correct code.

COMMON STANDARD HEADERS:

1. stdio.h - STANDARD INPUT/OUTPUT
   int printf(const char *format, ...);      // Print formatted
   int scanf(const char *format, ...);       // Read formatted
   FILE* fopen(const char *name, const char *mode);
   int fclose(FILE *stream);
   int fprintf(FILE *stream, const char *format, ...);
   int fscanf(FILE *stream, const char *format, ...);
   int fread(void *ptr, size_t size, size_t n, FILE *stream);
   int fwrite(const void *ptr, size_t size, size_t n, FILE *stream);
   int putchar(int c);                // Print single character
   int getchar(void);                 // Read single character

2. stdlib.h - STANDARD LIBRARY
   void *malloc(size_t size);         // Allocate memory
   void *calloc(size_t n, size_t size);  // Allocate and zero
   void *realloc(void *ptr, size_t size); // Resize allocation
   void free(void *ptr);              // Deallocate
   int atoi(const char *str);         // String to integer
   long atol(const char *str);        // String to long
   double atof(const char *str);      // String to float
   void exit(int status);             // Program termination
   int rand(void);                    // Generate random
   void srand(unsigned seed);         // Seed random

3. string.h - STRING OPERATIONS
   size_t strlen(const char *str);    // String length
   char *strcpy(char *d, const char *s);  // Copy string
   char *strncpy(char *d, const char *s, size_t n);  // Copy n chars
   char *strcat(char *d, const char *s);  // Concatenate
   char *strncat(char *d, const char *s, size_t n);  // Concat n chars
   int strcmp(const char *s1, const char *s2);  // Compare strings
   int strncmp(const char *s1, const char *s2, size_t n);  // Compare n chars
   char *strchr(const char *s, int c); // Find character
   char *strstr(const char *h, const char *n); // Find substring
   void *memcpy(void *d, const void *s, size_t n); // Copy memory
   void *memset(void *s, int c, size_t n);  // Fill memory
   int memcmp(const void *s1, const void *s2, size_t n);  // Compare memory

4. math.h - MATHEMATICAL FUNCTIONS
   double sin(double x), cos(double x), tan(double x);
   double sqrt(double x);             // Square root
   double pow(double x, double y);    // Power
   double exp(double x);              // e^x
   double log(double x);              // Natural log
   double fabs(double x);             // Absolute value
   double floor(double x), ceil(double x);
   double round(double x);

5. ctype.h - CHARACTER CLASSIFICATION
   int isalpha(int c);                // Is letter?
   int isdigit(int c);                // Is digit?
   int isalnum(int c);                // Is letter/digit?
   int isspace(int c);                // Is whitespace?
   int isupper(int c), islower(int c);
   int toupper(int c), tolower(int c);

IMPORTANT NOTES:
- Always include <stdlib.h> before using malloc/free
- Always include <stdio.h> for printf/scanf
- Always include <string.h> for str* functions
- Return values matter: malloc returns NULL on failure
- File functions return error values you should check`,

  useCases: [
    { case: 'I/O Operations', example: 'printf for output, scanf for input using stdio.h' },
    { case: 'Memory Management', example: 'malloc/free for dynamic allocation from stdlib.h' },
    { case: 'String Manipulation', example: 'strcpy, strlen, strcmp from string.h' },
    { case: 'File Processing', example: 'fopen, fread, fwrite, fclose for file I/O' },
    { case: 'Math Calculations', example: 'sqrt, pow, sin, cos from math.h' },
    { case: 'Type Conversion', example: 'atoi, atof, strtol for string to number conversion' }
  ],

  features: [
    { feature: 'printf Family', example: 'printf, fprintf, sprintf for formatted output' },
    { feature: 'scanf Family', example: 'scanf, fscanf, sscanf for formatted input' },
    { feature: 'Memory Functions', example: 'malloc, calloc, realloc, free for heap management' },
    { feature: 'String Functions', example: 'strlen, strcpy, strcat, strcmp for string work' },
    { feature: 'Mathematical Functions', example: 'sqrt, pow, sin, cos, log for calculations' },
    { feature: 'Character Functions', example: 'isdigit, isalpha, tolower for char classification' }
  ],

  tricks: [
    {
      trick: 'Always check malloc return value - it can fail!',
      description: 'malloc returns NULL when memory allocation fails',
      example: `#include <stdio.h>
#include <stdlib.h>

// WRONG - doesn't check for NULL
int *arr = malloc(1000 * sizeof(int));
arr[0] = 5;  // CRASH if malloc failed!

// CORRECT - checks for failure
int *arr = malloc(1000 * sizeof(int));
if (arr == NULL) {
    printf("Memory allocation failed!\\n");
    return -1;
}
arr[0] = 5;  // Safe now

// Even better with error handling
#define SAFE_ALLOC(size) \\
    ({ \\
        void *p = malloc(size); \\
        if (!p) { printf("Alloc failed\\n"); exit(1); } \\
        p; \\
    })`
    },

    {
      trick: 'Use strncpy/strncat to prevent buffer overflow, not strcpy/strcat',
      description: 'strcpy can overflow - always use size-limited versions',
      example: `#include <string.h>

char buffer[100];

// DANGEROUS - strcpy can overflow buffer
strcpy(buffer, user_input);  // What if user_input is 1000 chars?

// SAFE - strnc copies at max 99 chars (leaving room for \\0)
strncpy(buffer, user_input, sizeof(buffer) - 1);
buffer[sizeof(buffer) - 1] = 0;  // Ensure null termination

// String concatenation
char name[50] = "Hello";

// DANGEROUS - can overflow
strcat(name, " World");  // What if name was already full?

// SAFE - strncat limits total size
strncat(name, " World", sizeof(name) - strlen(name) - 1);`
    },

    {
      trick: 'Use sizeof(array)/sizeof(array[0]) to get array length in loops',
      description: 'Safely iterate over arrays without magic numbers',
      example: `#include <stdio.h>

int numbers[] = {10, 20, 30, 40, 50};

// WRONG - magic number 5, easy to forget if update array
for (int i = 0; i < 5; i++) {
    printf("%d ", numbers[i]);
}

// BETTER - let compiler calculate length
#define ARRAY_LEN(arr) (sizeof(arr) / sizeof(arr[0]))

for (int i = 0; i < ARRAY_LEN(numbers); i++) {
    printf("%d ", numbers[i]);
}

// Note: Only works for arrays on stack, not pointers!
void print_array(int *numbers) {
    // int len = ARRAY_LEN(numbers);  // WRONG - doesn't work
    // Must pass length explicitly
}`
    },

    {
      trick: 'Use fprintf for flexible output, not printf + string building',
      description: 'fprintf lets you output to files, stderr, stdout flexibly',
      example: `#include <stdio.h>

// Logging to file
FILE *logfile = fopen("log.txt", "a");  // Append mode

fprintf(stdout, "Normal output\\n");     // Console
fprintf(stderr, "Error message\\n");     // Errors (red in terminal)
fprintf(logfile, "Log entry\\n");        // Log file

// Same format string - different destinations!
// Much better than printf with temporary strings

fclose(logfile);`
    },

    {
      trick: 'memcpy for speed, strcpy for strings - don\'t mix!',
      description: 'Different functions for different purposes',
      example: `#include <string.h>
#include <stdio.h>

// memcpy - for ANY data, doesn't care about null terminators
struct Point { int x, y; };
struct Point p1 = {10, 20};
struct Point p2;
memcpy(&p2, &p1, sizeof(struct Point));  // Copy exact bytes (8 bytes)

// strcpy - for strings, REQUIRES null terminator
char s1[] = "Hello";
char s2[10];
strcpy(s2, s1);  // Copies from s1 until '\\0' found

// DON'T mix - strcpy on non-string data will read beyond!
char buffer[4];
int number = 0x12345678;
strcpy(buffer, (char*)&number);  // WRONG - reads garbage beyond buffer!`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: stdio.h - Basic I/O',
      code: `#include <stdio.h>

int main() {
    printf("=== stdio.h Input/Output ===\\n\\n");
    
    // Character I/O
    printf("Enter a character: ");
    int ch = getchar();
    printf("You entered: ");
    putchar(ch);
    printf("\\n");
    
    // String I/O
    char name[50];
    printf("Enter your name: ");
    scanf("%s", name);  // Note: unsafe - use fgets in real code
    printf("Hello, %s!\\n", name);
    
    // Formatted output
    int age = 25;
    float height = 5.9;
    printf("Age: %d, Height: %.1f feet\\n", age, height);
    
    // Multiple values
    printf("Formatted: %d %s %.2f%%\\n", 42, "test", 3.14159);
    
    return 0;
}`,
      explanation: [
        'printf - formatted printing to stdout',
        'getchar/putchar - single character I/O',
        'scanf - formatted input (note: generally unsafe)',
        'Format specifiers: %d (int), %s (string), %f (float), %% (percent)'
      ],
      output: `=== stdio.h Input/Output ===

Enter a character: A
You entered: A
Enter your name: Alice
Hello, Alice!
Age: 25, Height: 5.9 feet
Formatted: 42 test 3.14%`
    },

    {
      example: 'Example 2: stdlib.h - Memory and Conversion',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== stdlib.h Memory & Conversion ===\\n\\n");
    
    // String to number conversion
    char str_int[] = "12345";
    char str_float[] = "3.14159";
    
    int num = atoi(str_int);
    double val = atof(str_float);
    
    printf("String \\'%s\\' as int: %d\\n", str_int, num);
    printf("String \\'%s\\' as double: %.5f\\n", str_float, val);
    
    // Dynamic memory allocation
    int size = 5;
    int *arr = malloc(size * sizeof(int));
    
    if (arr == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    // Initialize array
    for (int i = 0; i < size; i++) {
        arr[i] = (i + 1) * 10;
    }
    
    // Print array
    printf("\\nAllocated array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    // Clean up
    free(arr);
    printf("Memory freed\\n");
    
    return 0;
}`,
      explanation: [
        'atoi - convert ASCII string to integer',
        'atof - convert string to floating point',
        'malloc - allocate memory from heap',
        'Always check for NULL after malloc',
        'Must free allocated memory when done'
      ],
      output: `=== stdlib.h Memory & Conversion ===

String '12345' as int: 12345
String '3.14159' as double: 3.14159

Allocated array: 10 20 30 40 50 
Memory freed`
    },

    {
      example: 'Example 3: string.h - String Operations',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("=== string.h String Operations ===\\n\\n");
    
    // String length
    char str[] = "Hello, World!";
    printf("Length of \\'%s\\': %zu\\n", str, strlen(str));
    
    // String comparison
    char s1[] = "apple";
    char s2[] = "apple";
    char s3[] = "banana";
    
    printf("\\nComparison:\\n");
    printf("strcmp(\\'%s\\', \\'%s\\') = %d\\n", s1, s2, strcmp(s1, s2));  // 0 (equal)
    printf("strcmp(\\'%s\\', \\'%s\\') = %d\\n", s1, s3, strcmp(s1, s3));  // non-zero
    
    // String search
    char text[] = "The quick brown fox";
    char *found = strchr(text, 'q');
    if (found) {
        printf("\\nFound 'q' at: %s\\n", found);
    }
    
    char *substring = strstr(text, "brown");
    if (substring) {
        printf("Found \\'brown\\' at: %s\\n", substring);
    }
    
    // String concatenation
    char buffer[50] = "Hello";
    strncat(buffer, " World", sizeof(buffer) - strlen(buffer) - 1);
    printf("\\nConcatenated: %s\\n", buffer);
    
    // Memory operations
    char src[] = "Copy me";
    char dst[20];
    memcpy(dst, src, sizeof(src));
    printf("Memcpy result: %s\\n", dst);
    
    return 0;
}`,
      explanation: [
        'strlen - get string length (not including null terminator)',
        'strcmp - compare two strings (returns 0 if equal)',
        'strchr - find character in string',
        'strstr - find substring in string',
        'strncat - safe concatenation with size limit',
        'memcpy - copy raw bytes (works for any data type)'
      ],
      output: `=== string.h String Operations ===

Length of 'Hello, World!': 13

Comparison:
strcmp('apple', 'apple') = 0
strcmp('apple', 'banana') = -1

Found 'q' at: quick brown fox
Found 'brown' at: brown fox

Concatenated: Hello World
Memcpy result: Copy me`
    },

    {
      example: 'Example 4: math.h - Mathematical Operations',
      code: `#include <stdio.h>
#include <math.h>

int main() {
    printf("=== math.h Mathematical Functions ===\\n\\n");
    
    // Basic operations
    double x = 16.0;
    double y = 3.0;
    
    printf("sqrt(%.1f) = %.2f\\n", x, sqrt(x));
    printf("pow(%.1f, %.1f) = %.2f\\n", y, 3.0, pow(y, 3.0));
    printf("abs(-25.5) = %.1f\\n", fabs(-25.5));
    
    // Trigonometry
    double angle = M_PI / 4;  // 45 degrees in radians
    printf("\\nsin(π/4) = %.4f\\n", sin(angle));
    printf("cos(π/4) = %.4f\\n", cos(angle));
    printf("tan(π/4) = %.4f\\n", tan(angle));
    
    // Logarithms
    printf("\\nlog(100) = %.4f\\n", log10(100));
    printf("ln(2.718) = %.4f\\n", log(2.718));  // Natural log
    
    // Rounding
    double val = 3.7;
    printf("\\nfloor(%.1f) = %.0f\\n", val, floor(val));
    printf("ceil(%.1f) = %.0f\\n", val, ceil(val));
    printf("round(%.1f) = %.0f\\n", val, round(val));
    
    return 0;
}`,
      explanation: [
        'sqrt - square root',
        'pow - power (x^y)',
        'sin, cos, tan - trigonometric (angle in radians)',
        'log - natural logarithm',
        'log10 - base-10 logarithm',
        'floor, ceil, round - rounding operations',
        'M_PI - constant for pi (if available)'
      ],
      output: `=== math.h Mathematical Functions ===

sqrt(16.0) = 4.00
pow(3.0, 3.0) = 27.00
abs(-25.5) = 25.5

sin(π/4) = 0.7071
cos(π/4) = 0.7071
tan(π/4) = 1.0000

log(100) = 2.0000
ln(2.718) = 1.0000

floor(3.7) = 3
ceil(3.7) = 4
round(3.7) = 4`
    },

    {
      example: 'Example 5: ctype.h - Character Classification',
      code: `#include <stdio.h>
#include <ctype.h>

int main() {
    printf("=== ctype.h Character Classification ===\\n\\n");
    
    char ch;
    
    // Digit check
    ch = '5';
    printf("isdigit('%c') = %s\\n", ch, isdigit(ch) ? "YES" : "NO");
    
    ch = 'A';
    printf("isdigit('%c') = %s\\n", ch, isdigit(ch) ? "YES" : "NO");
    
    // Letter check
    printf("\\nisalpha('%c') = %s\\n", 'x', isalpha('x') ? "YES" : "NO");
    printf("isalpha('5') = %s\\n", isalpha('5') ? "YES" : "NO");
    
    // Case conversion
    printf("\\ntoupper('a') = '%c'\\n", toupper('a'));
    printf("tolower('Z') = '%c'\\n", tolower('Z'));
    
    // Whitespace
    printf("\\nisspace(' ') = %s\\n", isspace(' ') ? "YES" : "NO");
    printf("isspace('x') = %s\\n", isspace('x') ? "YES" : "NO");
    
    // String validation
    char str[] = "12345";
    int all_digits = 1;
    for (int i = 0; str[i]; i++) {
        if (!isdigit(str[i])) {
            all_digits = 0;
            break;
        }
    }
    printf("\\nAll chars in \\'%s\\' are digits: %s\\n", str, all_digits ? "YES" : "NO");
    
    return 0;
}`,
      explanation: [
        'isdigit - test if character is digit 0-9',
        'isalpha - test if character is letter a-z, A-Z',
        'toupper/tolower - convert case',
        'isspace - test for whitespace (space, tab, newline)',
        'Useful for input validation and parsing'
      ],
      output: `=== ctype.h Character Classification ===

isdigit('5') = YES
isdigit('A') = NO

isalpha('x') = YES
isalpha('5') = NO

toupper('a') = 'A'
tolower('Z') = 'z'

isspace(' ') = YES
isspace('x') = NO

All chars in '12345' are digits: YES`
    }
  ],

  realWorldApplications: `Standard library headers are used in virtually every C program. Web servers like Nginx use stdio.h for logging, stdlib.h for memory, and string.h extensively. Database systems use all these headers - SQLite uses stdio/stdlib for file I/O and memory management. Operating system kernels like Linux use string operations for kernel space. Parsers and compilers use ctype.h extensively for tokenization. Scientific computing relies heavily on math.h. System utilities use file operations from stdio.h. Network programming uses memory functions from stdlib.h. Text processing tools use string.h functions. The C standard library provides the foundation for all real-world C development. Knowing what's in these headers prevents reinventing the wheel and enables writing efficient, correct code. These are the tools professional C developers use daily.`
};
