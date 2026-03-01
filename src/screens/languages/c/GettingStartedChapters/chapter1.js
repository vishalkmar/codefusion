// Chapter 1: What is C? - History, Purpose, and Relevance
export const gettingStartedChapter1 = {
  id: 'what_is_c',
  title: 'Chapter 1: What is C? - History, Purpose, and Relevance Today',
  description: 'Understand C language history, purpose, why it matters, and its role in modern computing',
  info: `C is a general-purpose, procedural programming language created by Dennis Ritchie in 1972 at Bell Labs. It is one of the most influential programming languages ever created. C is a low-level language that provides direct memory manipulation through pointers, making it extremely efficient and powerful for system-level programming. Despite being 50+ years old, C remains widely used in operating systems (Linux, Unix, Windows kernels), embedded systems, databases, compilers, and game engines. C teaches fundamental programming concepts like variables, control flow, functions, arrays, pointers, and dynamic memory management. Learning C gives you deep understanding of how computers work at a fundamental level.

**Historical Timeline of C**
- 1972: Dennis Ritchie creates C at Bell Labs
- 1978: First C book published (K&R C)
- 1989: ANSI C standard established (C89/C90)
- 1999: C99 standard with new features
- 2011: C11 standard with threading support
- 2017: C17 standard released
- 2023: C23 standard in development

**Why C Matters Today**
- Linux kernel (18+ million lines of C)
- Android core (ART runtime, system libraries)
- Databases (SQLite, MySQL, PostgreSQL)
- Embedded systems (IoT, microcontrollers)
- Video games (Godot, game engines)
- Compilers (GCC, LLVM)`,

  useCases: [
    { case: 'Operating System Development', example: 'Linux kernel, Windows NT kernel, macOS - all written in C' },
    { case: 'Embedded Systems', example: 'Microcontrollers in cars, IoT devices, medical devices' },
    { case: 'Database Engines', example: 'SQLite (most deployed database), MySQL, PostgreSQL' },
    { case: 'System Software', example: 'Git, compilers, file systems, device drivers' },
    { case: 'Game Development', example: 'Game engines, performance-critical graphics code' },
    { case: 'Real-time Systems', example: 'Air traffic control, medical equipment, robotics' }
  ],

  features: [
    { feature: 'Simple and Minimal', explanation: 'Only 32 keywords - easy to learn', example: 'C syntax is straightforward and predictable' },
    { feature: 'Efficient Execution', explanation: 'Compiles to machine code with minimal overhead', example: 'C programs run nearly as fast as assembly' },
    { feature: 'Direct Memory Access', explanation: 'Pointers give you control over memory', example: 'Build complex data structures efficiently' },
    { feature: 'Portable', explanation: 'Write once, compile anywhere', example: 'Same C code runs on Windows, Linux, Mac' },
    { feature: 'Procedural', explanation: 'Step-by-step instructions (not OOP)', example: 'Easier to understand computer fundamentals' }
  ],

  types: [
    {
      type: 'Systems Programming',
      definition: 'Low-level code that interacts directly with hardware',
      examples: 'kernels, drivers, firmware',
      syntax: 'Uses pointers, bitwise operations, inline assembly'
    },
    {
      type: 'Application Programming',
      definition: 'High-level applications that use OS services',
      examples: 'databases, compilers, tools',
      syntax: 'Uses abstractions but maintains efficiency'
    },
    {
      type: 'Embedded Programming',
      definition: 'Code for microcontrollers and embedded devices',
      examples: 'IoT, robotics, medical devices',
      syntax: 'Memory-constrained, performance-critical'
    }
  ],

  sections: [
    {
      sectionTitle: 'Why Learn C in 2024?',
      sectionDescription: 'Practical reasons to learn C today',
      content: 'Reason 1 - Job Market: C skills are highly valued in systems, embedded, and performance-critical programming. Reason 2 - Fundamentals: Learning C teaches deep understanding of how computers work - memory, pointers, compilation. Reason 3 - Performance: C is extremely efficient, required for resource-constrained environments. Reason 4 - Existing Codebase: Billions of lines of production C code - Linux kernel, databases, compilers. Reason 5 - Foundation for Other Languages: Understanding C helps you learn C++, C#, Java better. Reason 6 - Interview Preparation: C knowledge demonstrates fundamental programming expertise. Many tech companies value C expertise.'
    },
    {
      sectionTitle: 'C vs Modern Languages',
      sectionDescription: 'How C compares to Python, Java, JavaScript',
      content: 'C vs Python: Python is easier to learn and faster to write, but C is 10-100x faster execution. Python has garbage collection (automatic memory), C requires manual management. C low-level, Python high-level. C vs Java: Java runs on JVM (slower), C compiles directly to machine code (faster). Java has automatic memory, C manual. C is lower-level. C vs JavaScript: JavaScript for web browsers, C for systems. JavaScript runs in browser, C on any platform. C much faster. Trade-off: C is harder to learn but teaches valuable fundamentals and achieves unmatched performance.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simplest C Program - Hello World',
      code: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
      explanation: [
        '#include <stdio.h> imports standard I/O library for printf',
        'int main() is entry point - program starts here',
        'printf() outputs text to console',
        '\\n is newline character - moves to next line',
        'return 0 indicates program finished successfully',
        'Semicolons (;) end each statement',
        'Curly braces {} group code blocks',
        'This program: includes library, prints message, exits'
      ],
      output: 'Hello, World!'
    },

    {
      example: 'Example 2: Variables and Data Types',
      code: `#include <stdio.h>

int main() {
    // Integer types
    int age = 25;
    short count = 100;
    long population = 8000000000;
    
    // Floating point
    float height = 5.9;
    double salary = 50000.50;
    
    // Character
    char grade = 'A';
    
    // Boolean (C99)
    _Bool isActive = 1;  // 1 = true, 0 = false
    
    printf("Age: %d\\n", age);
    printf("Height: %.1f\\n", height);
    printf("Grade: %c\\n", grade);
    printf("Salary: %.2f\\n", salary);
    
    return 0;
}`,
      explanation: [
        'int: 32-bit integer (-2 billion to +2 billion)',
        'short: 16-bit integer (smaller range, less memory)',
        'long: 64-bit integer (larger range)',
        'float: 32-bit decimal (5-6 significant digits)',
        'double: 64-bit decimal (15-17 significant digits)',
        'char: 8-bit single character (ASCII)',
        '_Bool: true/false (1 or 0)',
        '%d formats integer, %f formats float, %c formats char',
        '%.1f means 1 decimal place, %.2f means 2 decimal places',
        'Different types use different amounts of memory'
      ],
      output: 'Age: 25\nHeight: 5.9\nGrade: A\nSalary: 50000.50'
    },

    {
      example: 'Example 3: Arithmetic Operations',
      code: `#include <stdio.h>

int main() {
    int a = 10, b = 3;
    
    printf("Addition: %d + %d = %d\\n", a, b, a + b);
    printf("Subtraction: %d - %d = %d\\n", a, b, a - b);
    printf("Multiplication: %d * %d = %d\\n", a, b, a * b);
    printf("Division: %d / %d = %d\\n", a, b, a / b);
    printf("Modulo: %d %% %d = %d\\n", a, b, a % b);
    
    // Increment and Decrement
    int x = 5;
    printf("x = %d\\n", x);
    printf("x++ = %d\\n", x++);    // Post-increment
    printf("Now x = %d\\n", x);
    printf("++x = %d\\n", ++x);    // Pre-increment
    
    return 0;
}`,
      explanation: [
        '+, -, *, / basic arithmetic operations',
        '% modulo operator returns remainder (10 % 3 = 1)',
        'Integer division truncates: 10 / 3 = 3 (not 3.33)',
        'x++ post-increment: use value, then increment',
        '++x pre-increment: increment first, then use value',
        '%% in printf escapes the % character',
        'Order of operations: *, /, % before +, -',
        'Parentheses () override order of operations'
      ],
      output: 'Addition: 10 + 3 = 13\nSubtraction: 10 - 3 = 7\nMultiplication: 10 * 3 = 30\nDivision: 10 / 3 = 3\nModulo: 10 % 3 = 1\nx = 5\nx++ = 5\nNow x = 6\n++x = 7'
    },

    {
      example: 'Example 4: Control Flow - If/Else',
      code: `#include <stdio.h>

int main() {
    int score = 75;
    
    // Simple if
    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 80) {
        printf("Grade: B\\n");
    } else if (score >= 70) {
        printf("Grade: C\\n");
    } else {
        printf("Grade: F\\n");
    }
    
    // Comparison operators
    int age = 25;
    if (age >= 18) {
        printf("Adult\\n");
    }
    
    // Logical operators
    int x = 10;
    if (x > 5 && x < 20) {
        printf("x is between 5 and 20\\n");
    }
    
    if (x < 0 || x > 100) {
        printf("x is outside range\\n");
    } else {
        printf("x is in range\\n");
    }
    
    return 0;
}`,
      explanation: [
        'if (condition) executes block if true',
        'else if (condition) checks another condition',
        'else executes if all conditions false',
        '> greater than, < less than, >= greater or equal, <= less or equal',
        '== equals, != not equals',
        '&& AND operator (both must be true)',
        '|| OR operator (at least one true)',
        '! NOT operator (reverses boolean)',
        'Conditions: true (non-zero) or false (zero)',
        'Curly braces optional for single statement'
      ],
      output: 'Grade: C\nAdult\nx is between 5 and 20\nx is in range'
    },

    {
      example: 'Example 5: Loops - For, While, Do-While',
      code: `#include <stdio.h>

int main() {
    // For loop
    printf("For loop:\\n");
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\\n\\n");
    
    // While loop
    printf("While loop:\\n");
    int count = 1;
    while (count <= 5) {
        printf("%d ", count);
        count++;
    }
    printf("\\n\\n");
    
    // Do-While loop (runs at least once)
    printf("Do-While loop:\\n");
    int j = 1;
    do {
        printf("%d ", j);
        j++;
    } while (j <= 5);
    printf("\\n\\n");
    
    // Break and Continue
    printf("With break and continue:\\n");
    for (int k = 1; k <= 10; k++) {
        if (k == 3) continue;  // Skip 3
        if (k == 7) break;     // Stop at 7
        printf("%d ", k);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'for (init; condition; increment) standard loop',
        'Executes: initialize, check condition, run body, increment, repeat',
        'while (condition) loop - check before each iteration',
        'do { } while (condition) - runs at least once',
        'break exits loop immediately',
        'continue skips to next iteration',
        'int i scope is just the for loop',
        'Infinite loop: for(;;) or while(1)',
        'Loop variable can be used after for loop',
        'Nested loops: loops inside loops'
      ],
      output: 'For loop:\n1 2 3 4 5 \n\nWhile loop:\n1 2 3 4 5 \n\nDo-While loop:\n1 2 3 4 5 \n\nWith break and continue:\n1 2 4 5 6'
    },

    {
      example: 'Example 6: Arrays',
      code: `#include <stdio.h>

int main() {
    // Array declaration
    int numbers[5] = {10, 20, 30, 40, 50};
    
    printf("Array elements:\\n");
    for (int i = 0; i < 5; i++) {
        printf("numbers[%d] = %d\\n", i, numbers[i]);
    }
    
    // Array without size specified
    int arr[] = {100, 200, 300};  // Size = 3
    printf("\\nArray without explicit size:\\n");
    for (int i = 0; i < 3; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    // 2D Array
    int matrix[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    printf("\\n2D Array (matrix):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'int numbers[5] declares array of 5 integers',
        'Indices: 0, 1, 2, 3, 4 (starts at 0)',
        'Array initialization: {10, 20, 30, 40, 50}',
        'Access element: numbers[i] where i is 0-4',
        'int arr[] compiler counts elements automatically',
        'int matrix[2][3] 2D array: 2 rows, 3 columns',
        'matrix[i][j] accesses row i, column j',
        'Arrays are fixed size at compile time',
        'Arrays store multiple values of same type',
        'Array name is address of first element'
      ],
      output: 'Array elements:\nnumbers[0] = 10\nnumbers[1] = 20\nnumbers[2] = 30\nnumbers[3] = 40\nnumbers[4] = 50\n\nArray without explicit size:\n100 200 300\n\n2D Array (matrix):\n1 2 3\n4 5 6'
    },

    {
      example: 'Example 7: Functions',
      code: `#include <stdio.h>

// Function declaration (prototype)
int add(int a, int b);
void printMessage(char *msg);
int factorial(int n);

int main() {
    // Function calls
    int result = add(5, 3);
    printf("5 + 3 = %d\\n", result);
    
    // Void function (no return)
    printMessage("Hello from function!");
    
    // Recursive function
    printf("Factorial of 5 = %d\\n", factorial(5));
    
    return 0;
}

// Function definitions
int add(int a, int b) {
    return a + b;
}

void printMessage(char *msg) {
    printf("Message: %s\\n", msg);
}

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
      explanation: [
        'Function declaration (prototype) tells compiler about function before use',
        'int add(int a, int b) returns int, takes 2 int parameters',
        'void printMessage() returns nothing',
        'return statement sends value back to caller',
        'Parameters: a, b in function receive values from arguments',
        'Local variables: only exist inside function',
        'Recursive function: calls itself (factorial)',
        'Stack stores function calls and local variables',
        'Function scope: variables visible only in function',
        'Return type must match declared type'
      ],
      output: '5 + 3 = 8\nMessage: Hello from function!\nFactorial of 5 = 120'
    },

    {
      example: 'Example 8: Pointers - Introduction',
      code: `#include <stdio.h>

int main() {
    int x = 10;
    int *ptr = &x;  // ptr holds address of x
    
    printf("Value of x: %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    printf("Pointer ptr: %p\\n", (void*)ptr);
    printf("Value at address ptr: %d\\n", *ptr);
    
    // Change value through pointer
    *ptr = 20;
    printf("\\nAfter *ptr = 20:\\n");
    printf("Value of x: %d\\n", x);
    printf("Value at *ptr: %d\\n", *ptr);
    
    // Pointer to pointer
    int **pptr = &ptr;
    printf("\\nPointer to pointer:\\n");
    printf("Value at **pptr: %d\\n", **pptr);
    
    return 0;
}`,
      explanation: [
        '& address-of operator gets memory address',
        '* dereference operator accesses value at address',
        'int *ptr declares pointer to int',
        '&x gives address of variable x',
        '*ptr gives value stored at address ptr points to',
        'Modifying *ptr changes original variable',
        '%p format specifier prints pointer addresses',
        'int **pptr pointer to pointer (double pointer)',
        '**pptr dereferences twice (pointer to pointer)',
        'Pointers are powerful: dynamic memory, function parameters'
      ],
      output: 'Value of x: 10\nAddress of x: 0x7ffc5fbff8ac\nPointer ptr: 0x7ffc5fbff8ac\nValue at address ptr: 10\n\nAfter *ptr = 20:\nValue of x: 20\nValue at *ptr: 20\n\nPointer to pointer:\nValue at **pptr: 20'
    },

    {
      example: 'Example 9: Strings',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    // String as array of characters
    char str1[] = "Hello";
    printf("String 1: %s\\n", str1);
    printf("Length: %zu\\n", strlen(str1));
    
    // String pointer
    char *str2 = "World";
    printf("String 2: %s\\n", str2);
    
    // Character access
    printf("\\nCharacters in string 1:\\n");
    for (int i = 0; str1[i] != '\\0'; i++) {
        printf("%c ", str1[i]);
    }
    printf("\\n");
    
    // String functions
    char dest[20] = "Hello";
    strcat(dest, " World");
    printf("\\nAfter strcat: %s\\n", dest);
    
    char name[20];
    printf("\\nEnter your name: ");
    fgets(name, sizeof(name), stdin);
    printf("Hello, %s", name);
    
    return 0;
}`,
      explanation: [
        'char str1[] = "Hello" creates string array',
        'Strings end with null terminator \\0',
        'char *str2 = "World" pointer to string literal',
        'printf("%s") prints entire string',
        'strlen() returns string length (without \\0)',
        'Loop until \\0 to iterate through string',
        'strcat() joins strings',
        'fgets() safely reads user input',
        'String manipulation requires string.h',
        'Strings are crucial for text processing'
      ],
      output: 'String 1: Hello\nLength: 5\nString 2: World\n\nCharacters in string 1:\nH e l l o\n\nAfter strcat: Hello World\n\nEnter your name: John\nHello, John'
    },

    {
      example: 'Example 10: Structures',
      code: `#include <stdio.h>

// Define structure
struct Student {
    char name[50];
    int roll_no;
    float gpa;
};

int main() {
    // Create and initialize structure
    struct Student student1 = {"Alice", 101, 3.8};
    
    printf("Student Information:\\n");
    printf("Name: %s\\n", student1.name);
    printf("Roll Number: %d\\n", student1.roll_no);
    printf("GPA: %.2f\\n", student1.gpa);
    
    // Array of structures
    struct Student students[3] = {
        {"Alice", 101, 3.8},
        {"Bob", 102, 3.5},
        {"Charlie", 103, 3.9}
    };
    
    printf("\\nAll Students:\\n");
    for (int i = 0; i < 3; i++) {
        printf("%s - Roll: %d, GPA: %.2f\\n", 
               students[i].name, 
               students[i].roll_no, 
               students[i].gpa);
    }
    
    return 0;
}`,
      explanation: [
        'struct Student defines custom data type',
        'struct contains multiple members of different types',
        'struct Student student1 creates instance',
        '{ "Alice", 101, 3.8 } initializes members',
        'student1.name accesses member name',
        '. dot operator accesses member',
        'struct Student students[3] array of structures',
        'students[i].name accesses ith student name',
        'Structures organize related data',
        'Preferred over parallel arrays'
      ],
      output: 'Student Information:\nName: Alice\nRoll Number: 101\nGPA: 3.80\n\nAll Students:\nAlice - Roll: 101, GPA: 3.80\nBob - Roll: 102, GPA: 3.50\nCharlie - Roll: 103, GPA: 3.90'
    }
  ],

  keyPoints: [
    'C created 1972 by Dennis Ritchie at Bell Labs',
    'C is procedural, not object-oriented',
    'C provides direct memory access via pointers',
    'C compiles to efficient machine code',
    'C has only 32 keywords (simple language)',
    'C used in OS, embedded, databases, compilers',
    'Learning C teaches fundamental programming',
    'C is still relevant and widely used today',
    'Safe C practices essential for production code',
    'C foundation helps learn other languages'
  ]
};
