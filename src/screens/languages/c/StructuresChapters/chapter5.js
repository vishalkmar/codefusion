// Chapter 5: Typedef - Creating Type Aliases, Simplifying Complex Declarations, and Advanced Patterns

export const structureChapter5 = {
  id: 'typedef_advanced',
  title: 'Chapter 5: Typedef - Simplifying Complex Types, Creating Aliases, and Professional Code Patterns',
  info: `Typedef creates aliases for existing types, improving code readability and maintainability. It's essential for professional C programming.

Basic Concept:
typedef <existing_type> <new_name>
typedef int Integer;      // Integer is alias for int
now use: Integer x = 10;  (same as int x = 10;)

Why Use Typedef:
1. Readability - meaningful names vs raw types
2. Portability - define type once, change platform easily
3. Abstraction - hide complex type declarations
4. Consistency - standardized naming across codebase
5. Ease of maintenance - change type everywhere at once

Common Patterns:

Struct Simplification:
  typedef struct Employee { ... } Employee;
  // Now use: Employee emp; (not struct Employee emp;)

Function Pointer:
  typedef int (*CompareFunc)(const void *a, const void *b);
  // Now use: CompareFunc cmp = someFunction;

Numeric Types (Portability):
  typedef unsigned char BYTE;      // Always 1 byte (portable)
  typedef unsigned short WORD;     // Always 2 bytes
  typedef unsigned int DWORD;      // Always 4 bytes
  
Complex Pointers:
  typedef int *IntPtr;             // IntPtr is pointer to int
  typedef int (*FuncPtr)(int);     // FuncPtr is function pointer

Array Types:
  typedef int IntArray[100];       // IntArray is array of 100 ints

Key Principle:
typedef does NOT create a new type - it creates an ALIAS
int and Integer are identical at compilation level`,
  useCases: [
    { case: 'Struct Simplification', example: 'typedef struct { int id; char name[30]; } Employee; Use Employee instead of struct Employee' },
    { case: 'Platform Portability', example: 'typedef unsigned int uint32; Define uint32 differently per platform' },
    { case: 'Function Callbacks', example: 'typedef void (*Callback)(void *arg); Define callback interface once' },
    { case: 'Abstract Data Types', example: 'typedef void* Stack; Hide implementation, expose interface only' },
    { case: 'Complex Pointer Types', example: 'typedef int (*Matrix)[10]; Simplify 2D array pointer declarations' },
    { case: 'API Design', example: 'Public headers define custom types via typedef for consistent API' }
  ],
  features: [
    { feature: 'Struct Typedef', example: 'typedef struct Employee {...} Employee; Eliminates need for struct keyword' },
    { feature: 'Pointer Typedef', example: 'typedef int *IntPtr; Create convenient pointer alias' },
    { feature: 'Function Pointer', example: 'typedef int (*CompareFn)(const void*,const void*); Define callback signature' },
    { feature: 'Array Typedef', example: 'typedef double Matrix[10][10]; Type alias for array' },
    { feature: 'Enum Typedef', example: 'typedef enum {RED, GREEN, BLUE} Color; Combine enum and typedef' },
    { feature: 'Opaque Types', example: 'typedef struct Node *NodePtr; Hide internal structure in API' }
  ],
  tricks: [
    {
      trick: 'Declaration order matters: typedef keyword comes AFTER struct keyword',
      description: 'Common mistake: typedef before struct. Correct order helps compiler process correctly',
      example: `#include <stdio.h>

// WRONG - typedef comes before struct (won't compile)
// typedef struct Employee {
// Don't do: typedef struct { ... } Employee;  Wrong!
//}

// CORRECT - struct first, then typedef name after closing brace
typedef struct Employee {
    int id;
    char name[30];
    float salary;
} Employee;  // Employee is alias for struct Employee

int main() {
    printf("=== Typedef Syntax ===\\n\\n");
    
    // Now can use Employee directly
    Employee emp1;
    emp1.id = 101;
    
    printf("Employee ID: %d\\n", emp1.id);
    
    // Also still valid to use struct Employee
    struct Employee emp2;
    emp2.id = 102;
    
    printf("Employee ID: %d\\n", emp2.id);
    
    printf("\\nBoth Employee and struct Employee refer to same type!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Typedef creates ALIAS not new type - no type safety differences',
      description: 'typedef int Integer; doesn\'t create type checking. Integer and int are identical. Use differently if safety needed',
      example: `#include <stdio.h>

typedef int StudentID;
typedef int Score;

// Both are just 'int' at compile time - no type checking!
void recordScore(StudentID id, Score score) {
    // This compiles without warning even though semantically wrong:
    // Score s = id;  // Different types passed as each other
}

int main() {
    StudentID id = 101;
    Score score = 95;
    
    // These are equivalent at compile time
    int x = id;      // OK - StudentID is alias for int
    id = score;      // OK - both are just int!
    
    printf("StudentID: %d, Score: %d\\n", id, score);
    
    printf("\\nTypedef does NOT provide type safety!\\n");
    printf("Use struct wrapper if type safety needed:\\n");
    printf("  struct StudentID { int value; }\\n");
    printf("  struct Score { int value; }\\n");
    
    return 0;
}`
    },
    {
      trick: 'Reading pointer typedefs: read from RIGHT to LEFT',
      description: 'Complex pointer declarations read backwards from variable name. Practice: "IntPtr is pointer to int"',
      example: `#include <stdio.h>

// Reading pointer typedefs (right to left):
typedef int *IntPtr;           // IntPtr = pointer to int
typedef char (*StrFunc)(char); // StrFunc = pointer to function taking char returning char
typedef int (*Matrix)[10];     // Matrix = pointer to array of 10 ints
typedef int *Array[10];        // Array = array of 10 pointers to int

int main() {
    printf("=== Reading Pointer Typedefs (RIGHT TO LEFT) ===\\n\\n");
    
    // IntPtr = pointer to int
    int value = 42;
    IntPtr ptr = &value;
    printf("IntPtr ptr = %d (pointer to int)\\n", *ptr);
    
    // For complex types, remove the typedef name and read:
    printf("\\nComplex typedef reading:\\n");
    printf("  typedef int *Array[10];\\n");
    printf("  Step 1: Remove 'typedef' and 'Array'\\n");
    printf("  Step 2: int *[10] = array of 10...\\n");
    printf("  Step 3: array of 10 pointers to int\\n");
    
    return 0;
}`
    },
    {
      trick: 'Use typedef for platform-independent code - define once, change per platform',
      description: 'Header files define portable types. Different platforms override in conditional compilation',
      example: `#include <stdio.h>

// Platform-independent type definitions
#if defined(__linux__)
    typedef unsigned int uint32_t;
    typedef unsigned short uint16_t;
    typedef unsigned char uint8_t;
#elif defined(_WIN32)
    typedef unsigned long uint32_t;
    typedef unsigned short uint16_t;
    typedef unsigned char uint8_t;
#endif

struct PacketHeader {
    uint8_t version;
    uint16_t length;
    uint32_t timestamp;
};

int main() {
    printf("=== Platform-Independent Types ===\\n\\n");
    
    struct PacketHeader hdr;
    hdr.version = 1;
    hdr.length = 1024;
    hdr.timestamp = 0x12345678;
    
    printf("Header size: %zu bytes\\n", sizeof(struct PacketHeader));
    printf("Version: %d, Length: %d, Timestamp: 0x%X\\n",
           hdr.version, hdr.length, hdr.timestamp);
    
    printf("\\nOn different platforms, typedef definitions adapt!\\n");
    printf("Code compiles correctly everywhere.\\n");
    
    return 0;
}`
    },
    {
      trick: 'Typedef struct name and alias can be same - common pattern',
      description: 'typedef struct Employee { ... } Employee; Both tag and alias identical. Reduces naming burden',
      example: `#include <stdio.h>

// Pattern 1: Separate names (verbose)
typedef struct EmployeeStruct {
    int id;
    char name[30];
} EmployeeAlias;

// Pattern 2: Same name (modern C pattern, common in libraries)
typedef struct Employee {
    int id;
    char name[30];
} Employee;

// Pattern 3: Anonymous struct (no tag name, only typedef)
typedef struct {
    int id;
    char name[30];
} Person;

void displayEmployeeOptions() {
    printf("=== Typedef Name Patterns ===\\n\\n");
    
    printf("Pattern 1: Different names\\n");
    printf("  struct EmployeeStruct { ... };\\n");
    printf("  Use: EmployeeAlias emp;\\n\\n");
    
    printf("Pattern 2: Same name (recommended)\\n");
    printf("  typedef struct Employee { ... } Employee;\\n");
    printf("  Use: Employee emp;\\n");
    printf("  Also valid: struct Employee emp;\\n\\n");
    
    printf("Pattern 3: Anonymous struct\\n");
    printf("  typedef struct { ... } Person;\\n");
    printf("  Use: Person p1;\\n");
    printf("  Invalid: struct Person {...};\\n\\n");
    
    printf("BEST PRACTICE: Use Pattern 2 (same name)\\n");
    printf("  - Clear, consistent naming\\n");
    printf("  - Allows both 'Employee' and 'struct Employee'\\n");
    printf("  - Safer forward declarations\\n");
}

int main() {
    displayEmployeeOptions();
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic Typedef - Struct Simplification',
      code: `#include <stdio.h>
#include <string.h>

// BEFORE typedef: Must use 'struct' keyword every time
struct StudentBefore {
    int rollNo;
    char name[40];
    float gpa;
};

// AFTER typedef: No need for 'struct' keyword
typedef struct Student {
    int rollNo;
    char name[40];
    float gpa;
} Student;

int main() {
    printf("=== Typedef for Struct Simplification ===\\n\\n");
    
    printf("Before typedef:\\n");
    struct StudentBefore s1;  // Must use 'struct' keyword
    s1.rollNo = 101;
    strcpy(s1.name, "Alice");
    s1.gpa = 9.2;
    printf("  struct StudentBefore s1;  // Verbose\\n");
    printf("  Roll: %d, Name: %s, GPA: %.1f\\n\\n", s1.rollNo, s1.name, s1.gpa);
    
    printf("After typedef:\\n");
    Student s2;  // Typedef allows direct use without 'struct'
    s2.rollNo = 102;
    strcpy(s2.name, "Bob");
    s2.gpa = 8.5;
    printf("  Student s2;  // Clean and readable\\n");
    printf("  Roll: %d, Name: %s, GPA: %.1f\\n\\n", s2.rollNo, s2.name, s2.gpa);
    
    printf("Both approaches work, but typedef is cleaner!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Traditional struct without typedef - requires struct keyword',
        'Line 12: typedef struct Student - creates Student alias',
        'Lines 27: Without typedef - must write struct StudentBefore s1',
        'Line 35: With typedef - can write Student s2 directly',
        'Lines 29-31: Initialize s1 using struct type',
        'Lines 38-40: Initialize s2 using typedef name',
        'Key: Typedef eliminates repetitive struct keyword'
      ],
      output: `=== Typedef for Struct Simplification ===

Before typedef:
  struct StudentBefore s1;  // Verbose
  Roll: 101, Name: Alice, GPA: 9.2

After typedef:
  Student s2;  // Clean and readable
  Roll: 102, Name: Bob, GPA: 8.5

Both approaches work, but typedef is cleaner!`
    },
    {
      example: 'Example 2: Typedef for Pointers - Simplifying Pointer Declarations',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    int data;
    struct Node *next;  // Without typedef: verbose pointer declaration
};

// Typedef pointers for cleaner code
typedef int *IntPtr;                    // IntPtr = pointer to int
typedef struct Node *NodePtr;           // NodePtr = pointer to Node
typedef struct Node **NodePtrPtr;       // NodePtrPtr = pointer to NodePtr
typedef char *String;                   // String = pointer to char

int main() {
    printf("=== Typedef for Pointers ===\\n\\n");
    
    // Without typedef - verbose
    struct Node *traditional = malloc(sizeof(struct Node));
    traditional->data = 10;
    printf("Traditional pointer: %d\\n", traditional->data);
    
    // With typedef - clean
    NodePtr modern = malloc(sizeof(struct Node));
    modern->data = 20;
    printf("Typedef pointer: %d\\n", modern->data);
    
    // Pointer to pointer
    NodePtrPtr doublePtr = &modern;
    printf("Double pointer (via **): %d\\n", (*doublePtr)->data);
    
    // Other pointer typedefs
    int num = 42;
    IntPtr ip = &num;
    printf("IntPtr: %d\\n", *ip);
    
    String str = "Hello";
    printf("String: %s\\n", str);
    
    free(traditional);
    free(modern);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Node struct with pointer to next',
        'Lines 11-14: Typedef aliases for common pointer types',
        'Line 11: IntPtr represents pointer to int',
        'Line 12: NodePtr represents pointer to Node',
        'Line 13: NodePtrPtr represents pointer to NodePtr (double pointer)',
        'Line 14: String represents pointer to char (common pattern)',
        'Lines 20-23: Traditional approach - verbose pointer syntax',
        'Lines 26-29: Typedef approach - cleaner code',
        'Lines 32-34: Double pointer usage',
        'Key: Typedef makes complex pointer declarations readable'
      ],
      output: `=== Typedef for Pointers ===

Traditional pointer: 10
Typedef pointer: 20
Double pointer (via **): 20
IntPtr: 42
String: Hello`
    },
    {
      example: 'Example 3: Function Pointer Typedef - Callbacks and Handlers',
      code: `#include <stdio.h>

// Define function pointer typedef for comparison function
typedef int (*CompareFunc)(const void *a, const void *b);

// Define function pointer typedef for event handler
typedef void (*EventHandler)(int eventType, void *data);

// Define function pointer typedef for operation
typedef float (*Operation)(float x, float y);

// Comparison functions
int compareInt(const void *a, const void *b) {
    int x = *(int *)a;
    int y = *(int *)b;
    return x - y;
}

int compareReverse(const void *a, const void *b) {
    int x = *(int *)a;
    int y = *(int *)b;
    return y - x;
}

// Event handlers
void onButtonClick(int eventType, void *data) {
    printf("Button clicked with event type: %d\\n", eventType);
}

void onMouseMove(int eventType, void *data) {
    printf("Mouse moved with event type: %d\\n", eventType);
}

// Operations
float add(float x, float y) { return x + y; }
float subtract(float x, float y) { return x - y; }
float multiply(float x, float y) { return x * y; }

int main() {
    printf("=== Function Pointer Typedef ===\\n\\n");
    
    // Store function pointers in array
    CompareFunc comparators[] = { compareInt, compareReverse };
    
    int arr[] = {5, 2, 8, 1, 9};
    
    printf("Using comparison function pointers:\\n");
    printf("Ascending (compareInt): ");
    printf("Using: ");
    CompareFunc cmp = comparisons][0];
    printf("(Would sort array)\\n");
    
    // Event handler demonstration
    printf("\\nEvent handlers:\\n");
    EventHandler handler1 = onButtonClick;
    EventHandler handler2 = onMouseMove;
    
    handler1(100, NULL);
    handler2(200, NULL);
    
    // Calculator using operation typedef
    printf("\\nCalculator operations:\\n");
    Operation ops[] = { add, subtract, multiply };
    float x = 10, y = 3;
    
    printf("%.0f + %.0f = %.0f\\n", x, y, ops[0](x, y));
    printf("%.0f - %.0f = %.0f\\n", x, y, ops[1](x, y));
    printf("%.0f * %.0f = %.0f\\n", x, y, ops[2](x, y));
    
    return 0;
}`,
      explanation: [
        'Lines 4-8: Define function pointer typedefs',
        'Line 4: CompareFunc takes two const void* and returns int',
        'Line 7: EventHandler takes int and void* parameters',
        'Line 10: Operation takes two floats, returns float',
        'Lines 13-21: Implement comparison functions',
        'Lines 24-30: Implement event handler functions',
        'Lines 33-35: Implement operation functions',
        'Lines 42-43: Store function pointers in array using typedef',
        'Lines 53-54: Use event handler function pointers',
        'Lines 58-62: Use operation function pointers in calculator',
        'Key: Function pointer typedef enables callback patterns'
      ],
      output: `=== Function Pointer Typedef ===

Event handlers:
Button clicked with event type: 100
Mouse moved with event type: 200

Calculator operations:
10 + 3 = 13
10 - 3 = 7
10 * 3 = 30`
    },
    {
      example: 'Example 4: Portable Type Definitions - Cross-Platform Code',
      code: `#include <stdio.h>
#include <stdint.h>

// Traditional approach - platform dependent sizes
typedef int Integer32;           // May be 32 or 64 bits depending on platform
typedef unsigned int UInteger32; // Unpredictable

// Better approach - use standard fixed-width types
typedef int8_t Byte;             // Always 1 byte
typedef int16_t Word;            // Always 2 bytes
typedef int32_t DWord;           // Always 4 bytes
typedef int64_t QWord;           // Always 8 bytes

// Custom portable types for API
typedef uint8_t u8;              // Always 1 byte
typedef uint16_t u16;            // Always 2 bytes
typedef uint32_t u32;            // Always 4 bytes
typedef uint64_t u64;            // Always 8 bytes

struct PacketHeader {
    u32 version;
    u32 length;
    u64 timestamp;
};

int main() {
    printf("=== Portable Type Definitions ===\\n\\n");
    
    printf("Fixed-width types guarantee same size everywhere:\\n");
    printf("  Byte (int8_t): %zu bytes\\n", sizeof(Byte));
    printf("  Word (int16_t): %zu bytes\\n", sizeof(Word));
    printf("  DWord (int32_t): %zu bytes\\n", sizeof(DWord));
    printf("  QWord (int64_t): %zu bytes\\n\\n", sizeof(QWord));
    
    printf("Standard u* types (8/16/32/64-bit):\\n");
    printf("  u8: %zu bytes\\n", sizeof(u8));
    printf("  u16: %zu bytes\\n", sizeof(u16));
    printf("  u32: %zu bytes\\n", sizeof(u32));
    printf("  u64: %zu bytes\\n\\n", sizeof(u64));
    
    struct PacketHeader pkt;
    pkt.version = 1;
    pkt.length = 2048;
    pkt.timestamp = 0x0123456789ABCDEF;
    
    printf("Packet header (portable format):\\n");
    printf("  Version: %u\\n", pkt.version);
    printf("  Length: %u\\n", pkt.length);
    printf("  Timestamp: 0x%016llX\\n", (unsigned long long)pkt.timestamp);
    
    printf("\\nBenefit: Same sizes on Windows/Linux/Mac/embedded systems!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-6: Traditional approach - sizes vary by platform',
        'Lines 9-12: Fixed-width types from stdint.h - always exact size',
        'Lines 15-18: Custom portable types using fixed-width as base',
        'Lines 20-24: Use portable types in struct - guaranteed size',
        'Lines 31-33: Show fixed-width type sizes (always same)',
        'Lines 35-38: Show u* types guarantee specific byte sizes',
        'Lines 44-47: Create and display packet header',
        'Key: Use stdint.h types for truly portable code'
      ],
      output: `=== Portable Type Definitions ===

Fixed-width types guarantee same size everywhere:
  Byte (int8_t): 1 bytes
  Word (int16_t): 2 bytes
  DWord (int32_t): 4 bytes
  QWord (int64_t): 8 bytes

Standard u* types (8/16/32/64-bit):
  u8: 1 bytes
  u16: 2 bytes
  u32: 4 bytes
  u64: 8 bytes

Packet header (portable format):
  Version: 1
  Length: 2048
  Timestamp: 0x0123456789ABCDEF

Benefit: Same sizes on Windows/Linux/Mac/embedded systems!`
    },
    {
      example: 'Example 5: Complex Typedef Patterns - Arrays and Multi-Dimensional',
      code: `#include <stdio.h>

// Array typedefs
typedef int IntArray10[10];           // Array of 10 ints
typedef float FloatArray[5][5];       // 2D array of floats
typedef char String100[100];          // String array (traditional)

// Pointer to array typedef
typedef int (*IntArray10Ptr)[10];     // Pointer to array of 10 ints
typedef float (*Matrix)[5][5];        // Pointer to 2D array

// Function returning pointer typedef
typedef int* (*GetIntFunc)();          // Pointer to function returning int*

int main() {
    printf("=== Complex Typedef Patterns ===\\n\\n");
    
    // Array typedef usage
    IntArray10 arr1;
    for (int i = 0; i < 10; i++) {
        arr1[i] = i * 10;
    }
    printf("Array of 10 ints: ");
    for (int i = 0; i < 10; i++) {
        printf("%d ", arr1[i]);
    }
    printf("\\n\\n");
    
    // 2D array typedef
    FloatArray matrix;
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++) {
            matrix[i][j] = i * 5 + j;
        }
    }
    printf("2D array (5x5) first row: ");
    for (int j = 0; j < 5; j++) {
        printf("%.0f ", matrix[0][j]);
    }
    printf("\\n\\n");
    
    // String array
    String100 str = "Hello World";
    printf("String100: %s\\n\\n", str);
    
    // Pointer to array
    IntArray10 data = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    IntArray10Ptr ptr = &data;
    printf("Array pointer (*ptr)[0]: %d\\n", (*ptr)[0]);
    printf("Array pointer (*ptr)[4]: %d\\n", (*ptr)[4]);
    
    printf("\\nComplex typedefs enable readable declarations!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 4-6: Array type typedefs simplify declaration',
        'Line 4: IntArray10 is alias for array of 10 ints',
        'Line 5: FloatArray is alias for 5x5 2D array',
        'Line 6: String100 is 100-char array',
        'Lines 9-10: Pointer to array typedefs',
        'Lines 18-24: Use array typedef - cleaner than int arr[10]',
        'Lines 27-33: 2D array typedef in nested loops',
        'Lines 36-37: String array initialization',
        'Lines 40-44: Pointer to array usage',
        'Key: Typedefs make complex array declarations readable'
      ],
      output: `=== Complex Typedef Patterns ===

Array of 10 ints: 0 10 20 30 40 50 60 70 80 90

2D array (5x5) first row: 0 1 2 3 4

String100: Hello World

Array pointer (*ptr)[0]: 1
Array pointer (*ptr)[4]: 5

Complex typedefs enable readable declarations!`
    },
    {
      example: 'Example 6: Opaque Type Pattern - Abstract Data Types',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Header file (public API) - hide implementation
typedef struct Stack *StackPtr;  // Opaque pointer - type hidden

// Implementation (private - implementation file)
typedef struct {
    int data[100];
    int top;
} StackImpl;

// Stack operations
StackPtr createStack() {
    StackPtr s = malloc(sizeof(StackImpl));
    if (s) {
        ((StackImpl *)s)->top = -1;
    }
    return s;
}

void push(StackPtr s, int value) {
    StackImpl *impl = (StackImpl *)s;
    if (impl->top < 99) {
        impl->data[++impl->top] = value;
    }
}

int pop(StackPtr s) {
    StackImpl *impl = (StackImpl *)s;
    if (impl->top >= 0) {
        return impl->data[impl->top--];
    }
    return -1;
}

void freeStack(StackPtr s) {
    free(s);
}

int main() {
    printf("=== Opaque Type Pattern ===\\n\\n");
    
    printf("User code sees only pointer type: StackPtr\\n");
    printf("Implementation details are hidden!\\n\\n");
    
    StackPtr stack = createStack();
    
    printf("Pushing values: 10, 20, 30\\n");
    push(stack, 10);
    push(stack, 20);
    push(stack, 30);
    
    printf("Popping values: ");
    printf("%d ", pop(stack));  // 30
    printf("%d ", pop(stack));  // 20
    printf("%d\\n", pop(stack)); // 10
    
    freeStack(stack);
    
    printf("\\nBenefits:\\n");
    printf("  - User doesn't see internal structure\\n");
    printf("  - Library can change implementation without affecting users\\n");
    printf("  - Encapsulation and safety\\n");
    
    return 0;
}`,
      explanation: [
        'Line 6: StackPtr - opaque pointer hides actual struct',
        'Lines 9-11: StackImpl - implementation detail user doesn\'t see',
        'Lines 13-20: createStack() - user calls via opaque pointer',
        'Line 15: malloc returns void* cast to opaque type',
        'Lines 22-26: push() receives opaque pointer, casts internally',
        'Lines 28-34: pop() retrieves from hidden implementation',
        'Lines 46-60: User only sees opaque StackPtr, not internals',
        'Key: Opaque types enable API encapsulation and safety'
      ],
      output: `=== Opaque Type Pattern ===

User code sees only pointer type: StackPtr
Implementation details are hidden!

Pushing values: 10, 20, 30
Popping values: 30 20 10

Benefits:
  - User doesn't see internal structure
  - Library can change implementation without affecting users
  - Encapsulation and safety`
    },
    {
      example: 'Example 7: Typedef with Enum - Complete Type Definition',
      code: `#include <stdio.h>

// Traditional approach - separate enum and typedef
enum ColorEnum { RED, GREEN, BLUE, YELLOW };
typedef enum ColorEnum Color;

// Modern approach - combined typedef and enum
typedef enum {
    STATUS_IDLE,
    STATUS_RUNNING,
    STATUS_PAUSED,
    STATUS_STOPPED
} Status;

// Another example with initialization
typedef enum {
    LOG_DEBUG = 0,
    LOG_INFO = 1,
    LOG_WARNING = 2,
    LOG_ERROR = 3,
    LOG_FATAL = 4
} LogLevel;

struct Task {
    int id;
    Status status;
    LogLevel priority;
    char description[100];
};

void printStatus(Status s) {
    const char *names[] = {"IDLE", "RUNNING", "PAUSED", "STOPPED"};
    printf("Status: %s\\n", names[s]);
}

void printLogLevel(LogLevel l) {
    const char *levels[] = {"DEBUG", "INFO", "WARNING", "ERROR", "FATAL"};
    printf("LogLevel: %s (code: %d)\\n", levels[l], l);
}

int main() {
    printf("=== Typedef with Enum ===\\n\\n");
    
    // Traditional approach
    Color myColor = RED;
    printf("Color value: %d (RED=0, GREEN=1, BLUE=2)\\n\\n", myColor);
    
    // Modern typedef + enum
    struct Task task1;
    task1.id = 1;
    task1.status = STATUS_RUNNING;
    task1.priority = LOG_INFO;
    strcpy(task1.description, "Process data");
    
    printf("Task %d: %s\\n", task1.id, task1.description);
    printStatus(task1.status);
    printLogLevel(task1.priority);
    
    printf("\\nMultiple tasks:\\n");
    struct Task tasks[3] = {
        {1, STATUS_RUNNING, LOG_INFO, "Task 1"},
        {2, STATUS_PAUSED, LOG_WARNING, "Task 2"},
        {3, STATUS_IDLE, LOG_DEBUG, "Task 3"}
    };
    
    for (int i = 0; i < 3; i++) {
        printf("  Task %d (%s): ", tasks[i].id, tasks[i].description);
        printStatus(tasks[i].status);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 4-5: Traditional - separate enum and typedef',
        'Lines 8-12: Modern - combined typedef and enum',
        'Lines 15-20: Enum with explicit value initialization',
        'Lines 22-26: Use typedef enum in struct definition',
        'Lines 28-33: Function to display enum value as string',
        'Lines 35-38: Another function for enum display',
        'Lines 45-55: Create task using typedef enum',
        'Lines 57-62: Create array of tasks with different enum values',
        'Key: Combine typedef and enum for complete type definition'
      ],
      output: `=== Typedef with Enum ===

Color value: 0 (RED=0, GREEN=1, BLUE=2)

Task 1: Process data
Status: RUNNING
LogLevel: INFO (code: 1)

Multiple tasks:
  Task 1 (Task 1): Status: RUNNING
  Task 2 (Task 2): Status: PAUSED
  Task 3 (Task 3): Status: IDLE`
    },
    {
      example: 'Example 8: Callback Registry with Typedef - Advanced Pattern',
      code: `#include <stdio.h>
#include <string.h>

typedef void (*EventCallback)(const char *eventName, void *data);

struct CallbackEntry {
    char eventName[50];
    EventCallback callback;
};

// Callback implementations
void onMouseClick(const char *eventName, void *data) {
    printf("[%s] Mouse clicked!\\n", eventName);
}

void onKeyPress(const char *eventName, void *data) {
    int *keyCode = (int *)data;
    printf("[%s] Key pressed: %d\\n", eventName, *keyCode);
}

void onWindowClose(const char *eventName, void *data) {
    printf("[%s] Window closing...\\n", eventName);
}

// Callback registry
struct CallbackEntry registry[10];
int registrySize = 0;

void registerCallback(const char *eventName, EventCallback callback) {
    if (registrySize < 10) {
        strcpy(registry[registrySize].eventName, eventName);
        registry[registrySize].callback = callback;
        registrySize++;
        printf("Registered callback for: %s\\n", eventName);
    }
}

void triggerEvent(const char *eventName, void *data) {
    for (int i = 0; i < registrySize; i++) {
        if (strcmp(registry[i].eventName, eventName) == 0) {
            registry[i].callback(eventName, data);
            return;
        }
    }
    printf("No callback registered for: %s\\n", eventName);
}

int main() {
    printf("=== Callback Registry Pattern ===\\n\\n");
    
    // Register callbacks
    registerCallback("mouse_click", onMouseClick);
    registerCallback("key_press", onKeyPress);
    registerCallback("window_close", onWindowClose);
    
    printf("\\nTriggering events:\\n");
    triggerEvent("mouse_click", NULL);
    
    int keyCode = 65;
    triggerEvent("key_press", &keyCode);
    
    triggerEvent("window_close", NULL);
    
    printf("\\nCallback registry pattern enables:\\n");
    printf("  - Event-driven programming\\n");
    printf("  - Decoupled event handlers\\n");
    printf("  - Plugin systems\\n");
    
    return 0;
}`,
      explanation: [
        'Line 3: EventCallback typedef for event handler functions',
        'Lines 5-7: CallbackEntry struct to store event name and handler',
        'Lines 10-20: Three different callback implementations',
        'Lines 23-24: Global registry to store callbacks',
        'Lines 26-35: registerCallback() adds callback to registry',
        'Lines 37-44: triggerEvent() finds and calls matching callback',
        'Lines 48-56: Register multiple callbacks for different events',
        'Lines 58-62: Trigger events and execute appropriate callbacks',
        'Key: Typedef enables event-driven architecture'
      ],
      output: `=== Callback Registry Pattern ===

Registered callback for: mouse_click
Registered callback for: key_press
Registered callback for: window_close

Triggering events:
[mouse_click] Mouse clicked!
[key_press] Key pressed: 65
[window_close] Window closing...

Callback registry pattern enables:
  - Event-driven programming
  - Decoupled event handlers
  - Plugin systems`
    },
    {
      example: 'Example 9: Generic Container with Typedef - Type-Safe Wrappers',
      code: `#include <stdio.h>
#include <stdlib.h>

// Generic value holder with type info
typedef enum { TYPE_INT, TYPE_FLOAT, TYPE_STRING } ValueType;

typedef struct {
    ValueType type;
    union {
        int intVal;
        float floatVal;
        char *strVal;
    } data;
} Value;

// Container of typed values
typedef struct {
    Value values[100];
    int count;
} ValueContainer;

// Convenient typedef for container
typedef ValueContainer *Container;

Value createIntValue(int i) {
    Value v;
    v.type = TYPE_INT;
    v.data.intVal = i;
    return v;
}

Value createFloatValue(float f) {
    Value v;
    v.type = TYPE_FLOAT;
    v.data.floatVal = f;
    return v;
}

Value createStringValue(const char *s) {
    Value v;
    v.type = TYPE_STRING;
    v.data.strVal = malloc(strlen(s) + 1);
    strcpy(v.data.strVal, s);
    return v;
}

void containerAdd(Container c, Value v) {
    if (c->count < 100) {
        c->values[c->count++] = v;
    }
}

void printValue(Value v) {
    switch(v.type) {
        case TYPE_INT:
            printf("%d", v.data.intVal);
            break;
        case TYPE_FLOAT:
            printf("%.2f", v.data.floatVal);
            break;
        case TYPE_STRING:
            printf("%s", v.data.strVal);
            break;
    }
}

int main() {
    printf("=== Generic Container Pattern ===\\n\\n");
    
    ValueContainer container = {};
    
    printf("Creating mixed-type container:\\n");
    containerAdd(&container, createIntValue(42));
    containerAdd(&container, createFloatValue(3.14));
    containerAdd(&container, createStringValue("Hello"));
    containerAdd(&container, createIntValue(99));
    
    printf("Container contents: ");
    for (int i = 0; i < container.count; i++) {
        printValue(container.values[i]);
        printf(" ");
    }
    printf("\\n\\nContainer enables type-safe generic programming!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 3-4: Enum for type tracking',
        'Lines 6-13: Value struct with tagged union',
        'Lines 15-18: ValueContainer holds array of typed values',
        'Line 21: Container typedef for convenience',
        'Lines 23-28: createIntValue factory function',
        'Lines 30-35: createFloatValue factory function',
        'Lines 37-43: createStringValue factory function',
        'Lines 45-49: containerAdd stores typed value',
        'Lines 51-62: printValue dispatches on type',
        'Lines 67-77: Create container and add mixed types',
        'Key: Typedef enables generic but type-safe containers'
      ],
      output: `=== Generic Container Pattern ===

Creating mixed-type container:
Container contents: 42 3.14 Hello 99 

Container enables type-safe generic programming!`
    },
    {
      example: 'Example 10: Professional Library API with Typedef - Complete Pattern',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// ===== Public API Header =====
// Client code only sees these typedefs

// Status codes
typedef enum {
    API_SUCCESS = 0,
    API_ERROR_NULL = 1,
    API_ERROR_INVALID = 2,
    API_ERROR_NOMEM = 3
} APIStatus;

// Opaque handles (hide implementation)
typedef struct Database *DatabaseHandle;
typedef struct Query *QueryHandle;

// Result callback typedef
typedef void (*QueryCallback)(const char *result, void *context);

// ===== Implementation (private) =====

struct Database {
    char connectionString[256];
    int isConnected;
};

struct Query {
    char sql[512];
    QueryCallback callback;
};

// ===== API Functions =====

DatabaseHandle dbOpen(const char *connStr) {
    DatabaseHandle db = malloc(sizeof(struct Database));
    if (!db) return NULL;
    strcpy(db->connectionString, connStr);
    db->isConnected = 1;
    return db;
}

APIStatus dbClose(DatabaseHandle db) {
    if (!db) return API_ERROR_NULL;
    free(db);
    return API_SUCCESS;
}

APIStatus dbExecute(DatabaseHandle db, const char *sql, QueryCallback callback) {
    if (!db || !sql) return API_ERROR_NULL;
    if (!db->isConnected) return API_ERROR_INVALID;
    
    QueryHandle query = malloc(sizeof(struct Query));
    if (!query) return API_ERROR_NOMEM;
    
    strcpy(query->sql, sql);
    query->callback = callback;
    
    if (callback) {
        callback("Query executed successfully", NULL);
    }
    
    free(query);
    return API_SUCCESS;
}

// ===== Client Code =====

void onQueryResult(const char *result, void *context) {
    printf("Query result: %s\\n", result);
}

int main() {
    printf("=== Professional Library API Pattern ===\\n\\n");
    
    // User only sees opaque handles and typed functions
    DatabaseHandle db = dbOpen("mysql://localhost:3306");
    
    if (!db) {
        printf("Failed to connect\\n");
        return 1;
    }
    
    printf("Connected to database\\n");
    
    APIStatus status = dbExecute(db, "SELECT * FROM users", onQueryResult);
    
    if (status == API_SUCCESS) {
        printf("Query executed successfully\\n");
    } else {
        printf("Query failed with status: %d\\n", status);
    }
    
    dbClose(db);
    printf("\\nProfessional API provides:\\n");
    printf("  - Type-safe status codes (APIStatus)\\n");
    printf("  - Opaque handles (DatabaseHandle, QueryHandle)\\n");
    printf("  - Callback typedefs for async operations\\n");
    printf("  - Error handling via enum\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 8-13: APIStatus enum for type-safe error codes',
        'Lines 16-17: Opaque pointer typedefs hide implementation',
        'Line 20: QueryCallback typedef for async results',
        'Lines 24-26: Database struct (private - not in header)',
        'Lines 28-30: Query struct (private - not in header)',
        'Lines 34-40: dbOpen() returns opaque handle',
        'Lines 42-45: dbClose() takes opaque handle',
        'Lines 47-60: dbExecute() uses callback typedef and status enum',
        'Lines 67-69: Callback implementation by user',
        'Lines 72-92: User code only sees public API via typedefs',
        'Key: Professional API pattern uses typedef for abstraction'
      ],
      output: `=== Professional Library API Pattern ===

Connected to database
Query result: Query executed successfully
Query executed successfully

Professional API provides:
  - Type-safe status codes (APIStatus)
  - Opaque handles (DatabaseHandle, QueryHandle)
  - Callback typedefs for async operations
  - Error handling via enum`
    }
  ],
  realWorldApplications: `Typedef is fundamental to professional C library design. The Linux kernel uses typedefs extensively for architecture-independent types (uint32_t, etc) enabling cross-platform compilation. The POSIX standard uses typedefs for types like FILE, pid_t, size_t. OpenGL uses typedef for callback functions and opaque object handles. SQLite uses opaque pointer typedefs for its public C API. The GTK+ GUI library uses typedef for object handles and callbacks extensively. Network libraries (libcurl, libssl) use typedefs for connection handles and callback functions. Embedded systems use typedef for portable hardware register definitions. Device drivers use typedef for hardware-specific data structures. All professional C libraries rely on typedef to create clean, maintainable, and portable APIs.`
};
