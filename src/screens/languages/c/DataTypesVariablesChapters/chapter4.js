// Chapter 4: Size of Data Types
export const dataTypeChapter4 = {
  id: 'size_of_data_types',
  title: 'Chapter 4: Size of Data Types - Memory & sizeof Operator',
  description: 'Learn how much memory each data type uses and how to check sizes',
  info: `Every data type in C occupies a certain amount of memory measured in bytes. Understanding data type sizes is crucial for:
- Memory-efficient programs
- Low-level programming
- Working with hardware
- Understanding pointer arithmetic
- Optimizing code performance

The sizeof() operator returns the size of any data type or variable in bytes. This varies by:
- Compiler (GCC, Clang, MSVC)
- Platform (32-bit vs 64-bit)
- Compiler flags and optimizations

Key sizes to remember:
- char: 1 byte
- int: typically 4 bytes (can be 2 or 8)
- float: 4 bytes
- double: 8 bytes
- long: 4 or 8 bytes depending on platform`,

  useCases: [
    { case: 'Memory Calculation', example: 'Calculate total array or struct memory' },
    { case: 'Dynamic Memory', example: 'Allocate correct size with malloc' },
    { case: 'File I/O', example: 'Write/read structures to/from files' },
    { case: 'Network Programming', example: 'Send data over network with correct sizes' },
    { case: 'Hardware Interfacing', example: 'Map memory to hardware registers' },
    { case: 'Optimization', example: 'Choose efficient data types for storage' }
  ],

  features: [
    { feature: 'sizeof() Operator', explanation: 'Returns size in bytes at compile time' },
    { feature: 'Byte Alignment', explanation: 'Struct members aligned for efficiency' },
    { feature: 'Platform Dependent', explanation: 'Sizes vary by architecture' },
    { feature: 'No Runtime Cost', explanation: 'sizeof() resolved at compilation' },
    { feature: 'Works on All Types', explanation: 'Use sizeof() on any type or variable' }
  ],

  types: [
    {
      type: 'Primitive Types Sizes',
      definition: 'Basic data types and their typical sizes',
      example: 'char=1, int=4, float=4, double=8',
      use: 'Memory planning and optimization'
    },
    {
      type: 'Compound Types Sizes',
      definition: 'Arrays, structs, unions and their sizes',
      example: 'struct Point { int x; int y; }',
      use: 'Complex data structure management'
    },
    {
      type: 'Pointer Sizes',
      definition: 'Size of pointer variables',
      example: 'int* = 4 or 8 bytes depending on platform',
      use: 'Pointer manipulation and casting'
    }
  ],

  sections: [
    {
      sectionTitle: 'Standard Data Type Sizes',
      sectionDescription: 'Common sizes on most platforms',
      content: 'char: 1 byte (smallest addressable unit). short int: 2 bytes. int: 4 bytes (on 32/64-bit systems). long int: 4 or 8 bytes. long long int: 8 bytes. float: 4 bytes. double: 8 bytes. long double: 8, 12, or 16 bytes. These are typical but NOT guaranteed. Always use sizeof() for guaranteed values on your platform.'
    },
    {
      sectionTitle: 'Memory Alignment & Padding',
      sectionDescription: 'How structs use memory',
      content: 'Structs have padding for efficiency. Example: struct { char c; int i; } takes 8 bytes, not 5. char=1 byte, then 3 bytes padding, then int=4 bytes. This alignment improves memory access performance. Use #pragma pack(1) to remove padding (slower but smaller). Always check with sizeof() to know exact struct size.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic sizeof() on Primitive Types',
      code: `#include <stdio.h>

int main() {
    printf("Size of char: %zu bytes\\n", sizeof(char));
    printf("Size of short: %zu bytes\\n", sizeof(short));
    printf("Size of int: %zu bytes\\n", sizeof(int));
    printf("Size of long: %zu bytes\\n", sizeof(long));
    printf("Size of long long: %zu bytes\\n", sizeof(long long));
    printf("Size of float: %zu bytes\\n", sizeof(float));
    printf("Size of double: %zu bytes\\n", sizeof(double));
    
    return 0;
}`,
      explanation: [
        '%zu format specifier for size_t type',
        'sizeof() returns size of data type in bytes',
        'Typical sizes shown but NOT guaranteed',
        'Sizes depend on compiler and platform',
        'On 64-bit Linux: char=1, short=2, int=4, long=8',
        'On 32-bit Windows: char=1, short=2, int=4, long=4',
        'Always use sizeof() for portable code',
        'Never assume data type sizes'
      ],
      output: 'Size of char: 1 bytes\nSize of short: 2 bytes\nSize of int: 4 bytes\nSize of long: 8 bytes\nSize of long long: 8 bytes\nSize of float: 4 bytes\nSize of double: 8 bytes'
    },

    {
      example: 'Example 2: sizeof() on Variables',
      code: `#include <stdio.h>

int main() {
    int x = 100;
    float f = 3.14;
    char c = 'A';
    double d = 2.71828;
    
    // sizeof() on variables gives type size
    printf("Size of int variable x: %zu\\n", sizeof(x));
    printf("Size of float variable f: %zu\\n", sizeof(f));
    printf("Size of char variable c: %zu\\n", sizeof(c));
    printf("Size of double variable d: %zu\\n", sizeof(d));
    
    // sizeof() on expression (evaluated at compile time)
    printf("Size of (x + f): %zu\\n", sizeof(x + f));
    
    return 0;
}`,
      explanation: [
        'sizeof() works on variables too',
        'Returns size of variable\'s type',
        'Value of variable doesn\'t matter',
        'sizeof() on expression returns result type',
        'x + f = float (promoted from int)',
        'So sizeof(x + f) = sizeof(float) = 4',
        'Compile-time operation, no runtime cost',
        'Type coercion happens before sizeof'
      ],
      output: 'Size of int variable x: 4\nSize of float variable f: 4\nSize of char variable c: 1\nSize of double variable d: 8\nSize of (x + f): 4'
    },

    {
      example: 'Example 3: sizeof() on Arrays',
      code: `#include <stdio.h>

int main() {
    int arr[10];
    char str[50];
    float matrix[3][4];
    
    // Array size = element_size * num_elements
    printf("Size of int arr[10]: %zu bytes\\n", sizeof(arr));
    printf("Number of elements: %zu\\n", sizeof(arr)/sizeof(arr[0]));
    
    printf("\\nSize of char str[50]: %zu bytes\\n", sizeof(str));
    printf("Number of elements: %zu\\n", sizeof(str)/sizeof(str[0]));
    
    printf("\\nSize of float matrix[3][4]: %zu bytes\\n", sizeof(matrix));
    printf("Total elements: %zu\\n", sizeof(matrix)/sizeof(matrix[0][0]));
    
    return 0;
}`,
      explanation: [
        'Array size = element size × number of elements',
        'int[10] = 4 × 10 = 40 bytes',
        'Can calculate elements: size / element_size',
        'Works for multi-dimensional arrays too',
        'float[3][4] = 4 × 12 = 48 bytes',
        'Useful macro: #define ARRAY_SIZE(a) (sizeof(a)/sizeof((a)[0]))',
        'This technique doesn\'t work with pointers',
        'Only works with statically sized arrays'
      ],
      output: 'Size of int arr[10]: 40 bytes\nNumber of elements: 10\n\nSize of char str[50]: 50 bytes\nNumber of elements: 50\n\nSize of float matrix[3][4]: 48 bytes\nTotal elements: 12'
    },

    {
      example: 'Example 4: sizeof() on Structures',
      code: `#include <stdio.h>

struct Point {
    int x;
    int y;
};

struct Mixed {
    char c;      // 1 byte
    int i;       // 4 bytes
    float f;     // 4 bytes
};

struct Padded {
    char c1;     // 1 byte + 3 bytes padding
    int i;       // 4 bytes
    char c2;     // 1 byte + 3 bytes padding
};

int main() {
    printf("Size of struct Point: %zu bytes\\n", sizeof(struct Point));
    printf("Size of struct Mixed: %zu bytes\\n", sizeof(struct Mixed));
    printf("Size of struct Padded: %zu bytes\\n", sizeof(struct Padded));
    
    struct Point p;
    printf("\\nSize of Point variable: %zu bytes\\n", sizeof(p));
    
    return 0;
}`,
      explanation: [
        'struct Point: 4 + 4 = 8 bytes (no padding)',
        'struct Mixed: 1 + padding(3) + 4 + 4 = 12 bytes',
        'Compiler adds padding for alignment',
        'char = 1 byte, needs 3 bytes padding before int',
        'This improves memory access efficiency',
        'struct Padded: 1 + 3 + 4 + 1 + 3 = 12 bytes',
        'Padding depends on struct member order',
        'Reorder members to reduce padding'
      ],
      output: 'Size of struct Point: 8 bytes\nSize of struct Mixed: 12 bytes\nSize of struct Padded: 12 bytes\n\nSize of Point variable: 8 bytes'
    },

    {
      example: 'Example 5: sizeof() on Pointers',
      code: `#include <stdio.h>

int main() {
    int *ptr_int;
    char *ptr_char;
    double *ptr_double;
    
    // All pointers same size on same platform
    printf("Size of int*: %zu bytes\\n", sizeof(ptr_int));
    printf("Size of char*: %zu bytes\\n", sizeof(ptr_char));
    printf("Size of double*: %zu bytes\\n", sizeof(ptr_double));
    
    // Pointer to pointer
    int **ptr_ptr;
    printf("Size of int**: %zu bytes\\n", sizeof(ptr_ptr));
    
    // Function pointer
    int (*func_ptr)(int, int);
    printf("Size of function pointer: %zu bytes\\n", sizeof(func_ptr));
    
    // Void pointer
    void *void_ptr;
    printf("Size of void*: %zu bytes\\n", sizeof(void_ptr));
    
    return 0;
}`,
      explanation: [
        'All pointers same size on given platform',
        '32-bit systems: pointers = 4 bytes',
        '64-bit systems: pointers = 8 bytes',
        'Pointer type doesn\'t matter',
        'int*, char*, double* all same size',
        'Pointer-to-pointer same size as pointer',
        'Function pointers also same size',
        'void* (generic pointer) same size'
      ],
      output: 'Size of int*: 8 bytes\nSize of char*: 8 bytes\nSize of double*: 8 bytes\nSize of int**: 8 bytes\nSize of function pointer: 8 bytes\nSize of void*: 8 bytes'
    },

    {
      example: 'Example 6: Dynamic Memory Allocation with sizeof()',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    // WRONG: allocate fixed size
    int *arr_wrong = (int*)malloc(100);
    
    // CORRECT: use sizeof() for flexibility
    int *arr = (int*)malloc(10 * sizeof(int));
    
    if (arr == NULL) {
        printf("Memory allocation failed\\n");
        return 1;
    }
    
    // Fill array
    for (int i = 0; i < 10; i++) {
        arr[i] = i * 10;
    }
    
    printf("Allocated %zu bytes for 10 integers\\n", 10 * sizeof(int));
    printf("Elements: ");
    for (int i = 0; i < 10; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    free(arr);
    return 0;
}`,
      explanation: [
        'Always use sizeof() for malloc',
        'malloc(10 * sizeof(int)) allocates correct size',
        'Portable across different platforms',
        'If int is 4 bytes: allocates 40 bytes',
        'If int is 2 bytes: allocates 20 bytes',
        'Fixed malloc(100) is error-prone',
        'Use sizeof() for maintainable code',
        'Remember to free() allocated memory'
      ],
      output: 'Allocated 40 bytes for 10 integers\nElements: 0 10 20 30 40 50 60 70 80 90'
    },

    {
      example: 'Example 7: sizeof() for File I/O',
      code: `#include <stdio.h>
#include <stdlib.h>

struct Data {
    int id;
    float value;
    char name[20];
};

int main() {
    printf("Size of struct Data: %zu bytes\\n", sizeof(struct Data));
    
    // Calculate size for array
    struct Data arr[5];
    printf("Size of array (5 elements): %zu bytes\\n", sizeof(arr));
    
    // Writing to file
    FILE *file = fopen("data.bin", "wb");
    if (file) {
        fwrite(arr, sizeof(struct Data), 5, file);
        fclose(file);
        printf("Wrote 5 structs to file\\n");
    }
    
    // Reading from file
    struct Data read_arr[5];
    file = fopen("data.bin", "rb");
    if (file) {
        int count = fread(read_arr, sizeof(struct Data), 5, file);
        printf("Read %d structs from file\\n", count);
        fclose(file);
    }
    
    return 0;
}`,
      explanation: [
        'fwrite() and fread() need element size',
        'Use sizeof(struct) for binary I/O',
        'Portable between platforms',
        'fwrite(arr, sizeof(Data), 5, file)',
        'Write 5 elements, each sizeof(Data) bytes',
        'Important for binary file formats',
        'Wrong size causes data corruption',
        'Use sizeof() for reliable I/O'
      ],
      output: 'Size of struct Data: 28 bytes\nSize of array (5 elements): 140 bytes\nWrote 5 structs to file\nRead 5 structs from file'
    },

    {
      example: 'Example 8: Struct Padding and Tricks',
      code: `#include <stdio.h>

// Without optimization
struct Bad {
    char a;      // 1 byte
    double d;    // 8 bytes
    char b;      // 1 byte
};

// Optimized (members sorted by size)
struct Good {
    double d;    // 8 bytes
    char a;      // 1 byte
    char b;      // 1 byte
};

int main() {
    printf("struct Bad size: %zu\\n", sizeof(struct Bad));
    printf("struct Good size: %zu\\n", sizeof(struct Good));
    printf("Memory saved: %zu bytes\\n", 
           sizeof(struct Bad) - sizeof(struct Good));
    
    // Using pragma to disable padding
    #pragma pack(1)
    struct Packed {
        char a;
        double d;
        char b;
    };
    #pragma pack()
    
    printf("struct Packed size: %zu\\n", sizeof(struct Packed));
    printf("Padding removed, but slower access\\n");
    
    return 0;
}`,
      explanation: [
        'Bad struct: 1 + 7(padding) + 8 + 1 + 7(padding) = 24 bytes',
        'Good struct: 8 + 1 + 1 + 6(padding) = 16 bytes',
        'Reorder by size to reduce padding',
        '#pragma pack(1) removes all padding',
        'Packed struct: 1 + 8 + 1 = 10 bytes',
        'But accessing unaligned data slower',
        'Trade-off: size vs speed',
        'Usually padding alignment better'
      ],
      output: 'struct Bad size: 24\nstruct Good size: 16\nMemory saved: 8 bytes\nstruct Packed size: 10\nPadding removed, but slower access'
    },

    {
      example: 'Example 9: Using ARRAY_SIZE Macro',
      code: `#include <stdio.h>

// Useful macro for array size
#define ARRAY_SIZE(arr) (sizeof(arr) / sizeof((arr)[0]))

int main() {
    int numbers[] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    char letters[] = {'a', 'b', 'c', 'd', 'e'};
    float values[] = {1.1, 2.2, 3.3, 4.4};
    
    int num_count = ARRAY_SIZE(numbers);
    int letter_count = ARRAY_SIZE(letters);
    int value_count = ARRAY_SIZE(values);
    
    printf("Array of %d numbers: ", num_count);
    for (int i = 0; i < num_count; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    
    printf("Array of %d letters: ", letter_count);
    for (int i = 0; i < letter_count; i++) {
        printf("%c ", letters[i]);
    }
    printf("\\n");
    
    printf("Array of %d floats: ", value_count);
    for (int i = 0; i < value_count; i++) {
        printf("%.1f ", values[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'ARRAY_SIZE macro calculates number of elements',
        'Only works with statically allocated arrays',
        'NOT with dynamic arrays (pointers)',
        'ARRAY_SIZE(arr) = sizeof(arr) / sizeof(arr[0])',
        'Reduces errors with hardcoded sizes',
        'More maintainable code',
        'Common pattern in C projects',
        'Define once, use everywhere'
      ],
      output: 'Array of 10 numbers: 10 20 30 40 50 60 70 80 90 100\nArray of 5 letters: a b c d e\nArray of 4 floats: 1.1 2.2 3.3 4.4'
    },

    {
      example: 'Example 10: Complete Program - Data Type Sizes Analyzer',
      code: `#include <stdio.h>
#include <stdlib.h>

struct Employee {
    int id;
    char name[50];
    float salary;
    double bonus;
};

int main() {
    printf("=== C Data Types Size Report ===\\n\\n");
    
    // Basic types
    printf("BASIC TYPES:\\n");
    printf("char:       %2zu byte(s)\\n", sizeof(char));
    printf("short:      %2zu bytes\\n", sizeof(short));
    printf("int:        %2zu bytes\\n", sizeof(int));
    printf("long:       %2zu bytes\\n", sizeof(long));
    printf("float:      %2zu bytes\\n", sizeof(float));
    printf("double:     %2zu bytes\\n", sizeof(double));
    
    // Pointers
    printf("\\nPOINTERS (on this platform):\\n");
    printf("int*:       %2zu bytes\\n", sizeof(int*));
    printf("char*:      %2zu bytes\\n", sizeof(char*));
    printf("void*:      %2zu bytes\\n", sizeof(void*));
    
    // Arrays
    printf("\\nARRAYS:\\n");
    int arr[10];
    char str[100];
    float matrix[5][5];
    printf("int[10]:    %2zu bytes\\n", sizeof(arr));
    printf("char[100]:  %2zu bytes\\n", sizeof(str));
    printf("float[5][5]:%2zu bytes\\n", sizeof(matrix));
    
    // Structs
    printf("\\nSTRUCTS:\\n");
    printf("struct Employee: %2zu bytes\\n", sizeof(struct Employee));
    
    // Calculate for dynamic allocation
    printf("\\nDYNAMIC ALLOCATION EXAMPLE:\\n");
    int n = 5;
    int *dynamic = (int*)malloc(n * sizeof(int));
    printf("Allocated %d * %zu = %zu bytes\\n", 
           n, sizeof(int), n * sizeof(int));
    free(dynamic);
    
    return 0;
}`,
      explanation: [
        'Comprehensive size analysis program',
        'Shows all common data types',
        'Platform-dependent sizes',
        'Demonstrates array size calculation',
        'Shows struct with padding',
        'Example dynamic memory allocation',
        'Uses sizeof() for safe allocation',
        'Professional debugging technique'
      ],
      output: '=== C Data Types Size Report ===\n\nBASIC TYPES:\nchar:        1 byte(s)\nshort:       2 bytes\nint:         4 bytes\nlong:        8 bytes\nfloat:       4 bytes\ndouble:      8 bytes\n\nPOINTERS (on this platform):\nint*:        8 bytes\nchar*:       8 bytes\nvoid*:       8 bytes\n\nARRAYS:\nint[10]:    40 bytes\nchar[100]: 100 bytes\nfloat[5][5]:100 bytes\n\nSTRUCTS:\nstruct Employee: 72 bytes\n\nDYNAMIC ALLOCATION EXAMPLE:\nAllocated 5 * 4 = 20 bytes'
    }
  ],

  keyPoints: [
    'sizeof() operator returns size in bytes at compile time',
    'sizeof(int) typically equals 4 on modern systems but NOT guaranteed',
    'Use sizeof() in malloc, fwrite, fread for portable code',
    'All pointers same size on given platform (usually 4 or 8 bytes)',
    'Struct size includes padding for memory alignment',
    'Reorder struct members by size to minimize padding',
    'sizeof() on array returns total bytes, not number of elements',
    'ARRAY_SIZE macro: sizeof(arr)/sizeof(arr[0]) gets element count',
    'Never assume data type sizes - use sizeof() for portability',
    'Different platforms have different sizes - write platform-independent code'
  ]
};
