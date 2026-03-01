// Chapter 2: Address & Dereference - Deep Dive
export const pointerChapter2 = {
  id: 'pointer_address_deref',
  title: 'Chapter 2: Address (&) & Dereference (*) Operators - Complete Guide',
  description: 'Master the & and * operators: getting addresses, dereferencing pointers, and manipulating data through addresses',
  info: `Address-of (&) and Dereference (*) operators are the two most fundamental operators for pointer manipulation in C. Understanding them deeply is essential for effective pointer programming.

**Address-of Operator (&)**
The & operator returns the memory address of a variable. When you apply & to any variable, you get where that variable is stored in memory.

**Dereference Operator (*)**
The * operator accesses the data at the address stored in a pointer. If ptr contains address 0x1000, then *ptr gives the value stored at 0x1000.

**Key Concepts:**
- & and * are inverse operations
- &variable gives you a pointer
- *pointer gives you the value at that address
- Pointer operations don't change original data, they access it`,

  useCases: [
    { case: 'Function Parameters', example: 'Pass variables by reference to modify them: void modify(int *p)' },
    { case: 'Dynamic Memory', example: 'Access dynamically allocated memory: int *arr = malloc(...)' },
    { case: 'Data Structures', example: 'Build linked lists: node->next points to next node' },
    { case: 'Callbacks', example: 'Function pointers let functions call other functions' },
    { case: 'Arrays and Strings', example: 'Array name is pointer: int arr[] becomes int* in functions' },
    { case: 'Output Parameters', example: 'Functions return multiple values via pointers' }
  ],

  features: [
    { feature: 'Symmetry of & and *', explanation: 'Applying both: &(*ptr) = ptr, *(&var) = var', example: '&age = address, *(&age) = age' },
    { feature: 'Address Uniqueness', explanation: 'Each variable has unique address in memory', example: 'No two variables share same address' },
    { feature: 'Deref Read Access', explanation: '* allows reading value at address without modifying pointer', example: 'int val = *ptr; doesn\'t change ptr' },
    { feature: 'Deref Write Access', explanation: '* allows modifying value at address', example: '*ptr = 100; modifies original variable' },
    { feature: 'Pointer Cost', explanation: 'Using pointers has no performance cost compared to direct access', example: '*ptr vs variable have same speed' },
    { feature: 'Valid Address Required', explanation: '& works on any variable, but * requires valid address', example: 'int *p = &i; then *p is valid' }
  ],

  types: [
    {
      type: 'Simple Address-of Usage',
      definition: 'Getting address of stack variables',
      syntax: 'int *p = &variable;',
      explanation: 'Variable must be declared, address valid during variable\'s lifetime'
    },
    {
      type: 'Simple Dereference Usage',
      definition: 'Accessing value through valid pointer',
      syntax: 'int value = *pointer;',
      explanation: 'Pointer must point to valid memory allocated or stack variable'
    },
    {
      type: 'Chained Dereference',
      definition: 'Dereference multiple times for ptr-to-ptr',
      syntax: '**ptrPtr or *(*ptrPtr)',
      explanation: 'Each * dereferences one level'
    }
  ],

  sections: [
    {
      sectionTitle: 'Address Space in Memory',
      sectionDescription: 'Understanding how & operator maps variables to memory',
      content: 'Every running program has address space. Variables occupy specific locations. & gives that location. Think of memory as an apartment building - each byte has a unit number (address). Variables are objects stored in units. & gives unit number, variable gives object.'
    },
    {
      sectionTitle: 'Lifetime and Validity',
      sectionDescription: 'When addresses are valid to use',
      content: 'Stack variables: Address valid while in scope. Heap variables: Address valid until freed. Static variables: Address valid for program lifetime. Never use address of variable after it goes out of scope - dangling pointer!'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic & and * Operators',
      code: `#include <stdio.h>

int main() {
    int age = 30;
    int *ptr = &age;  // ptr stores address of age
    
    printf("--- Basic Address and Dereference ---\\n\\n");
    
    // Using & operator
    printf("age = %d\\n", age);
    printf("&age = %p (address of age)\\n\\n", (void*)&age);
    
    // Storing in pointer
    printf("ptr = %p (same as &age)\\n\\n", (void*)ptr);
    
    // Using * operator (dereference)
    printf("*ptr = %d (value at ptr's address)\\n", *ptr);
    printf("This equals age: %s\\n\\n", (*ptr == age) ? "YES" : "NO");
    
    // The symmetry
    printf("--- Symmetry of & and * ---\\n");
    printf("&age = %p\\n", (void*)&age);
    printf("ptr = %p (stores same address)\\n", (void*)ptr);
    printf("&(*ptr) = %p (dereference then take address = original address)\\n", (void*)&(*ptr));
    printf("*(&age) = %d (take address then dereference = original value)\\n", *(&age));
    
    return 0;
}`,
      explanation: [
        'age is variable with value 30 at some address',
        '&age gives memory address of age (e.g., 0x7ffc1a2c)',
        'ptr = &age: ptr now stores that address',
        '*ptr accesses value at address ptr points to (which is age)',
        '&(*ptr) dereferences ptr to get value, then takes address = &age',
        '*(&age) takes address of age, then dereferences = age',
        'Both symmetric operations: & and * are inverses'
      ],
      output: '--- Basic Address and Dereference ---\n\nage = 30\n&age = 0x7ffc1a2c (address of age)\n\nptr = 0x7ffc1a2c (same as &age)\n\n*ptr = 30 (value at ptr\'s address)\nThis equals age: YES\n\n--- Symmetry of & and * ---\n&age = 0x7ffc1a2c\nptr = 0x7ffc1a2c (stores same address)\n&(*ptr) = 0x7ffc1a2c (dereference then take address = original address)\n*(&age) = 30 (take address then dereference = original value)'
    },

    {
      example: 'Example 2: Modifying Through Dereference',
      code: `#include <stdio.h>

int main() {
    int balance = 1000;
    int *pBalance = &balance;
    
    printf("--- Modifying Values Through Pointers ---\\n\\n");
    
    printf("Initial state:\\n");
    printf("balance = %d\\n", balance);
    printf("*pBalance = %d\\n\\n", *pBalance);
    
    // Method 1: Direct modification
    printf("Method 1 - Direct assignment:\\n");
    balance = 1500;
    printf("After balance = 1500:\\n");
    printf("balance = %d\\n", balance);
    printf("*pBalance = %d (auto-reflects)\\n\\n", *pBalance);
    
    // Method 2: Pointer modification
    printf("Method 2 - Pointer dereference:\\n");
    *pBalance = 2000;
    printf("After *pBalance = 2000:\\n");
    printf("balance = %d (original modified!)\\n", balance);
    printf("*pBalance = %d\\n\\n", *pBalance);
    
    // Method 3: Arithmetic through pointer
    printf("Method 3 - Arithmetic operations:\\n");
    *pBalance = *pBalance + 500;
    printf("After *pBalance = *pBalance + 500:\\n");
    printf("balance = %d\\n", balance);
    printf("*pBalance = %d\\n", *pBalance);
    
    return 0;
}`,
      explanation: [
        '*pBalance = 2000 modifies the data at address pBalance stores',
        'Since pBalance stores &balance, this modifies balance',
        'Both balance and *pBalance refer to same memory location',
        'Arithmetic: *pBalance = *pBalance + 500 reads, adds, writes back',
        'Equivalent to balance = balance + 500',
        'This is pass-by-reference in action',
        'Both ways of accessing same variable reflect changes'
      ],
      output: '--- Modifying Values Through Pointers ---\n\nInitial state:\nbalance = 1000\n*pBalance = 1000\n\nMethod 1 - Direct assignment:\nAfter balance = 1500:\nbalance = 1500\n*pBalance = 1500 (auto-reflects)\n\nMethod 2 - Pointer dereference:\nAfter *pBalance = 2000:\nbalance = 2000 (original modified!)\n*pBalance = 2000\n\nMethod 3 - Arithmetic operations:\nAfter *pBalance = *pBalance + 500:\nbalance = 2500\n*pBalance = 2500'
    },

    {
      example: 'Example 3: Multiple Pointers to Same Variable',
      code: `#include <stdio.h>

int main() {
    int score = 100;
    int *p1 = &score;
    int *p2 = &score;
    int *p3 = &score;
    
    printf("--- Multiple Pointers to One Variable ---\\n\\n");
    
    printf("Pointers p1, p2, p3 all point to score:\\n");
    printf("p1 = %p\\n", (void*)p1);
    printf("p2 = %p\\n", (void*)p2);
    printf("p3 = %p (all same address)\\n\\n", (void*)p3);
    
    printf("Initial: score = %d\\n", score);
    printf("*p1 = %d, *p2 = %d, *p3 = %d\\n\\n", *p1, *p2, *p3);
    
    // Modify through p1
    *p1 = 150;
    printf("After *p1 = 150:\\n");
    printf("score = %d\\n", score);
    printf("*p1 = %d, *p2 = %d, *p3 = %d\\n\\n", *p1, *p2, *p3);
    
    // Modify through p2
    *p2 = 200;
    printf("After *p2 = 200:\\n");
    printf("score = %d\\n", score);
    printf("*p1 = %d, *p2 = %d, *p3 = %d\\n\\n", *p1, *p2, *p3);
    
    // Modify through p3
    *p3 = *p3 + 50;
    printf("After *p3 = *p3 + 50:\\n");
    printf("score = %d\\n", score);
    printf("*p1 = %d, *p2 = %d, *p3 = %d\\n", *p1, *p2, *p3);
    
    return 0;
}`,
      explanation: [
        'Multiple pointers can point to same variable',
        'All have same value: address of score',
        'Dereferencing any gives same value (score)',
        'Modifying through any changes score for all',
        '*p1 = 150: Modifies score through p1',
        '*p2 = 200: Modifies score through p2 (overwrites)',
        'All pointers always reflect current value of score',
        'Useful for aliasing: multiple names for same data'
      ],
      output: '--- Multiple Pointers to One Variable ---\n\nPointers p1, p2, p3 all point to score:\np1 = 0x7ffc1a2c\np2 = 0x7ffc1a2c\np3 = 0x7ffc1a2c (all same address)\n\nInitial: score = 100\n*p1 = 100, *p2 = 100, *p3 = 100\n\nAfter *p1 = 150:\nscore = 150\n*p1 = 150, *p2 = 150, *p3 = 150\n\nAfter *p2 = 200:\nscore = 200\n*p1 = 200, *p2 = 200, *p3 = 200\n\nAfter *p3 = *p3 + 50:\nscore = 250\n*p1 = 250, *p2 = 250, *p3 = 250'
    },

    {
      example: 'Example 4: Pointer with Different Data Types',
      code: `#include <stdio.h>

int main() {
    // Different types
    int intVal = 42;
    float floatVal = 3.14159f;
    double doubleVal = 2.71828;
    char charVal = 'A';
    
    // Pointers to different types
    int *pInt = &intVal;
    float *pFloat = &floatVal;
    double *pDouble = &doubleVal;
    char *pChar = &charVal;
    
    printf("--- Address-of with Different Types ---\\n\\n");
    
    printf("Variable Addresses:\\n");
    printf("&intVal = %p (&int)\\n", (void*)&intVal);
    printf("&floatVal = %p (&float)\\n", (void*)&floatVal);
    printf("&doubleVal = %p (&double)\\n", (void*)&doubleVal);
    printf("&charVal = %p (&char)\\n\\n", (void*)&charVal);
    
    printf("Pointer Assignments:\\n");
    printf("pInt = %p (points to int)\\n", (void*)pInt);
    printf("pFloat = %p (points to float)\\n", (void*)pFloat);
    printf("pDouble = %p (points to double)\\n", (void*)pDouble);
    printf("pChar = %p (points to char)\\n\\n", (void*)pChar);
    
    printf("Dereferenced Values:\\n");
    printf("*pInt = %d\\n", *pInt);
    printf("*pFloat = %.5f\\n", *pFloat);
    printf("*pDouble = %.5f\\n", *pDouble);
    printf("*pChar = %c\\n\\n", *pChar);
    
    printf("Type-Safe Modifications:\\n");
    *pInt = 100;
    *pFloat = 1.41f;
    *pDouble = 1.73;
    *pChar = 'X';
    printf("After modifications:\\n");
    printf("intVal = %d\\n", intVal);
    printf("floatVal = %.5f\\n", floatVal);
    printf("doubleVal = %.5f\\n", doubleVal);
    printf("charVal = %c\\n", charVal);
    
    return 0;
}`,
      explanation: [
        'Address-of works with any data type',
        'Pointer type must match: int* for int, float* for float',
        'Type determines size and interpretation when dereferenced',
        '*pInt dereferences as integer (4 bytes typically)',
        '*pFloat dereferences as float (4 bytes)',
        '*pDouble dereferences as double (8 bytes)',
        '*pChar dereferences as character (1 byte)',
        'Type safety ensures correct interpretation of data'
      ],
      output: '--- Address-of with Different Types ---\n\nVariable Addresses:\n&intVal = 0x7ffc1a2c (&int)\n&floatVal = 0x7ffc1a30 (&float)\n&doubleVal = 0x7ffc1a38 (&double)\n&charVal = 0x7ffc1a40 (&char)\n\nPointer Assignments:\npInt = 0x7ffc1a2c (points to int)\npFloat = 0x7ffc1a30 (points to float)\npDouble = 0x7ffc1a38 (points to double)\npChar = 0x7ffc1a40 (points to char)\n\nDereferenced Values:\n*pInt = 42\n*pFloat = 3.14159\n*pDouble = 2.71828\n*pChar = A'
    },

    {
      example: 'Example 5: Function Parameters - Pass by Reference',
      code: `#include <stdio.h>

void addTen(int *num) {
    printf("Inside function - received address: %p\\n", (void*)num);
    printf("Before: *num = %d\\n", *num);
    *num = *num + 10;
    printf("After: *num = %d\\n", *num);
}

void modifyMultiple(int *a, int *b, int *c) {
    *a = *a * 2;
    *b = *b * 2;
    *c = *c * 2;
}

int main() {
    printf("--- Pass By Reference vs Pass By Value ---\\n\\n");
    
    printf("Example 1: Single Parameter\\n");
    int x = 50;
    printf("Before calling addTen: x = %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    addTen(&x);
    printf("After returning: x = %d\\n\\n", x);
    
    printf("Example 2: Multiple Parameters\\n");
    int a = 10, b = 20, c = 30;
    printf("Before: a=%d, b=%d, c=%d\\n", a, b, c);
    modifyMultiple(&a, &b, &c);
    printf("After: a=%d, b=%d, c=%d\\n", a, b, c);
    
    return 0;
}`,
      explanation: [
        'Function receives addresses using & operator',
        'Parameter int *num receives address of variable',
        '*num accesses original variable in caller\'s scope',
        'Modifications through * affect original variable',
        'Pass by reference vs pass by value difference',
        '& enables modifying caller\'s variables from function',
        'Essential for functions with multiple outputs',
        'Function can\'t modify caller\'s variable without pointer'
      ],
      output: '--- Pass By Reference vs Pass By Value ---\n\nExample 1: Single Parameter\nBefore calling addTen: x = 50\nAddress of x: 0x7ffc1a2c\nInside function - received address: 0x7ffc1a2c\nBefore: *num = 50\nAfter: *num = 60\nAfter returning: x = 60\n\nExample 2: Multiple Parameters\nBefore: a=10, b=20, c=30\nAfter: a=20, b=40, c=60'
    },

    {
      example: 'Example 6: Address Locations and Memory Layout',
      code: `#include <stdio.h>

int main() {
    int i = 10;
    float f = 3.14f;
    char c = 'Z';
    int arr[3] = {1, 2, 3};
    
    printf("--- Memory Layout and Addresses ---\\n\\n");
    
    printf("Stack Variables:\\n");
    printf("i (int, 4 bytes): address %p\\n", (void*)&i);
    printf("f (float, 4 bytes): address %p\\n", (void*)&f);
    printf("c (char, 1 byte): address %p\\n", (void*)&c);
    printf("arr[0]: address %p\\n", (void*)&arr[0]);
    printf("arr[1]: address %p\\n", (void*)&arr[1]);
    printf("arr[2]: address %p\\n\\n", (void*)&arr[2]);
    
    printf("Address Differences (spacing):\\n");
    printf("&f - &i = %ld bytes (int size)\\n", (long)((char*)&f - (char*)&i));
    printf("&c - &f = %ld bytes (float size)\\n", (long)((char*)&c - (char*)&f));
    printf("&arr[1] - &arr[0] = %ld bytes (int size)\\n", (long)((char*)&arr[1] - (char*)&arr[0]));
    printf("&arr[2] - &arr[1] = %ld bytes (int size)\\n", (long)((char*)&arr[2] - (char*)&arr[1]));
    
    return 0;
}`,
      explanation: [
        '& gives memory address which varies when program runs',
        'Variables allocated stack space in order (mostly)',
        'Array elements have consecutive addresses',
        'Address difference = data type size for arrays',
        '&arr[1] - &arr[0] equals sizeof(int)',
        'Useful for understanding pointer arithmetic',
        '(char*)cast for address arithmetic in bytes',
        'Layout may vary but relationships stay consistent'
      ],
      output: '--- Memory Layout and Addresses ---\n\nStack Variables:\ni (int, 4 bytes): address 0x7ffc1a2c\nf (float, 4 bytes): address 0x7ffc1a30\nc (char, 1 byte): address 0x7ffc1a34\narr[0]: address 0x7ffc1a38\narr[1]: address 0x7ffc1a3c\narr[2]: address 0x7ffc1a40\n\nAddress Differences (spacing):\n&f - &i = 4 bytes (int size)\n&c - &f = 4 bytes (float size)\n&arr[1] - &arr[0] = 4 bytes (int size)\n&arr[2] - &arr[1] = 4 bytes (int size)'
    },

    {
      example: 'Example 7: Accessing Struct Members Through Pointers',
      code: `#include <stdio.h>

struct Student {
    int id;
    float gpa;
    char grade;
};

int main() {
    struct Student s = {101, 3.75f, 'A'};
    struct Student *pStudent = &s;
    
    printf("--- Accessing Struct Members Through Pointers ---\\n\\n");
    
    printf("Direct Access:\\n");
    printf("s.id = %d\\n", s.id);
    printf("s.gpa = %.2f\\n", s.gpa);
    printf("s.grade = %c\\n\\n", s.grade);
    
    printf("Through Pointer (Method 1 - Dereference then dot):\\n");
    printf("(*pStudent).id = %d\\n", (*pStudent).id);
    printf("(*pStudent).gpa = %.2f\\n", (*pStudent).gpa);
    printf("(*pStudent).grade = %c\\n\\n", (*pStudent).grade);
    
    printf("Through Pointer (Method 2 - Arrow operator):\\n");
    printf("pStudent->id = %d\\n", pStudent->id);
    printf("pStudent->gpa = %.2f\\n", pStudent->gpa);
    printf("pStudent->grade = %c\\n\\n", pStudent->grade);
    
    printf("Modifying Through Pointer:\\n");
    pStudent->id = 102;
    pStudent->gpa = 3.90f;
    pStudent->grade = 'A';
    printf("After modification:\\n");
    printf("s.id = %d, s.gpa = %.2f, s.grade = %c\\n", s.id, s.gpa, s.grade);
    
    return 0;
}`,
      explanation: [
        '(*pStudent).member: Dereference pointer, then access member',
        'pStudent->member: Arrow operator shorthand for above',
        'Both methods access same struct member',
        'Arrow operator cleaner and more readable',
        'Modifications through pointer affect original struct',
        'Pointers to structs fundamental for linked lists, trees',
        'Type safety maintained - member types known at compile time',
        'Common pattern: pass struct pointers to functions'
      ],
      output: '--- Accessing Struct Members Through Pointers ---\n\nDirect Access:\ns.id = 101\ns.gpa = 3.75\ns.grade = A\n\nThrough Pointer (Method 1 - Dereference then dot):\n(*pStudent).id = 101\n(*pStudent).gpa = 3.75\n(*pStudent).grade = A\n\nThrough Pointer (Method 2 - Arrow operator):\npStudent->id = 101\npStudent->gpa = 3.75\npStudent->grade = A\n\nModifying Through Pointer:\nAfter modification:\ns.id = 102, s.gpa = 3.90, s.grade = A'
    },

    {
      example: 'Example 8: Returning Pointers from Functions',
      code: `#include <stdio.h>

// Return pointer to larger of two variables
int* larger(int *a, int *b) {
    if (*a > *b) {
        return a;
    } else {
        return b;
    }
}

// Return address of local static variable (safe)
int* getCount() {
    static int count = 0;
    count++;
    return &count;
}

int main() {
    printf("--- Returning Pointers from Functions ---\\n\\n");
    
    printf("Example 1: Returning pointer to function parameter\\n");
    int x = 50, y = 30;
    int *pLarger = larger(&x, &y);
    printf("x = %d, y = %d\\n", x, y);
    printf("Address of larger: %p\\n", (void*)pLarger);
    printf("Value at that address: %d\\n\\n", *pLarger);
    
    printf("Example 2: Returning pointer to static variable\\n");
    int *p1 = getCount();
    printf("First call: *p1 = %d\\n", *p1);
    
    int *p2 = getCount();
    printf("Second call: *p2 = %d, *p1 = %d\\n", *p2, *p1);
    printf("Both point to same variable: %s\\n", (p1 == p2) ? "YES" : "NO");
    
    return 0;
}`,
      explanation: [
        'Functions can return pointers to their parameters',
        'Returned pointer must point to valid memory',
        'Return pointer to parameter: safe (caller owns memory)',
        'DON\'T return pointer to local variables (they disappear)',
        'Can return pointer to static variables (live entire program)',
        'Can return pointer to heap memory (malloc)',
        'Function modifying through returned pointer affects original',
        'Essential for returning results and multiple outputs'
      ],
      output: '--- Returning Pointers from Functions ---\n\nExample 1: Returning pointer to function parameter\nx = 50, y = 30\nAddress of larger: 0x7ffc1a2c\nValue at that address: 50\n\nExample 2: Returning pointer to static variable\nFirst call: *p1 = 1\nSecond call: *p2 = 2, *p1 = 2\nBoth point to same variable: YES'
    },

    {
      example: 'Example 9: Common Mistakes with & and * Operators',
      code: `#include <stdio.h>

int main() {
    printf("--- Common & and * Mistakes ---\\n\\n");
    
    int num = 100;
    int *ptr = &num;
    
    printf("MISTAKE 1: Confusing & and *\\n");
    printf("&num = %p (address, not value!)\\n", (void*)&num);
    printf("*ptr = %d (value, not address!)\\n\\n", *ptr);
    
    printf("MISTAKE 2: Using * without & to get address\\n");
    printf("num = %d (wrong - this is value, not address)\\n", num);
    printf("&num = %p (correct - this is address)\\n\\n", (void*)&num);
    
    printf("MISTAKE 3: Not dereferencing pointer\\n");
    printf("ptr = %p (pointer address - probably not what you want)\\n", (void*)ptr);
    printf("*ptr = %d (correct - dereferenced value)\\n\\n", *ptr);
    
    printf("MISTAKE 4: Type mismatch\\n");
    float f = 3.14f;
    // float *pf = &num; // WRONG - trying to assign int* to float*
    float *pf = &f;  // CORRECT
    printf("pf correctly points to float variable\\n\\n");
    
    printf("MISTAKE 5: Dereferencing uninitialized pointer\\n");
    int *unInit;  // Contains garbage address
    printf("unInit = %p (garbage!)\\n", (void*)unInit);
    // *unInit = 50; // CRASH - undefined behavior
    printf("NEVER dereference uninitialized pointer!\\n");
    
    return 0;
}`,
      explanation: [
        'Always use & to get address of stack variable',
        'Always use * to access value at address',
        '&variable required before storing in pointer',
        '*pointer required to access stored value',
        'Forgetting * gives pointer address, not data',
        'Forgetting & tries to use value as address',
        'Type must match: int* for int, float* for float',
        'Uninitialized pointers contain garbage (undefined behavior)'
      ],
      output: '--- Common & and * Mistakes ---\n\nMISTAKE 1: Confusing & and *\n&num = 0x7ffc1a2c (address, not value!)\n*ptr = 100 (value, not address!)\n\nMISTAKE 2: Using * without & to get address\nnum = 100 (wrong - this is value, not address)\n&num = 0x7ffc1a2c (correct - this is address)\n\nMISTAKE 3: Not dereferencing pointer\nptr = 0x7ffc1a2c (pointer address - probably not what you want)\n*ptr = 100 (correct - dereferenced value)\n\nMISTAKE 5: Dereferencing uninitialized pointer\nunInit = 0x7ffc2000 (garbage!)\nNEVER dereference uninitialized pointer!'
    },

    {
      example: 'Example 10: Practical - Array Access Using Addresses',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("--- Array Access Using Pointers ---\\n\\n");
    
    printf("Traditional Index Access:\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    printf("\\n");
    
    printf("Using Pointer and Address-of:\\n");
    int *p = arr;  // arr decays to pointer to first element
    for (int i = 0; i < size; i++) {
        printf("*(arr + %d) = %d (address: %p)\\n", i, *(arr + i), (void*)&arr[i]);
    }
    printf("\\n");
    
    printf("Using Pointer and Increment:\\n");
    int *ptr = arr;
    for (int i = 0; i < size; i++) {
        printf("*ptr = %d (at address %p)\\n", *ptr, (void*)ptr);
        ptr++;
    }
    printf("\\n");
    
    printf("Sum of Array Using Pointers:\\n");
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += *(arr + i);
    }
    printf("Sum = %d\\n", sum);
    
    return 0;
}`,
      explanation: [
        'arr is pointer to first element (arr = &arr[0])',
        'arr + i points to i-th element',
        '*(arr + i) accesses i-th element (same as arr[i])',
        'arr[i] is syntactic sugar for *(arr + i)',
        'Pointer arithmetic: ptr++ moves to next element',
        '&arr[i] gives address of i-th element',
        'Array operations easily done with pointer arithmetic',
        'Foundation for arrays, strings, dynamic memory'
      ],
      output: '--- Array Access Using Pointers ---\n\nTraditional Index Access:\narr[0] = 10\narr[1] = 20\narr[2] = 30\narr[3] = 40\narr[4] = 50\n\nUsing Pointer and Address-of:\n*(arr + 0) = 10 (address: 0x7ffc1a2c)\n*(arr + 1) = 20 (address: 0x7ffc1a30)\n*(arr + 2) = 30 (address: 0x7ffc1a34)\n*(arr + 3) = 40 (address: 0x7ffc1a38)\n*(arr + 4) = 50 (address: 0x7ffc1a3c)\n\nUsing Pointer and Increment:\n*ptr = 10 (at address 0x7ffc1a2c)\n*ptr = 20 (at address 0x7ffc1a30)\n*ptr = 30 (at address 0x7ffc1a34)\n*ptr = 40 (at address 0x7ffc1a38)\n*ptr = 50 (at address 0x7ffc1a3c)\n\nSum of Array Using Pointers:\nSum = 150'
    }
  ],

  keyPoints: [
    '& (address-of) operator returns memory address of variable',
    '* (dereference) operator accesses value at pointer address',
    'Pointers and dereferencing are inverse: &(*p) = p, *(&v) = v',
    'Store address in pointer: int *ptr = &variable',
    'Access value through pointer: int val = *ptr',
    'Modify through pointer: *ptr = newValue modifies original',
    'Multiple pointers can point to same variable',
    'Pointer type must match variable type for type safety',
    'Function parameters with pointers enable pass-by-reference',
    'Array notation arr[i] equivalent to pointer notation *(arr + i)'
  ]
};
