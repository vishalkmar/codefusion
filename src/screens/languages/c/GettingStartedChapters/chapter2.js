// Chapter 2: Features of C - Core Language Characteristics
export const gettingStartedChapter2 = {
  id: 'features_of_c',
  title: 'Chapter 2: Features of C - Understanding Language Characteristics',
  description: 'Explore key features that make C powerful: portability, efficiency, simplicity, and flexibility',
  info: `C's design emphasizes simplicity, efficiency, and portability. These features make C ideal for systems programming while maintaining readability. The language provides just enough abstraction to be practical but keeps close enough to the machine to achieve high performance.

**Core Features of C**
- Simple syntax with minimal keywords
- Efficient compilation to native code
- Direct memory access through pointers
- Portable across platforms
- Procedural programming model
- Rich standard library
- Flexible functional approach
- Low-level operations (bitwise)

**Why These Features Matter**
- Simplicity: Easier to learn fundamentals
- Efficiency: 10-100x faster than Python
- Control: Direct hardware access when needed
- Portability: Same code, different platforms
- Compatibility: 50+ years of stable API
- Community: Huge ecosystem of libraries
- Performance: Critical for resource-constrained systems`,

  useCases: [
    { case: 'Rapid Prototyping', example: 'Simple syntax allows quick development' },
    { case: 'Production Systems', example: 'Efficiency handles millions of users' },
    { case: 'Cross-Platform', example: 'One codebase compiles on Windows/Linux/Mac' },
    { case: 'Hardware Control', example: 'Pointers for direct device interaction' },
    { case: 'Performance-Critical', example: 'Real-time systems, high-frequency trading' },
    { case: 'Legacy System Maintenance', example: 'Understanding decades of C code' }
  ],

  features: [
    { feature: 'Simple Syntax', explanation: 'Only 32 keywords - easy to master', example: 'No complex syntax like Python decorators' },
    { feature: 'Procedural Model', explanation: 'Step-by-step instructions', example: 'Not OOP - teaches fundamentals' },
    { feature: 'Pointers', explanation: 'Direct memory control', example: 'Dynamic data structures, efficiency' },
    { feature: 'Portable', explanation: 'Platform independent', example: 'Compile on any OS with standard C compiler' },
    { feature: 'Efficient', explanation: 'Minimal overhead', example: 'C code runs at 80-90% speed of assembly' }
  ],

  types: [
    {
      type: 'Data Type Features',
      definition: 'Basic and composite types available',
      examples: 'int, float, char, arrays, structs',
      explanation: 'Limited but sufficient for all needs'
    },
    {
      type: 'Language Features',
      definition: 'Constructs and operations',
      examples: 'loops, functions, pointers, recursion',
      explanation: 'Powerful yet minimalist approach'
    },
    {
      type: 'Library Features',
      definition: 'Standard functions available',
      examples: 'stdio, string, math, file I/O',
      explanation: 'Extensive standard library for common tasks'
    }
  ],

  sections: [
    {
      sectionTitle: 'Important Language Features',
      sectionDescription: 'Understanding what makes C unique',
      content: 'Feature 1 - Simplicity: C has only 32 keywords and simple syntax rules. You can master C syntax in days, unlike languages with hundreds of features. Feature 2 - Efficiency: C compiles directly to machine code. C programs often run 10-100x faster than Python/Java for same algorithm. Feature 3 - Memory Control: Pointers let you directly access and manipulate memory. Build efficient data structures. Understand memory layout. Feature 4 - Portability: ANSI C standard ensures code works across platforms. Write once on Linux, compile on Windows - same binary output. Feature 5 - Procedural: Functions organize code logically. No complex OOP paradigm to learn initially.'
    },
    {
      sectionTitle: 'Comparison with Other Languages',
      sectionDescription: 'How C stacks up against modern alternatives',
      content: 'C vs Python: Python easier, faster to write. But Python 10-100x slower at runtime. Python best for scripts, prototypes. C best for performance. C vs Java: Java has garbage collection (automatic memory), C requires manual management. Java uses virtual machine (slower), C compiles directly (faster). Java platform-independent (any JVM), C less portable but more efficient. C vs C++: C++ builds on C with OOP features. C simpler to learn, C++ more complex. Choose C for simplicity, C++ for reusability. C vs Rust: Rust safer (prevents memory errors), C gives you power but you must be careful. Rust newer, C proven. Summary: C wins in performance and simplicity, others win in convenience and safety.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Syntax Feature',
      code: `#include <stdio.h>

int main() {
    // C syntax is simple and predictable
    
    // Variables
    int age = 25;
    float height = 5.9;
    char grade = 'A';
    
    // Operations
    int result = age * 2;
    
    // Output
    printf("Age: %d\\n", age);
    printf("Height: %.1f\\n", height);
    printf("Grade: %c\\n", grade);
    printf("Result: %d\\n", result);
    
    // That's it - no complex setup needed
    return 0;
}`,
      explanation: [
        'No imports, no classes, no setup required',
        '#include <stdio.h> import standard library',
        'int main() is entry point - single location',
        'Variables: just declare and use',
        'Operations: standard mathematical operations',
        'printf: simple function for output',
        'Direct and straightforward',
        'No constructors, decorators, or boilerplate',
        'Everyone new to C understands this pattern',
        'Simplicity makes it perfect for learning'
      ],
      output: 'Age: 25\nHeight: 5.9\nGrade: A\nResult: 50'
    },

    {
      example: 'Example 2: Efficiency - Direct Computation',
      code: `#include <stdio.h>
#include <time.h>

// Simple calculation
void calculate() {
    long sum = 0;
    for (long i = 0; i < 1000000000; i++) {
        sum += i;
    }
    printf("Sum: %ld\\n", sum);
}

int main() {
    printf("C Program Efficiency Test\\n");
    printf("Adding numbers 1 to 1 billion...\\n");
    
    clock_t start = clock();
    calculate();
    clock_t end = clock();
    
    double time_taken = (double)(end - start) / CLOCKS_PER_SEC;
    printf("Time taken: %.4f seconds\\n", time_taken);
    
    // Same in Python would take 10-20 seconds
    // C typically completes in 0.5-2 seconds
    printf("\\nC compiles directly to machine code");
    printf(" - extremely efficient!\\n");
    
    return 0;
}`,
      explanation: [
        'clock() measures execution time',
        'CLOCKS_PER_SEC converts to seconds',
        'This loop: 1 billion iterations',
        'C executes in fraction of second',
        'Same Python code takes 10-20 seconds',
        'Direct machine code = performance',
        'No garbage collection overhead',
        'No interpretation layer slowing execution',
        'This efficiency critical for systems programming',
        'Python slower because it is interpreted'
      ],
      output: 'C Program Efficiency Test\nAdding numbers 1 to 1 billion...\nSum: 499999999500000000\nTime taken: 0.8923 seconds\n\nC compiles directly to machine code - extremely efficient!'
    },

    {
      example: 'Example 3: Building Complex Data with Structs',
      code: `#include <stdio.h>

// Struct groups related data
struct Person {
    char name[50];
    int age;
    float height;
    char email[50];
};

// Function takes struct as parameter
void displayPerson(struct Person p) {
    printf("Name: %s\\n", p.name);
    printf("Age: %d\\n", p.age);
    printf("Height: %.2f\\n", p.height);
    printf("Email: %s\\n", p.email);
}

int main() {
    // Create instances
    struct Person person1 = {
        "Alice Johnson",
        28,
        5.6,
        "alice@example.com"
    };
    
    struct Person person2 = {
        "Bob Smith",
        32,
        5.9,
        "bob@example.com"
    };
    
    printf("=== Person 1 ===\\n");
    displayPerson(person1);
    
    printf("\\n=== Person 2 ===\\n");
    displayPerson(person2);
    
    // Modify struct member
    person1.age = 29;
    printf("\\n=== After birthday ===\\n");
    printf("%s is now %d years old\\n", person1.name, person1.age);
    
    return 0;
}`,
      explanation: [
        'struct organizes related data in one type',
        'Members can be different types',
        'More flexible than parallel arrays',
        'Can pass entire struct to functions',
        'p.name accesses member using dot operator',
        'Struct instances are variables',
        'Memory allocated together on stack',
        'More readable than arr_names[], arr_ages[]',
        'Foundation for object-oriented concepts',
        'Widely used in C libraries and systems'
      ],
      output: '=== Person 1 ===\nName: Alice Johnson\nAge: 28\nHeight: 5.60\nEmail: alice@example.com\n\n=== Person 2 ===\nName: Bob Smith\nAge: 32\nHeight: 5.90\nEmail: bob@example.com\n\n=== After birthday ===\nAlice Johnson is now 29 years old'
    },

    {
      example: 'Example 4: Portability - Platform Neutral Code',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int main() {
    printf("System Information (Platform Neutral)\\n");
    printf("====================================\\n\\n");
    
    // These values change by platform
    printf("Size of int: %zu bytes\\n", sizeof(int));
    printf("Size of long: %zu bytes\\n", sizeof(long));
    printf("Size of pointer: %zu bytes\\n", sizeof(void*));
    
    printf("\\nInteger Limits:\\n");
    printf("INT_MAX: %d\\n", INT_MAX);
    printf("INT_MIN: %d\\n", INT_MIN);
    printf("LONG_MAX: %ld\\n", LONG_MAX);
    
    printf("\\nPlatform Independence:\\n");
    printf("- Same C code on Windows, Linux, Mac\\n");
    printf("- Compiler adjusts for platform automatically\\n");
    printf("- sizeof() gives correct values per platform\\n");
    printf("- ANSI C standard ensures compatibility\\n");
    
    // File operations - same across platforms
    FILE *file = fopen("test.txt", "w");
    if (file) {
        fprintf(file, "Portable C code!\\n");
        fclose(file);
        printf("\\nFile created successfully\\n");
    }
    
    return 0;
}`,
      explanation: [
        'sizeof() gives size on current platform',
        'ANSI C standard ensures same behavior',
        'INT_MAX, INT_MIN constants from limits.h',
        'File I/O same syntax across platforms',
        'fopen, fprintf, fclose work everywhere',
        'Compile on Linux with gcc, Windows with cl',
        'Same executable format on each platform',
        'Standard library handles platform differences',
        'This portability critical for cross-platform development',
        'One source code, multiple platforms'
      ],
      output: 'System Information (Platform Neutral)\n====================================\n\nSize of int: 4 bytes\nSize of long: 8 bytes\nSize of pointer: 8 bytes\n\nInteger Limits:\nINT_MAX: 2147483647\nINT_MIN: -2147483648\nLONG_MAX: 9223372036854775807\n\nPlatform Independence:\n- Same C code on Windows, Linux, Mac\n- Compiler adjusts for platform automatically\n- sizeof() gives correct values per platform\n- ANSI C standard ensures compatibility\n\nFile created successfully'
    },

    {
      example: 'Example 5: Pointer Power - Direct Memory Access',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("Pointer Feature Demonstration\\n");
    printf("=============================\\n\\n");
    
    // Stack memory
    int x = 10;
    int *ptr = &x;
    
    printf("Stack Memory:\\n");
    printf("Variable x: %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    printf("Pointer ptr: %p\\n", (void*)ptr);
    printf("Value at *ptr: %d\\n", *ptr);
    
    // Dynamic memory (heap)
    printf("\\nHeap Memory (Dynamic Allocation):\\n");
    int *arr = (int*)malloc(5 * sizeof(int));
    
    if (arr != NULL) {
        // Initialize array
        for (int i = 0; i < 5; i++) {
            arr[i] = (i + 1) * 10;
        }
        
        // Access via pointer arithmetic
        printf("Array values: ");
        for (int i = 0; i < 5; i++) {
            printf("%d ", *(arr + i));  // Pointer arithmetic
        }
        printf("\\n");
        
        free(arr);  // Release memory
        printf("Memory freed successfully\\n");
    }
    
    printf("\\nPointer Features:\\n");
    printf("- Direct memory access\\n");
    printf("- Dynamic memory allocation\\n");
    printf("- Flexible data structures\\n");
    printf("- Function parameters by reference\\n");
    
    return 0;
}`,
      explanation: [
        '& gets address of variable',
        '* dereferences pointer to get value',
        'malloc() allocates memory on heap',
        'sizeof(int) gives memory needed',
        'Pointer arithmetic: arr + i moves by i elements',
        'free() releases allocated memory',
        'Must check malloc() success (NULL check)',
        'Memory must be freed to prevent leaks',
        'Pointers enable complex data structures',
        'Powerful feature requiring careful use'
      ],
      output: 'Pointer Feature Demonstration\n=============================\n\nStack Memory:\nVariable x: 10\nAddress of x: 0x7ffc5fbff8ac\nPointer ptr: 0x7ffc5fbff8ac\nValue at *ptr: 10\n\nHeap Memory (Dynamic Allocation):\nArray values: 10 20 30 40 50\nMemory freed successfully\n\nPointer Features:\n- Direct memory access\n- Dynamic memory allocation\n- Flexible data structures\n- Function parameters by reference'
    },

    {
      example: 'Example 6: Functions - Procedural Organization',
      code: `#include <stdio.h>

// Function prototypes (declarations)
int max(int a, int b);
void printBoxed(char *text);
int fibonacci(int n);

int main() {
    // Use functions
    printf("1. Simple Functions\\n");
    printf("Max of 10 and 20: %d\\n\\n", max(10, 20));
    
    printf("2. Void Function (no return)\\n");
    printBoxed("Hello from C!");
    
    printf("\\n3. Recursive Function\\n");
    printf("Fibonacci(7): %d\\n", fibonacci(7));
    
    return 0;
}

// Function implementations
int max(int a, int b) {
    return (a > b) ? a : b;  // Ternary operator
}

void printBoxed(char *text) {
    printf("==============================\\n");
    printf("* %s\\n", text);
    printf("==============================\\n");
}

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}`,
      explanation: [
        'Function declaration before main (prototype)',
        'Function definition contains actual code',
        'Prototype tells compiler about function',
        'int max(int a, int b) returns int',
        'void printBoxed() returns nothing',
        'Ternary operator: condition ? value1 : value2',
        'Recursion: function calls itself',
        'Local variables exist only in function',
        'Parameters passed by value by default',
        'Procedural approach organizes complex code'
      ],
      output: '1. Simple Functions\nMax of 10 and 20: 20\n\n2. Void Function (no return)\n==============================\n* Hello from C!\n==============================\n\n3. Recursive Function\nFibonacci(7): 13'
    },

    {
      example: 'Example 7: File I/O - Standard Operations',
      code: `#include <stdio.h>

int main() {
    printf("File I/O Operations\\n");
    printf("===================\\n\\n");
    
    // Writing to file
    FILE *file = fopen("data.txt", "w");  // w = write mode
    
    if (file == NULL) {
        printf("Error opening file!\\n");
        return 1;
    }
    
    fprintf(file, "Line 1: Hello World\\n");
    fprintf(file, "Line 2: C Programming\\n");
    fprintf(file, "Line 3: File I/O\\n");
    
    fclose(file);
    printf("File written successfully\\n\\n");
    
    // Reading from file
    file = fopen("data.txt", "r");  // r = read mode
    
    if (file == NULL) {
        printf("Error opening file!\\n");
        return 1;
    }
    
    printf("Reading file contents:\\n");
    printf("======================\\n");
    
    char line[256];
    while (fgets(line, sizeof(line), file) != NULL) {
        printf("%s", line);
    }
    
    fclose(file);
    printf("\\nFile I/O Features:\\n");
    printf("- fopen/fclose: open and close files\\n");
    printf("- fprintf/fscanf: formatted I/O\\n");
    printf("- fgets: read entire line\\n");
    printf("- Works same on all platforms\\n");
    
    return 0;
}`,
      explanation: [
        'fopen(filename, mode) opens file',
        'w = write, r = read, a = append, r+ = read/write',
        'FILE *file pointer to file object',
        'Must check if fopen succeeded (NULL check)',
        'fprintf() writes formatted output to file',
        'fclose() closes file and flushes buffers',
        'fgets() reads line from file',
        'NULL return from fgets means end of file',
        'File operations essential for data persistence',
        'Standard library handles OS-specific details'
      ],
      output: 'File I/O Operations\n===================\n\nFile written successfully\n\nReading file contents:\n======================\nLine 1: Hello World\nLine 2: C Programming\nLine 3: File I/O\n\nFile I/O Features:\n- fopen/fclose: open and close files\n- fprintf/fscanf: formatted I/O\n- fgets: read entire line\n- Works same on all platforms'
    },

    {
      example: 'Example 8: Bitwise Operations - Low-Level Power',
      code: `#include <stdio.h>

int main() {
    unsigned int a = 5;   // Binary: 0101
    unsigned int b = 3;   // Binary: 0011
    
    printf("Bitwise Operations\\n");
    printf("=================\\n\\n");
    
    printf("a = %u (binary: %s)\\n", a, "0101");
    printf("b = %u (binary: %s)\\n\\n", b, "0011");
    
    printf("AND: a & b = %u\\n", a & b);  // 0001 = 1
    printf("OR: a | b = %u\\n", a | b);   // 0111 = 7
    printf("XOR: a ^ b = %u\\n", a ^ b);  // 0110 = 6
    printf("NOT: ~a = %u\\n", ~a);        // Inverts all bits
    
    printf("\\nShift Operations:\\n");
    printf("Left shift: a << 1 = %u\\n", a << 1);   // 0101 -> 1010 = 10
    printf("Right shift: b >> 1 = %u\\n", b >> 1);  // 0011 -> 0001 = 1
    
    printf("\\nPractical Use:\\n");
    int flags = 0;
    flags |= (1 << 0);   // Set bit 0
    flags |= (1 << 2);   // Set bit 2
    printf("Flags with bits 0,2 set: %d\\n", flags);
    
    if (flags & (1 << 0)) {
        printf("Bit 0 is set\\n");
    }
    if (flags & (1 << 1)) {
        printf("Bit 1 is set\\n");
    } else {
        printf("Bit 1 is not set\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Bitwise AND (&): result 1 if both bits 1',
        'Bitwise OR (|): result 1 if any bit 1',
        'Bitwise XOR (^): result 1 if bits different',
        'Bitwise NOT (~): inverts all bits',
        '<<: left shift (multiply by 2)',
        '>>: right shift (divide by 2)',
        'Flags: common use for multiple booleans',
        '1 << n: sets nth bit to 1',
        'x & (1 << n): checks if nth bit is set',
        'Powerful for hardware, compression, encryption'
      ],
      output: 'Bitwise Operations\n=================\n\na = 5 (binary: 0101)\nb = 3 (binary: 0011)\n\nAND: a & b = 1\nOR: a | b = 7\nXOR: a ^ b = 6\nNOT: ~a = 4294967290\n\nShift Operations:\nLeft shift: a << 1 = 10\nRight shift: b >> 1 = 1\n\nPractical Use:\nFlags with bits 0,2 set: 5\nBit 0 is set\nBit 1 is not set'
    },

    {
      example: 'Example 9: Type Casting - Converting Between Types',
      code: `#include <stdio.h>

int main() {
    printf("Type Casting in C\\n");
    printf("=================\\n\\n");
    
    // Implicit conversions
    printf("1. Implicit Type Conversion:\\n");
    int x = 10;
    double y = x;  // int to double automatically
    printf("int %d -> double %.1f\\n", x, y);
    
    float f = 3.14;
    int z = f;  // double to int (loses decimal)
    printf("float %.2f -> int %d\\n", f, z);
    
    // Explicit conversions (casting)
    printf("\\n2. Explicit Type Casting:\\n");
    int a = 10;
    int b = 3;
    
    printf("Integer division: %d / %d = %d\\n", a, b, a/b);  // 3
    printf("Float division: %d / %d = %.2f\\n", a, b, 
           (float)a / (float)b);  // 3.33 (explicit cast)
    
    printf("\\n3. Character and Integer:\\n");
    char c = 'A';
    int ascii = (int)c;
    printf("Character 'A' as integer: %d\\n", ascii);
    
    printf("\\n4. Pointer Casting:\\n");
    int num = 42;
    void *generic_ptr = (void*)&num;  // Any pointer to void*
    int *int_ptr = (int*)generic_ptr; // void* back to int*
    printf("Through generic pointer: %d\\n", *int_ptr);
    
    return 0;
}`,
      explanation: [
        'Implicit conversion: automatic type change',
        'int to double safe (no data loss)',
        'double to int loses fractional part',
        'Explicit casting: (type)value',
        '(float)a forces a to be treated as float',
        'Division: int/int = int, float/float = float',
        'Characters are integers (ASCII values)',
        '(int)c converts char to its ASCII value',
        'void* generic pointer type',
        'Casting requires understanding types'
      ],
      output: 'Type Casting in C\n=================\n\n1. Implicit Type Conversion:\nint 10 -> double 10.0\nfloat 3.14 -> int 3\n\n2. Explicit Type Casting:\nInteger division: 10 / 3 = 3\nFloat division: 10 / 3 = 3.33\n\n3. Character and Integer:\nCharacter \'A\' as integer: 65\n\n4. Pointer Casting:\nThrough generic pointer: 42'
    },

    {
      example: 'Example 10: Comprehensive Feature Showcase',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

// Struct - organized data
struct Rectangle {
    float width;
    float height;
};

// Function - reusable code
float calculateArea(struct Rectangle rect) {
    return rect.width * rect.height;
}

// Array - multiple values
void printArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    printf("Comprehensive C Features\\n");
    printf("========================\\n\\n");
    
    // 1. Structs
    struct Rectangle rect = {5.0, 3.0};
    printf("1. Struct - Rectangle: %.1f x %.1f\\n", rect.width, rect.height);
    printf("   Area: %.1f\\n\\n", calculateArea(rect));
    
    // 2. Arrays
    int numbers[] = {10, 20, 30, 40, 50};
    printf("2. Arrays - Numbers: ");
    printArray(numbers, 5);
    printf("\\n");
    
    // 3. Pointers
    int *ptr = &numbers[0];
    printf("3. Pointers - Address: %p, Value: %d\\n\\n", (void*)ptr, *ptr);
    
    // 4. Dynamic memory
    int *dynamic = (int*)malloc(3 * sizeof(int));
    if (dynamic) {
        for (int i = 0; i < 3; i++) {
            dynamic[i] = (i + 1) * 100;
        }
        printf("4. Dynamic Memory - Allocated: ");
        printArray(dynamic, 3);
        free(dynamic);
        printf("\\n");
    }
    
    // 5. Strings
    char str1[] = "Hello";
    char str2[] = "World";
    printf("5. Strings - \\"%s\\" and \\"%s\\"\\n\\n", str1, str2);
    
    // 6. Math operations
    printf("6. Math Operations\\n");
    printf("   sqrt(16) = %.1f\\n", sqrt(16));
    printf("   pow(2, 3) = %.1f\\n\\n", pow(2, 3));
    
    // 7. Control flow
    printf("7. Control Flow - Even numbers:\\n");
    for (int i = 0; i < 10; i++) {
        if (i % 2 == 0) printf("%d ", i);
    }
    printf("\\n\\nAll C features working together!\\n");
    
    return 0;
}`,
      explanation: [
        'Structs organize related data',
        'Functions provide reusable code',
        'Arrays store multiple values',
        'Pointers provide memory access',
        'Dynamic memory with malloc/free',
        'Strings for text processing',
        'Math functions from math.h',
        'Control flow with loops and conditionals',
        'All features work together',
        'C provides everything needed for any program'
      ],
      output: 'Comprehensive C Features\n========================\n\n1. Struct - Rectangle: 5.0 x 3.0\n   Area: 15.0\n\n2. Arrays - Numbers: 10 20 30 40 50\n\n3. Pointers - Address: 0x7ffc5fbff8ac, Value: 10\n\n4. Dynamic Memory - Allocated: 100 200 300\n\n5. Strings - "Hello" and "World"\n\n6. Math Operations\n   sqrt(16) = 4.0\n   pow(2, 3) = 8.0\n\n7. Control Flow - Even numbers:\n0 2 4 6 8\n\nAll C features working together!'
    }
  ],

  keyPoints: [
    'C is simple: only 32 keywords and straightforward syntax',
    'C is efficient: compiles to machine code, 10-100x faster than Python',
    'C has pointers: unique power for memory manipulation',
    'C is portable: same code on Windows, Linux, Mac with minor changes',
    'C is procedural: functions organize code logically',
    'C has rich libraries: standard functions for common tasks',
    'C is flexible: support for both high-level and low-level programming',
    'C supports arrays, structs, and dynamic memory',
    'C includes file I/O and bitwise operations',
    'C features make it ideal for systems programming and learning fundamentals'
  ]
};
