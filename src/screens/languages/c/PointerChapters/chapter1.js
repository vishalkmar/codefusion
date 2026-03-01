// Chapter 1: Pointer Basics - Complete Practical Guide
export const pointerChapter1 = {
  id: 'pointer_basics',
  title: 'Chapter 1: Pointer Basics - Understanding Memory Addresses',
  description: 'Learn what pointers are, how they store addresses, declaration, and initialization with practical examples',
  info: `Pointers are fundamental to C programming. A pointer is a variable that stores the memory address of another variable. Understanding pointers is crucial for dynamic memory allocation, function manipulation, and working with complex data structures.

**What is a Pointer?**
A pointer is a variable that holds the memory address of another variable. In C, every variable occupies memory space. A pointer variable stores the location (address) of that memory space.

**Why Use Pointers?**
- **Dynamic Memory Allocation**: Allocate memory at runtime (malloc, calloc)
- **Function Parameters**: Pass variables by reference to modify them in functions
- **Arrays and Strings**: Work efficiently with arrays and strings
- **Data Structures**: Build complex structures like linked lists, trees, graphs
- **Multiple Return Values**: Return multiple values from functions

**Memory Anatomy:**
When you declare a variable, C allocates memory for it:
- Variable name: Just a reference to memory
- Variable value: The data stored at that address
- Memory address: Location where data is stored
- Pointer: Stores this address`,

  useCases: [
    { case: 'Dynamic Arrays', example: 'Create arrays of unknown size at runtime using malloc' },
    { case: 'Linked Lists', example: 'Build data structures where nodes point to next node using pointers' },
    { case: 'Function Parameters', example: 'Pass variables by reference to modify them inside functions' },
    { case: 'File Handling', example: 'Work with FILE pointers to read/write files' },
    { case: 'Callback Functions', example: 'Pass function pointers to other functions' },
    { case: 'String Manipulation', example: 'Efficiently process and modify strings using char pointers' }
  ],

  features: [
    { feature: 'Address Storage', explanation: 'Pointers store memory addresses, not values', example: 'int *ptr; stores address of an int' },
    { feature: '& (Address-of) Operator', explanation: 'Gets memory address of a variable', example: '&variable returns its address' },
    { feature: '* (Dereference) Operator', explanation: 'Accesses value at address stored in pointer', example: '*ptr gives value at ptr\'s address' },
    { feature: 'NULL Pointer', explanation: 'Pointer pointing to nothing, safer than uninitialized', example: 'int *ptr = NULL;' },
    { feature: 'Pointer Declaration', explanation: 'Syntax: datatype *ptrName;', example: 'int *p; double *d; char *c;' },
    { feature: 'Initialization', explanation: 'Pointer must point to valid memory before use', example: 'int x = 5; int *p = &x;' },
    { feature: 'Pointer Type', explanation: 'Pointer types match variable types they point to', example: 'int* for int variables, char* for char' }
  ],

  types: [
    {
      type: 'Integer Pointer',
      definition: 'Pointer pointing to an integer variable',
      syntax: 'int *ptr; or int* ptr;',
      explanation: 'Both notations are equivalent. Stores address of int.'
    },
    {
      type: 'Character Pointer',
      definition: 'Pointer pointing to a character or string',
      syntax: 'char *ptr;',
      explanation: 'Commonly used for string manipulation and handling.'
    },
    {
      type: 'Float/Double Pointer',
      definition: 'Pointer pointing to floating-point numbers',
      syntax: 'float *ptr; double *ptr;',
      explanation: 'Used for scientific calculations and precision data.'
    },
    {
      type: 'Void Pointer',
      definition: 'Generic pointer that can point to any data type',
      syntax: 'void *ptr;',
      explanation: 'Must be cast to specific type before dereferencing.'
    }
  ],

  sections: [
    {
      sectionTitle: 'Memory and Addressing Concepts',
      sectionDescription: 'Understanding how memory addresses work in C',
      content: 'In C, memory is like an array of bytes. Each byte has a unique address (0x1000, 0x1001, etc.). When you declare a variable, it occupies multiple bytes (int = 4 bytes). The address of a variable points to the first byte. Pointers store these addresses so you can access variables indirectly.'
    },
    {
      sectionTitle: 'Pointer Size vs Data Size',
      sectionDescription: 'Important distinction between pointer and data sizes',
      content: 'All pointers have the same size (typically 8 bytes on 64-bit systems), regardless of what they point to. int *p and double *p both occupy 8 bytes. However, when dereferenced, they interpret data differently based on type.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Declaring and Initializing Pointers',
      code: `#include <stdio.h>

int main() {
    // Declare variables
    int age = 25;
    double salary = 50000.50;
    char grade = 'A';
    
    // Declare pointers
    int *pAge;
    double *pSalary;
    char *pGrade;
    
    // Initialize pointers with variable addresses
    pAge = &age;          // pAge now stores address of age
    pSalary = &salary;    // pSalary now stores address of salary
    pGrade = &grade;      // pGrade now stores address of grade
    
    printf("--- Variables ---\\n");
    printf("age = %d\\n", age);
    printf("salary = %.2f\\n", salary);
    printf("grade = %c\\n\\n", grade);
    
    printf("--- Pointers ---\\n");
    printf("pAge stores: %p (address)\\n", (void*)pAge);
    printf("pSalary stores: %p (address)\\n", (void*)pSalary);
    printf("pGrade stores: %p (address)\\n\\n", (void*)pGrade);
    
    printf("--- Dereferencing Pointers ---\\n");
    printf("*pAge = %d (value at pAge)\\n", *pAge);
    printf("*pSalary = %.2f (value at pSalary)\\n", *pSalary);
    printf("*pGrade = %c (value at pGrade)\\n", *pGrade);
    
    return 0;
}`,
      explanation: [
        'Variables store actual values (age=25, salary=50000.50)',
        'Pointers store memory addresses of those variables',
        '& operator gets the address: &age is address of age variable',
        'Initialize pointer: pAge = &age makes pAge point to age',
        '%p format specifier prints memory address in hexadecimal',
        '* operator dereferences: *pAge gives value at that address (25)',
        'Type matters: int pointer for int, double pointer for double'
      ],
      output: '--- Variables ---\nage = 25\nsalary = 50000.50\ngrade = A\n\n--- Pointers ---\npAge stores: 0x7ffc1a2c (address)\npSalary stores: 0x7ffc1a38 (address)\npGrade stores: 0x7ffc1a47 (address)\n\n--- Dereferencing Pointers ---\n*pAge = 25 (value at pAge)\n*pSalary = 50000.50 (value at pSalary)\n*pGrade = A (value at pGrade)'
    },

    {
      example: 'Example 2: Address-of (&) and Dereference (*) Operators',
      code: `#include <stdio.h>

int main() {
    int num = 100;
    int *ptr = &num;  // ptr points to num
    
    printf("--- Understanding & and * operators ---\\n\\n");
    
    // & operator - get address
    printf("num = %d\\n", num);
    printf("&num = %p (address of num)\\n\\n", (void*)&num);
    
    printf("ptr = %p (stores address of num)\\n", (void*)ptr);
    printf("&ptr = %p (address of ptr itself)\\n\\n", (void*)&ptr);
    
    // * operator - dereference
    printf("*ptr = %d (value at ptr's address = value of num)\\n\\n", *ptr);
    
    // Visual representation
    printf("--- Memory Layout ---\\n");
    printf("Memory addr   | Variable | Value\\n");
    printf("%p | ptr      | %p\\n", (void*)&ptr, (void*)ptr);
    printf("%p | num      | %d\\n", (void*)&num, num);
    printf("                      |\\n");
    printf("                      ptr points here (num's address)\\n");
    
    return 0;
}`,
      explanation: [
        '& operator: Address-of operator, returns memory address of variable',
        '*ptr: Dereference operator, accesses value at address stored in ptr',
        'ptr stores address of num: &num',
        '*ptr retrieves value at that address: the value of num',
        'ptr has its own address: &ptr (different from &num)',
        'Think of ptr as a sign pointing to a house (num variable)',
        '&num = house address, *ptr = go to house and get value'
      ],
      output: '--- Understanding & and * operators ---\n\nnum = 100\n&num = 0x7ffc1a2c (address of num)\n\nptr = 0x7ffc1a2c (stores address of num)\n&ptr = 0x7ffc1a38 (address of ptr itself)\n\n*ptr = 100 (value at ptr\'s address = value of num)\n\n--- Memory Layout ---\nMemory addr   | Variable | Value\n0x7ffc1a38  | ptr      | 0x7ffc1a2c\n0x7ffc1a2c  | num      | 100'
    },

    {
      example: 'Example 3: Modifying Variables Through Pointers',
      code: `#include <stdio.h>

int main() {
    int value = 50;
    int *ptr = &value;
    
    printf("Initial state:\\n");
    printf("value = %d\\n", value);
    printf("*ptr = %d\\n\\n", *ptr);
    
    // Modify original variable directly
    printf("Modifying through direct assignment...\\n");
    value = 100;
    printf("After value = 100:\\n");
    printf("value = %d\\n", value);
    printf("*ptr = %d (automatically reflects change)\\n\\n", *ptr);
    
    // Modify through pointer
    printf("Modifying through pointer dereference...\\n");
    *ptr = 200;
    printf("After *ptr = 200:\\n");
    printf("value = %d (original variable is modified!)\\n", value);
    printf("*ptr = %d\\n\\n", *ptr);
    
    // Arithmetic on dereferenced value
    printf("Arithmetic operations on *ptr:\\n");
    *ptr = *ptr + 50;
    printf("After *ptr = *ptr + 50:\\n");
    printf("value = %d\\n", value);
    printf("*ptr = %d\\n", *ptr);
    
    return 0;
}`,
      explanation: [
        'Both value = 100 and *ptr = 100 modify the same memory location',
        'Pointer and variable point to same data - changes visible both ways',
        '*ptr = 200 modifies the variable that ptr points to (value)',
        'When ptr points to value, they share same memory location',
        'Arithmetic on *ptr like *ptr = *ptr + 50 works as expected',
        'This is foundation of pass-by-reference in functions',
        'Critical: Pointer must point to valid memory before use'
      ],
      output: 'Initial state:\nvalue = 50\n*ptr = 50\n\nModifying through direct assignment...\nAfter value = 100:\nvalue = 100\n*ptr = 100 (automatically reflects change)\n\nModifying through pointer dereference...\nAfter *ptr = 200:\nvalue = 200 (original variable is modified!)\n*ptr = 200\n\nArithmetic operations on *ptr:\nAfter *ptr = *ptr + 50:\nvalue = 250\n*ptr = 250'
    },

    {
      example: 'Example 4: NULL Pointer - Safer Uninitialized Pointers',
      code: `#include <stdio.h>

int main() {
    // Uninitialized pointer (DANGEROUS - contains garbage address)
    // int *badPtr;  // DON'T USE - undefined behavior
    
    // Properly initialized to NULL
    int *safePtr = NULL;
    int value = 42;
    
    printf("--- NULL Pointer Concept ---\\n\\n");
    
    // Check if pointer is NULL
    printf("Before assignment:\\n");
    printf("safePtr = %p\\n", (void*)safePtr);
    printf("safePtr == NULL: %s\\n\\n", (safePtr == NULL) ? "YES (safe)" : "NO");
    
    // Assigning valid address
    safePtr = &value;
    printf("After safePtr = &value:\\n");
    printf("safePtr = %p\\n", (void*)safePtr);
    printf("safePtr == NULL: %s\\n", (safePtr == NULL) ? "YES" : "NO (valid)");
    printf("*safePtr = %d\\n\\n", *safePtr);
    
    // Setting back to NULL
    safePtr = NULL;
    printf("After safePtr = NULL:\\n");
    printf("safePtr = %p\\n", (void*)safePtr);
    printf("Safe to check: if safePtr == NULL then don't use\\n");
    printf("Prevents accessing invalid memory!\\n");
    
    return 0;
}`,
      explanation: [
        'NULL is special constant representing "no address"',
        'Uninitialized pointers contain garbage (undefined behavior)',
        'Always initialize pointers to NULL or valid address',
        'Check if (ptr == NULL) before dereferencing',
        'Dereferencing NULL pointer causes segmentation fault (crash)',
        '*NULL is undefined and will crash program',
        'NULL = 0x0 address, always safe to check against'
      ],
      output: '--- NULL Pointer Concept ---\n\nBefore assignment:\nsafePtr = (nil)\nsafePtr == NULL: YES (safe)\n\nAfter safePtr = &value:\nsafePtr = 0x7ffc1a2c\nsafePtr == NULL: NO (valid)\n*safePtr = 42\n\nAfter safePtr = NULL:\nsafePtr = (nil)\nSafe to check: if safePtr == NULL then don\'t use\nPrevents accessing invalid memory!'
    },

    {
      example: 'Example 5: Different Pointer Types',
      code: `#include <stdio.h>

int main() {
    // Different variable types
    int intVar = 100;
    float floatVar = 3.14f;
    double doubleVar = 2.71828;
    char charVar = 'X';
    
    // Pointers to different types
    int *pInt = &intVar;
    float *pFloat = &floatVar;
    double *pDouble = &doubleVar;
    char *pChar = &charVar;
    
    printf("--- Variable Types and Their Pointers ---\\n\\n");
    
    printf("Integer Variable and Pointer:\\n");
    printf("  intVar = %d\\n", intVar);
    printf("  *pInt = %d\\n\\n", *pInt);
    
    printf("Float Variable and Pointer:\\n");
    printf("  floatVar = %.2f\\n", floatVar);
    printf("  *pFloat = %.2f\\n\\n", *pFloat);
    
    printf("Double Variable and Pointer:\\n");
    printf("  doubleVar = %.5f\\n", doubleVar);
    printf("  *pDouble = %.5f\\n\\n", *pDouble);
    
    printf("Character Variable and Pointer:\\n");
    printf("  charVar = %c\\n", charVar);
    printf("  *pChar = %c\\n\\n", *pChar);
    
    printf("--- Pointer Sizes (All Typically 8 bytes on 64-bit) ---\\n");
    printf("sizeof(int*) = %lu bytes\\n", sizeof(int*));
    printf("sizeof(float*) = %lu bytes\\n", sizeof(float*));
    printf("sizeof(double*) = %lu bytes\\n", sizeof(double*));
    printf("sizeof(char*) = %lu bytes\\n", sizeof(char*));
    
    return 0;
}`,
      explanation: [
        'Each data type has corresponding pointer type: int*, float*, etc.',
        'Pointer type must match variable type for type safety',
        'All pointers typically same size (8 bytes on 64-bit systems)',
        'Size difference is in data type, not pointer itself',
        'int *pInt points to int (4 bytes), stores that address',
        'double *pDouble points to double (8 bytes), stores that address',
        'Type of pointer determines how dereferenced data is interpreted'
      ],
      output: '--- Variable Types and Their Pointers ---\n\nInteger Variable and Pointer:\n  intVar = 100\n  *pInt = 100\n\nFloat Variable and Pointer:\n  floatVar = 3.14\n  *pFloat = 3.14\n\nDouble Variable and Pointer:\n  doubleVar = 2.71828\n  *pDouble = 2.71828\n\nCharacter Variable and Pointer:\n  charVar = X\n  *pChar = X\n\n--- Pointer Sizes (All Typically 8 bytes on 64-bit) ---\nsizeof(int*) = 8 bytes\nsizeof(float*) = 8 bytes\nsizeof(double*) = 8 bytes\nsizeof(char*) = 8 bytes'
    },

    {
      example: 'Example 6: Pointer to Pointer (Basics)',
      code: `#include <stdio.h>

int main() {
    int num = 50;
    int *ptr = &num;        // ptr points to num
    int **ptrPtr = &ptr;    // ptrPtr points to ptr
    
    printf("--- Understanding Pointer to Pointer ---\\n\\n");
    
    printf("Original variable:\\n");
    printf("num = %d\\n\\n", num);
    
    printf("Pointer to num:\\n");
    printf("ptr = %p (stores address of num)\\n", (void*)ptr);
    printf("*ptr = %d (value at that address)\\n\\n", *ptr);
    
    printf("Pointer to Pointer:\\n");
    printf("ptrPtr = %p (stores address of ptr)\\n", (void*)ptrPtr);
    printf("*ptrPtr = %p (dereferencing once gives ptr's value)\\n", (void*)*ptrPtr);
    printf("**ptrPtr = %d (dereferencing twice gives num's value)\\n\\n", **ptrPtr);
    
    printf("--- Memory Layout ---\\n");
    printf("Address    | Variable | Contents\\n");
    printf("%p | num      | %d\\n", (void*)&num, num);
    printf("%p | ptr      | %p\\n", (void*)&ptr, (void*)ptr);
    printf("%p | ptrPtr   | %p\\n", (void*)ptrPtr, (void*)*ptrPtr);
    printf("                  |\\n");
    printf("                  ptrPtr -> ptr -> num\\n");
    
    return 0;
}`,
      explanation: [
        'Pointer-to-pointer: A pointer that stores address of another pointer',
        'Declaration: int **ptrPtr (two asterisks)',
        'ptrPtr points to ptr, ptr points to num',
        '*ptrPtr gives ptr (the pointer), **ptrPtr gives num (the value)',
        'Chain of indirection: ptrPtr -> ptr -> num -> 50',
        'Each * removes one level of indirection',
        'Useful for dynamic 2D arrays and complex structures'
      ],
      output: '--- Understanding Pointer to Pointer ---\n\nOriginal variable:\nnum = 50\n\nPointer to num:\nptr = 0x7ffc1a2c (stores address of num)\n*ptr = 50 (value at that address)\n\nPointer to Pointer:\nptrPtr = 0x7ffc1a38 (stores address of ptr)\n*ptrPtr = 0x7ffc1a2c (dereferencing once gives ptr\'s value)\n**ptrPtr = 50 (dereferencing twice gives num\'s value)\n\n--- Memory Layout ---\nAddress    | Variable | Contents\n0x7ffc1a2c | num      | 50\n0x7ffc1a38 | ptr      | 0x7ffc1a2c\n0x7ffc1a40 | ptrPtr   | 0x7ffc1a38'
    },

    {
      example: 'Example 7: Comparing Pointers',
      code: `#include <stdio.h>

int main() {
    int a = 10, b = 20, c = 10;
    int *p1 = &a;
    int *p2 = &b;
    int *p3 = &a;  // Points to same variable as p1
    int *p4 = NULL;
    
    printf("--- Pointer Comparisons ---\\n\\n");
    
    printf("Variables: a=%d, b=%d, c=%d\\n", a, b, c);
    printf("p1 points to a: %p\\n", (void*)p1);
    printf("p2 points to b: %p\\n", (void*)p2);
    printf("p3 points to a: %p\\n", (void*)p3);
    printf("p4 = NULL: %p\\n\\n", (void*)p4);
    
    // Comparing pointer values (addresses)
    printf("Address Comparisons:\\n");
    printf("p1 == p3: %s (both point to same variable)\\n", 
           (p1 == p3) ? "TRUE" : "FALSE");
    printf("p1 == p2: %s (point to different variables)\\n", 
           (p1 == p2) ? "TRUE" : "FALSE");
    printf("p1 != p2: %s\\n", (p1 != p2) ? "TRUE" : "FALSE");
    
    // Comparing with NULL
    printf("\\nNULL Comparisons:\\n");
    printf("p1 == NULL: %s\\n", (p1 == NULL) ? "TRUE" : "FALSE");
    printf("p4 == NULL: %s\\n", (p4 == NULL) ? "TRUE" : "FALSE");
    
    // Comparing dereferenced values (what they point to)
    printf("\\nValue Comparisons (dereferenced):\\n");
    printf("*p1 == *p3: %s (both point to variable with value %d)\\n", 
           (*p1 == *p3) ? "TRUE" : "FALSE", *p1);
    printf("*p1 == *p2: %s (*p1=%d, *p2=%d)\\n", 
           (*p1 == *p2) ? "TRUE" : "FALSE", *p1, *p2);
    printf("*a == c: %s (values are both 10)\\n", 
           (a == c) ? "TRUE" : "FALSE");
    
    return 0;
}`,
      explanation: [
        'p1 == p3: Compares addresses, true if both point to same location',
        'p1 == p2: Compares addresses, false because they point to different variables',
        'Important: Compare addresses (pointers) vs values (dereferenced)',
        'p1 == NULL: Safely check if pointer is initialized',
        '*p1 == *p2: Compares values at addresses, not addresses themselves',
        'Address comparison returns true only for same memory location',
        'Value comparison depends on what pointers point to'
      ],
      output: '--- Pointer Comparisons ---\n\nVariables: a=10, b=20, c=10\np1 points to a: 0x7ffc1a2c\np2 points to b: 0x7ffc1a30\np3 points to a: 0x7ffc1a2c\np4 = NULL: (nil)\n\nAddress Comparisons:\np1 == p3: TRUE (both point to same variable)\np1 == p2: FALSE (point to different variables)\np1 != p2: TRUE\n\nNULL Comparisons:\np1 == NULL: FALSE\np4 == NULL: TRUE\n\nValue Comparisons (dereferenced):\n*p1 == *p3: TRUE (both point to variable with value 10)\n*p1 == *p2: FALSE (*p1=10, *p2=20)\n*a == c: TRUE (values are both 10)'
    },

    {
      example: 'Example 8: Common Pointer Mistakes and Prevention',
      code: `#include <stdio.h>

int main() {
    printf("--- Common Pointer Mistakes ---\\n\\n");
    
    // MISTAKE 1: Using uninitialized pointer
    printf("Mistake 1: Uninitialized Pointer\\n");
    int *badPtr;  // Contains garbage address
    printf("badPtr not initialized: %p (garbage!)\\n", (void*)badPtr);
    printf("NEVER dereference: *badPtr = ... //CRASH!\\n\\n");
    
    // CORRECT: Initialize to NULL
    int *goodPtr = NULL;
    printf("Correct: goodPtr = NULL\\n");
    printf("goodPtr = %p (safe)\\n\\n", (void*)goodPtr);
    
    // MISTAKE 2: Pointer arithmetic without valid data
    printf("Mistake 2: Invalid Pointer Arithmetic\\n");
    int data = 100;
    int *ptr = &data;
    printf("ptr = %p\\n", (void*)ptr);
    printf("ptr + 1 = %p (next int address, but not allocated!)\\n", (void*)(ptr + 1));
    printf("Accessing *(ptr + 1) is UNSAFE!\\n\\n");
    
    // CORRECT: Work within valid array bounds
    printf("Correct: Use array for valid multiple elements\\n");
    int array[3] = {10, 20, 30};
    int *aPtr = array;
    printf("aPtr = %p\\n", (void*)aPtr);
    printf("*(aPtr + 0) = %d (valid)\\n", *(aPtr + 0));
    printf("*(aPtr + 1) = %d (valid)\\n", *(aPtr + 1));
    printf("*(aPtr + 2) = %d (valid)\\n\\n", *(aPtr + 2));
    
    // MISTAKE 3: Type mismatch
    printf("Mistake 3: Type Mismatch\\n");
    int intVal = 65;
    int *intPtr = &intVal;
    // char *charPtr = intPtr; // WRONG - type mismatch
    printf("int *intPtr = &intVal is correct\\n");
    printf("Don't assign int* to char* without casting\\n");
    
    return 0;
}`,
      explanation: [
        'Uninitialized pointer: Initialize to NULL or valid address always',
        'Dereferencing uninitialized pointer: Accesses random memory (crash)',
        'Pointer arithmetic: Only valid within allocated/declared memory',
        'Accessing out-of-bounds: Undefined behavior and dangerous',
        'Type casting: Be careful when assigning pointers of different types',
        'Solution: Always initialize, always check bounds, use const when appropriate',
        'Prevention: Compiler warnings help catch many pointer errors'
      ],
      output: '--- Common Pointer Mistakes ---\n\nMistake 1: Uninitialized Pointer\nbadPtr not initialized: 0x7ffc1a50 (garbage!)\nNEVER dereference: *badPtr = ... //CRASH!\n\nCorrect: goodPtr = NULL\ngoodPtr = (nil) (safe)\n\nMistake 2: Invalid Pointer Arithmetic\nptr = 0x7ffc1a2c\nptr + 1 = 0x7ffc1a30 (next int address, but not allocated!)\nAccessing *(ptr + 1) is UNSAFE!\n\nCorrect: Use array for valid multiple elements\naPtr = 0x7ffc1a34\n*(aPtr + 0) = 10 (valid)\n*(aPtr + 1) = 20 (valid)\n*(aPtr + 2) = 30 (valid)'
    },

    {
      example: 'Example 9: Void Pointer - The Generic Pointer',
      code: `#include <stdio.h>

int main() {
    int intVal = 100;
    float floatVal = 3.14f;
    char charVal = 'Z';
    
    // Void pointers can point to any type
    void *voidPtr;
    
    printf("--- Void Pointer (Generic Pointer) ---\\n\\n");
    
    printf("Void pointer pointing to int:\\n");
    voidPtr = &intVal;
    printf("voidPtr = %p\\n", voidPtr);
    printf("(int*)voidPtr = %d (cast to int* before using)\\n\\n", *(int*)voidPtr);
    
    printf("Same void pointer pointing to float:\\n");
    voidPtr = &floatVal;
    printf("voidPtr = %p\\n", voidPtr);
    printf("(float*)voidPtr = %.2f (cast to float* before using)\\n\\n", *(float*)voidPtr);
    
    printf("Same void pointer pointing to char:\\n");
    voidPtr = &charVal;
    printf("voidPtr = %p\\n", voidPtr);
    printf("(char*)voidPtr = %c (cast to char* before using)\\n\\n", *(char*)voidPtr);
    
    printf("--- Important Notes ---\\n");
    printf("1. Cannot dereference void* directly: *voidPtr //ERROR\\n");
    printf("2. Must cast first: *(int*)voidPtr, *(float*)voidPtr\\n");
    printf("3. Used in malloc, calloc for dynamic memory\\n");
    printf("4. Used in functions that work with any type\\n");
    
    return 0;
}`,
      explanation: [
        'void* is generic pointer type that can point to any data type',
        'Cannot dereference void* directly - must cast to specific type',
        'Cast syntax: (type*)voidPtr to convert to specific pointer type',
        '*(int*)voidPtr accesses value as integer',
        '*(float*)voidPtr accesses value as float',
        'malloc returns void*, you cast it: (int*)malloc(...)',
        'Useful for generic functions but requires type awareness'
      ],
      output: '--- Void Pointer (Generic Pointer) ---\n\nVoid pointer pointing to int:\nvoidPtr = 0x7ffc1a2c\n(int*)voidPtr = 100 (cast to int* before using)\n\nSame void pointer pointing to float:\nvoidPtr = 0x7ffc1a38\n(float*)voidPtr = 3.14 (cast to float* before using)\n\nSame void pointer pointing to char:\nvoidPtr = 0x7ffc1a44\n(char*)voidPtr = Z (cast to char* before using)\n\n--- Important Notes ---\n1. Cannot dereference void* directly: *voidPtr //ERROR\n2. Must cast first: *(int*)voidPtr, *(float*)voidPtr\n3. Used in malloc, calloc for dynamic memory\n4. Used in functions that work with any type'
    },

    {
      example: 'Example 10: Practical - Function to Swap Two Variables Using Pointers',
      code: `#include <stdio.h>

// Function using pointers to swap values
void swapValues(int *a, int *b) {
    printf("Before swap: a=%d, b=%d\\n", *a, *b);
    
    // Temporary variable to hold value
    int temp = *a;
    *a = *b;
    *b = temp;
    
    printf("After swap: a=%d, b=%d\\n", *a, *b);
}

// Demonstrating pass-by-reference
void increment(int *value) {
    printf("Inside function: *value = %d\\n", *value);
    *value = *value + 1;
    printf("After increment: *value = %d\\n", *value);
}

int main() {
    printf("--- Practical Pointer Usage ---\\n\\n");
    
    printf("1. Swapping Two Variables:\\n");
    int x = 10, y = 20;
    printf("Before: x=%d, y=%d\\n", x, y);
    swapValues(&x, &y);
    printf("Back in main: x=%d, y=%d\\n\\n", x, y);
    
    printf("2. Modifying Variable in Function:\\n");
    int num = 50;
    printf("Before: num=%d\\n", num);
    increment(&num);
    printf("Back in main: num=%d\\n\\n", num);
    
    printf("3. Why Pointers Matter:\\n");
    printf("Without pointers: Can't modify original variable in function\\n");
    printf("With pointers: Function modifies original variable directly\\n");
    printf("This is pass-by-reference, not pass-by-value\\n");
    
    return 0;
}`,
      explanation: [
        'swapValues function receives addresses, not values',
        '*a and *b allow direct access to original variables',
        'Changes to *a and *b affect x and y in main',
        'Pass-by-reference: Function gets access to original data',
        'temp variable stores *a temporarily for swapping',
        'Without pointers, swap in function wouldn\'t affect caller',
        'Pointers enable functions to modify caller\'s variables',
        'Foundation of dynamic memory and complex data structures'
      ],
      output: '--- Practical Pointer Usage ---\n\n1. Swapping Two Variables:\nBefore: x=10, y=20\nBefore swap: a=10, b=20\nAfter swap: a=20, b=10\nBack in main: x=20, y=10\n\n2. Modifying Variable in Function:\nBefore: num=50\nInside function: *value = 50\nAfter increment: *value = 51\nBack in main: num=51\n\n3. Why Pointers Matter:\nWithout pointers: Can\'t modify original variable in function\nWith pointers: Function modifies original variable directly\nThis is pass-by-reference, not pass-by-value'
    }
  ],

  keyPoints: [
    'Pointer is a variable that stores memory address of another variable',
    '& (address-of) operator gets address of a variable',
    '* (dereference) operator accesses value at pointer address',
    'All pointers have same size regardless of what they point to',
    'Initialize pointers to NULL or valid address, never use uninitialized',
    'Pointer type must match variable type: int* for int, char* for char',
    'Dereferencing NULL pointer or invalid address causes crash',
    'Pointer enables pass-by-reference: modifications affect original variable',
    'void* is generic pointer, must cast before using',
    'Pointers are foundation for dynamic memory and data structures'
  ]
};
