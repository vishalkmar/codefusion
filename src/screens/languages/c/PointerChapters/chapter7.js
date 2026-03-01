// Chapter 7: Advanced Pointer Management and Common Pitfalls
export const pointerChapter7 = {
  id: 'pointer_pitfalls',
  title: 'Chapter 7: Advanced Pointer Management - Common Pitfalls and Best Practices',
  description: 'Master memory management, avoid dangling pointers, memory leaks, and learn pointer debugging techniques',
  info: `Pointer misuse is a major source of bugs in C. Understanding common pitfalls and best practices prevents crashes, memory leaks, and security vulnerabilities.

**Common Pointer Problems**
- Dangling pointers: pointer to freed memory
- Memory leaks: allocated memory not freed
- Buffer overflow: writing beyond allocated space
- Null pointer dereference: dereferencing NULL
- Uninitialized pointers: pointing to garbage

**Prevention Strategies**
- Always initialize pointers
- Check malloc() return value
- Free memory after use
- Avoid pointer arithmetic errors
- Use tools: Valgrind, sanitizers`,

  useCases: [
    { case: 'Memory Debugging', example: 'Find leaks with Valgrind' },
    { case: 'Safe Pointer Usage', example: 'Avoiding common errors' },
    { case: 'Dynamic Data Structures', example: 'Managing complex allocations' },
    { case: 'Edge Cases', example: 'Handling NULL and errors' },
    { case: 'Performance', example: 'Minimizing allocations' },
    { case: 'Security', example: 'Preventing buffer overflows' }
  ],

  features: [
    { feature: 'Dangling Pointer', explanation: 'Pointer to freed memory', example: 'free(ptr); ptr still points to old address' },
    { feature: 'Memory Leak', explanation: 'Allocated but never freed', example: 'malloc() without free()' },
    { feature: 'Buffer Overflow', explanation: 'Writing past array bounds', example: 'strcpy() without size check' },
    { feature: 'Null Check', explanation: 'Verify pointer is not NULL', example: 'if (ptr == NULL) { handle error; }' },
    { feature: 'Use-After-Free', explanation: 'Using pointer after freeing', example: 'free(ptr); x = *ptr; // ERROR' }
  ],

  types: [
    {
      type: 'Dangling Pointer Problem',
      definition: 'Pointer pointing to deallocated memory',
      syntax: 'ptr = malloc(100); free(ptr); *ptr = 5; // BROKEN',
      explanation: 'Accessing freed memory causes undefined behavior'
    },
    {
      type: 'Memory Leak Pattern',
      definition: 'Memory allocated but never freed',
      syntax: 'ptr = malloc(100); return; // forgot free()',
      explanation: 'Memory wasted, not available for reuse'
    },
    {
      type: 'Safe Pattern',
      definition: 'Proper allocation and deallocation',
      syntax: 'ptr = malloc(100); if(ptr) { use(ptr); free(ptr); ptr = NULL; }',
      explanation: 'Check allocation, use, cleanup, and nullify'
    }
  ],

  sections: [
    {
      sectionTitle: 'Understanding Memory Layout',
      sectionDescription: 'How memory is organized and used',
      content: 'Memory divided into segments: stack (local variables, function parameters), heap (dynamic allocation via malloc), data (global/static), text (code). Stack auto-freed on function exit. Heap manually managed: malloc allocates, free deallocates. Mixing them causes problems: storing heap pointer in local variable is OK; storing stack pointer in global causes problems after function returns.'
    },
    {
      sectionTitle: 'Common Pitfalls and Solutions',
      sectionDescription: 'Identifying and fixing pointer mistakes',
      content: 'Pitfall 1: Dereferencing uninitialized pointers - Solution: always initialize (ptr = NULL or ptr = malloc()). Pitfall 2: Not checking malloc() return - Solution: if (ptr == NULL) handle error. Pitfall 3: Buffer overflow - Solution: use strlen/size bounds. Pitfall 4: Double free - Solution: set ptr = NULL after free. Pitfall 5: Memory leak - Solution: track all allocations.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Dangling Pointer Problem',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("--- Dangling Pointer Problem ---\\n\\n");
    
    // PROBLEM: Dangling pointer
    printf("Case 1: Use-After-Free\\n");
    int *ptr = malloc(sizeof(int));
    if (ptr == NULL) {
        printf("Memory allocation failed\\n");
        return 1;
    }
    
    *ptr = 42;
    printf("Value before free: %d\\n", *ptr);
    
    free(ptr);
    printf("Memory freed\\n");
    
    // DANGEROUS: ptr still points to freed memory
    printf("Value after free (UNDEFINED): %d\\n", *ptr);  // UB!
    printf("Accessing freed memory at: %p\\n\\n", (void*)ptr);
    
    // SOLUTION: Set pointer to NULL after freeing
    printf("Case 2: Safe approach\\n");
    int *safe_ptr = malloc(sizeof(int));
    if (safe_ptr == NULL) return 1;
    
    *safe_ptr = 99;
    printf("Value: %d\\n", *safe_ptr);
    
    free(safe_ptr);
    safe_ptr = NULL;  // IMPORTANT: nullify pointer
    printf("Pointer set to NULL\\n");
    
    // Safe check now
    if (safe_ptr != NULL) {
        printf("Value: %d\\n", *safe_ptr);
    } else {
        printf("Pointer is NULL, access prevented\\n");
    }
    
    return 0;
}`,
      explanation: [
        'free() releases memory, not pointer variable',
        'Pointer still holds old address after free()',
        'Dereferencing freed pointer: undefined behavior',
        'Program may crash, produce wrong results, or appear to work',
        'Always set ptr = NULL after free()',
        'Check if (ptr != NULL) before dereferencing',
        'Use debuggers to catch these bugs',
        'Enable compiler warnings and sanitizers'
      ],
      output: '--- Dangling Pointer Problem ---\n\nCase 1: Use-After-Free\nValue before free: 42\nMemory freed\nValue after free (UNDEFINED): -858993460\nAccessing freed memory at: 0x8c9010\n\nCase 2: Safe approach\nValue: 99\nPointer set to NULL\nPointer is NULL, access prevented'
    },

    {
      example: 'Example 2: Memory Leak Detection',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// LEAKY: Allocates memory but returns without freeing
char* create_string_leak(const char *src) {
    char *str = malloc(strlen(src) + 1);
    if (str == NULL) return NULL;
    strcpy(str, src);
    return str;  // Caller must free, but often forgets
}

// BETTER: Caller knows about allocation
char* create_string_safe(const char *src, char *dest, int size) {
    if (strlen(src) >= size) return NULL;
    strcpy(dest, src);
    return dest;
}

// LEAK CASE: Function allocates and caller forgets
void process_string_leak() {
    printf("Processing (with leak):\\n");
    char *temp = create_string_leak("Hello World");
    // Function ends, temp destroyed, but heap memory not freed!
    printf("String: %s\\n\\n", temp);
    free(temp);  // These lines demonstrate the fix
}

// SAFE CASE: Use stack or ensure deallocation
void process_string_safe() {
    printf("Processing (safe):\\n");
    char buffer[100];
    create_string_safe("Hello World", buffer, 100);
    printf("String: %s\\n\\n", buffer);  // Auto-freed on scope exit
}

// Detect memory leaks
void find_memory_leak() {
    printf("Finding memory leaks:\\n");
    
    // Leak 1: Allocated but not freed
    int *arr = malloc(10 * sizeof(int));
    for (int i = 0; i < 10; i++) arr[i] = i;
    // arr never freed - LEAK!
    printf("Allocated array, not freed: LEAK\\n");
    free(arr);  // Fix demonstrated here
    
    // Leak 2: Loop creates many small leaks
    printf("Loop allocations:\\n");
    for (int i = 0; i < 3; i++) {
        int *x = malloc(sizeof(int));
        *x = i * 10;
        printf("  Allocated: %d\\n", *x);
        free(x);  // If this line missing, 3 leaks!
    }
    printf("\\n");
}

int main() {
    printf("--- Memory Leak Detection ---\\n\\n");
    
    find_memory_leak();
    process_string_safe();
    
    printf("Tips to avoid leaks:\\n");
    printf("1. Each malloc() should have corresponding free()\\n");
    printf("2. Track allocations (use lists if complex)\\n");
    printf("3. Use static analysis tools\\n");
    printf("4. Test with Valgrind or AddressSanitizer\\n");
    
    return 0;
}`,
      explanation: [
        'Every malloc() must have free()',
        'Leaks accumulate in long-running programs',
        'Memory fragmentation from leaks',
        'Use of stack is automatic (no leaks)',
        'Pass buffer to function instead of allocating',
        'Return ownership explicitly',
        'Document allocation responsibility',
        'Use static analysis tools to detect leaks'
      ],
      output: '--- Memory Leak Detection ---\n\nFinding memory leaks:\nAllocated array, not freed: LEAK\nLoop allocations:\n  Allocated: 0\n  Allocated: 10\n  Allocated: 20\n\nProcessing (safe):\nString: Hello World\n\nTips to avoid leaks:\n1. Each malloc() should have corresponding free()\n2. Track allocations (use lists if complex)\n3. Use static analysis tools\n4. Test with Valgrind or AddressSanitizer'
    },

    {
      example: 'Example 3: Buffer Overflow Prevention',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// UNSAFE: No bounds checking
void copy_string_unsafe(char *dest, char *src) {
    strcpy(dest, src);  // DANGER: no length check
}

// SAFE: With length limit
void copy_string_safe(char *dest, int size, char *src) {
    strncpy(dest, src, size - 1);
    dest[size - 1] = '\\0';  // Ensure null termination
}

// SAFE: Length checking
int copy_string_checked(char *dest, int dest_size, char *src) {
    if (src == NULL || dest == NULL || dest_size < 1) {
        return 0;
    }
    
    int src_len = strlen(src);
    if (src_len >= dest_size) {
        printf("ERROR: Source too long for destination\\n");
        return 0;
    }
    
    strcpy(dest, src);
    return 1;
}

int main() {
    printf("--- Buffer Overflow Prevention ---\\n\\n");
    
    printf("Safe copying example:\\n");
    char buffer[20];
    
    printf("Copying \\"Hello\\" into 20-byte buffer:\\n");
    copy_string_safe(buffer, sizeof(buffer), "Hello");
    printf("Result: %s\\n\\n", buffer);
    
    printf("Checked copying:\\n");
    if (copy_string_checked(buffer, sizeof(buffer), "Programming")) {
        printf("Success: %s\\n\\n", buffer);
    } else {
        printf("Copy failed\\n\\n");
    }
    
    printf("Common buffer overflow patterns to avoid:\\n");
    printf("1. strcpy() - NEVER USE, use strncpy()\\n");
    printf("2. gets() - NEVER USE, use fgets()\\n");
    printf("3. sprintf() - NEVER USE, use snprintf()\\n");
    printf("4. scanf(\\\"%%s\\\") - NEVER USE, use scanf(\\\"%%19s\\\")\\n");
    printf("\\n");
    
    printf("Safe alternatives:\\n");
    printf("1. strncpy(dest, src, max_len)\\n");
    printf("2. fgets(buffer, size, stdin)\\n");
    printf("3. snprintf(buffer, size, format, args)\\n");
    printf("4. scanf(\\\"%%19s\\\", buffer)  // Limit width\\n");
    
    return 0;
}`,
      explanation: [
        'Buffer overflow: write beyond allocated space',
        'strcpy() is dangerous - no length checking',
        'Always use length-limited variants: strncpy, snprintf',
        'Ensure null termination after copying',
        'Check source length before copying',
        'Off-by-one errors: buffer[size-1] for null term',
        'Common vectors: user input, network data',
        'Format string attacks via insecure sprintf()'
      ],
      output: '--- Buffer Overflow Prevention ---\n\nSafe copying example:\nCopying "Hello" into 20-byte buffer:\nResult: Hello\n\nChecked copying:\nERROR: Source too long for destination\nCopy failed\n\nCommon buffer overflow patterns to avoid:\n1. strcpy() - NEVER USE, use strncpy()\n2. gets() - NEVER USE, use fgets()\n3. sprintf() - NEVER USE, use snprintf()\n4. scanf("%s") - NEVER USE, use scanf("%19s")\n\nSafe alternatives:\n1. strncpy(dest, src, max_len)\n2. fgets(buffer, size, stdin)\n3. snprintf(buffer, size, format, args)\n4. scanf("%19s", buffer)  // Limit width'
    },

    {
      example: 'Example 4: Pointer Initialization and NULL Checks',
      code: `#include <stdio.h>
#include <stdlib.h>

void safe_malloc_usage() {
    printf("Safe malloc usage pattern:\\n\\n");
    
    // Pattern 1: Allocate with check
    int *array = malloc(100 * sizeof(int));
    
    if (array == NULL) {
        printf("ERROR: Memory allocation failed\\n");
        return;
    }
    printf("Allocated 400 bytes for array\\n");
    
    // Use the pointer
    for (int i = 0; i < 100; i++) {
        array[i] = i * 2;
    }
    printf("Initialized 100 elements\\n");
    
    // Cleanup
    free(array);
    array = NULL;
    printf("Freed memory and set to NULL\\n\\n");
}

void multiple_pointers() {
    printf("Managing multiple pointers:\\n\\n");
    
    int *ptr1 = NULL;
    int *ptr2 = NULL;
    int *ptr3 = NULL;
    
    printf("Initialized all pointers to NULL\\n");
    
    // Allocate selectively
    ptr1 = malloc(sizeof(int));
    ptr3 = malloc(sizeof(int));
    
    if (ptr1 != NULL) {
        *ptr1 = 42;
        printf("ptr1 allocated and set to 42\\n");
    }
    
    if (ptr2 == NULL) {
        printf("ptr2 is NULL (not allocated)\\n");
    }
    
    if (ptr3 != NULL) {
        *ptr3 = 99;
        printf("ptr3 allocated and set to 99\\n");
    }
    
    // Selective cleanup
    if (ptr1 != NULL) {
        free(ptr1);
        ptr1 = NULL;
    }
    
    if (ptr3 != NULL) {
        free(ptr3);
        ptr3 = NULL;
    }
    printf("\\n");
}

int main() {
    printf("--- Pointer Initialization Patterns ---\\n\\n");
    
    safe_malloc_usage();
    multiple_pointers();
    
    printf("Best practices:\\n");
    printf("1. Initialize all pointers to NULL\\n");
    printf("2. Always check malloc() return value\\n");
    printf("3. Check pointer before dereferencing\\n");
    printf("4. Set to NULL after free()\\n");
    printf("5. Handle error cases gracefully\\n");
    
    return 0;
}`,
      explanation: [
        'Initialize all pointers: int *ptr = NULL',
        'malloc() can fail, especially under memory pressure',
        'Always check if (ptr == NULL) after allocation',
        'Return error code or flag from function',
        'Set ptr = NULL after free() for safety',
        'Prevents accidental double-free or use-after-free',
        'Check before every dereference in production code',
        'Makes code more robust and debuggable'
      ],
      output: '--- Pointer Initialization Patterns ---\n\nSafe malloc usage pattern:\n\nAllocated 400 bytes for array\nInitialized 100 elements\nFreed memory and set to NULL\n\nManaging multiple pointers:\n\nInitialized all pointers to NULL\nptr1 allocated and set to 42\nptr2 is NULL (not allocated)\nptr3 allocated and set to 99\n\nBest practices:\n1. Initialize all pointers to NULL\n2. Always check malloc() return value\n3. Check pointer before dereferencing\n4. Set to NULL after free()\n5. Handle error cases gracefully'
    },

    {
      example: 'Example 5: Pointer Arithmetic Errors',
      code: `#include <stdio.h>
#include <stdlib.h>

void wrong_pointer_arithmetic() {
    printf("Pointer arithmetic errors:\\n\\n");
    
    int array[] = {10, 20, 30, 40, 50};
    int *ptr = array;
    
    printf("Array at: %p\\n", (void*)array);
    printf("ptr at: %p\\n", (void*)ptr);
    
    // Correct: ptr + 2 moves by 2 * sizeof(int)
    ptr = array;
    ptr += 2;  // Moves to third element
    printf("\\nAfter ptr += 2:\\n");
    printf("ptr points to: %d\\n", *ptr);
    printf("ptr address: %p\\n\\n", (void*)ptr);
    
    // Common mistake: mixing types
    char char_array[] = "Hello";
    char *cptr = char_array;
    
    printf("Char array pointer arithmetic:\\n");
    printf("char_array at: %p\\n", (void*)char_array);
    
    cptr += 2;
    printf("After cptr += 2, points to: \'%c\'\\n", *cptr);
    printf("cptr address: %p\\n\\n", (void*)cptr);
    
    // Explanation: different step sizes
    printf("Why different address increments?\\n");
    printf("int* increments by: %zu bytes\\n", sizeof(int));
    printf("char* increments by: %zu byte\\n", sizeof(char));
}

void out_of_bounds_example() {
    printf("\\nOut of bounds access:\\n\\n");
    
    int array[5] = {1, 2, 3, 4, 5};
    int *ptr = array;
    
    printf("Array has 5 elements (indices 0-4)\\n");
    printf("Array at: %p\\n", (void*)array);
    
    // Valid accesses
    printf("Valid accesses:\\n");
    for (int i = 0; i < 5; i++) {
        printf("  array[%d] = %d at %p\\n", i, array[i], (void*)&array[i]);
    }
    
    // Invalid access
    printf("\\nInvalid access (beyond array):\\n");
    ptr = array + 10;  // Way out of bounds
    printf("ptr = array + 10\\n");
    printf("ptr address: %p\\n", (void*)ptr);
    printf("*ptr would be: %d (undefined/garbage)\\n", *ptr);
    printf("DANGER: This may crash or corrupt data\\n");
}

int main() {
    printf("--- Pointer Arithmetic Errors ---\\n\\n");
    
    wrong_pointer_arithmetic();
    out_of_bounds_example();
    
    printf("\\nSafety lessons:\\n");
    printf("1. Pointer arithmetic: steps by sizeof(type)\\n");
    printf("2. int* + 1 moves 4 bytes (not 1)\\n");
    printf("3. char* + 1 moves 1 byte\\n");
    printf("4. Always stay within bounds\\n");
    printf("5. Use array indexing when possible\\n");
    printf("6. Bounds checking: ptr >= array && ptr < array + size\\n");
    
    return 0;
}`,
      explanation: [
        'ptr + n moves by n * sizeof(type) bytes',
        'int* and char* have different step sizes',
        'Out-of-bounds access: undefined behavior',
        'May crash, return garbage, or corrupt memory',
        'Difficult to debug: may appear to work',
        'Use array bounds checking: index < size',
        'Avoid pointer arithmetic when possible',
        'Use array indexing: arr[i] is safer than *(ptr+i)'
      ],
      output: '--- Pointer Arithmetic Errors ---\n\nPointer arithmetic errors:\n\nArray at: 0x7ffc5a44\nptr at: 0x7ffc5a44\n\nAfter ptr += 2:\nptr points to: 30\nptr address: 0x7ffc5a4c\n\nChar array pointer arithmetic:\nchar_array at: 0x7ffc5a34\nAfter cptr += 2, points to: \'l\'\ncptr address: 0x7ffc5a36\n\nWhy different address increments?\nint* increments by: 4 bytes\nchar* increments by: 1 byte\n\nOut of bounds access:\n\nArray has 5 elements (indices 0-4)\nArray at: 0x7ffc5a44\nValid accesses:\n  array[0] = 1 at 0x7ffc5a44\n  array[1] = 2 at 0x7ffc5a48\n  array[2] = 3 at 0x7ffc5a4c\n  array[3] = 4 at 0x7ffc5a50\n  array[4] = 5 at 0x7ffc5a54\n\nInvalid access (beyond array):\nptr = array + 10\nptr address: 0x7ffc5a6c\n*ptr would be: 0 (undefined/garbage)\nDANGER: This may crash or corrupt data\n\nSafety lessons:\n1. Pointer arithmetic: steps by sizeof(type)\n2. int* + 1 moves 4 bytes (not 1)\n3. char* + 1 moves 1 byte\n4. Always stay within bounds\n5. Use array indexing when possible\n6. Bounds checking: ptr >= array && ptr < array + size'
    },

    {
      example: 'Example 6: Static Analysis and Debugging',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Intentional bugs for demonstration
// BUG 1: Memory leak
void demonstrate_leak() {
    printf("Demo: Memory Leak\\n");
    int *data = malloc(100 * sizeof(int));
    printf("Allocated 400 bytes\\n");
    // BUG: forgot to free(data)
}

// BUG 2: Dangling pointer
int* get_dangling_pointer() {
    printf("\\nDemo: Dangling Pointer\\n");
    int local = 42;
    printf("Local variable address: %p\\n", (void*)&local);
    return &local;  // BUG: returns address of local!
}

// BUG 3: Double free
void demonstrate_double_free() {
    printf("\\nDemo: Double Free\\n");
    int *ptr = malloc(sizeof(int));
    *ptr = 10;
    printf("Freed first time\\n");
    free(ptr);
    printf("Freed second time (BUG!)\\n");
    free(ptr);  // BUG: freeing again!
}

// CORRECT: Proper pattern
void correct_pattern() {
    printf("\\nCorrect Pattern:\\n");
    
    int *ptr = malloc(sizeof(int));
    
    // Check allocation
    if (ptr == NULL) {
        printf("Allocation failed\\n");
        return;
    }
    
    // Use
    *ptr = 100;
    printf("Value: %d\\n", *ptr);
    
    // Cleanup
    free(ptr);
    ptr = NULL;
    printf("Freed and nullified\\n");
}

int main() {
    printf("--- Debugging Pointers ---\\n\\n");
    
    printf("Common bugs and detection:\\n\\n");
    
    demonstrate_leak();
    // After function: allocated memory still in use but unreachable
    
    // Skip dangling pointer demo (would crash if used)
    // int *dang = get_dangling_pointer();
    // *dang = 5;  // Would crash!
    
    // Skip double free demo (would crash)
    // demonstrate_double_free();
    
    correct_pattern();
    
    printf("\\n");
    printf("Tools for finding bugs:\\n");
    printf("1. Valgrind: detects leaks and invalid access\\n");
    printf("   $ valgrind --leak-check=full ./program\\n");
    printf("\\n2. AddressSanitizer: runtime memory safety\\n");
    printf("   $ gcc -fsanitize=address -g program.c\\n");
    printf("\\n3. Static analysis (clang-analyzer):\\n");
    printf("   $ clang --analyze program.c\\n");
    printf("\\n4. Compiler warnings:\\n");
    printf("   $ gcc -Wall -Wextra -pedantic program.c\\n");
    
    return 0;
}`,
      explanation: [
        'Valgrind detects memory leaks, invalid access',
        'AddressSanitizer: compile-time instrumentation',
        'clang-analyzer: static code analysis',
        'Compiler warnings: -Wall -Wextra',
        'Debugger (gdb): step through execution',
        'Print debugging: check addresses and values',
        'Enable debugging symbols: -g flag',
        'Test with various inputs to find edge cases'
      ],
      output: '--- Debugging Pointers ---\n\nCommon bugs and detection:\n\nDemo: Memory Leak\nAllocated 400 bytes\n\nCorrect Pattern:\nValue: 100\nFreed and nullified\n\nTools for finding bugs:\n1. Valgrind: detects leaks and invalid access\n   $ valgrind --leak-check=full ./program\n\n2. AddressSanitizer: runtime memory safety\n   $ gcc -fsanitize=address -g program.c\n\n3. Static analysis (clang-analyzer):\n   $ clang --analyze program.c\n\n4. Compiler warnings:\n   $ gcc -Wall -Wextra -pedantic program.c'
    },

    {
      example: 'Example 7: Allocation Tracking System',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_ALLOCATIONS 100

typedef struct {
    void *ptr;
    size_t size;
    char location[100];
    int line;
} Allocation;

Allocation allocations[MAX_ALLOCATIONS];
int allocation_count = 0;

// Custom malloc with tracking
void* tracked_malloc(size_t size, const char *location, int line) {
    void *ptr = malloc(size);
    
    if (ptr == NULL) {
        printf("[ERROR] Allocation failed at %s:%d\\n", location, line);
        return NULL;
    }
    
    if (allocation_count >= MAX_ALLOCATIONS) {
        printf("[ERROR] Too many allocations to track\\n");
        return ptr;  // Still return, but can't track
    }
    
    allocations[allocation_count].ptr = ptr;
    allocations[allocation_count].size = size;
    strcpy(allocations[allocation_count].location, location);
    allocations[allocation_count].line = line;
    
    printf("[ALLOC] %zu bytes at %p (%s:%d)\\n", 
           size, ptr, location, line);
    
    allocation_count++;
    return ptr;
}

// Custom free with tracking
void tracked_free(void *ptr) {
    if (ptr == NULL) {
        printf("[WARNING] Freeing NULL pointer\\n");
        return;
    }
    
    for (int i = 0; i < allocation_count; i++) {
        if (allocations[i].ptr == ptr) {
            printf("[FREE] %zu bytes at %p (%s:%d)\\n",
                   allocations[i].size, ptr,
                   allocations[i].location, allocations[i].line);
            
            free(ptr);
            allocations[i] = allocations[allocation_count - 1];
            allocation_count--;
            return;
        }
    }
    
    printf("[ERROR] Freeing untracked pointer at %p\\n", ptr);
    free(ptr);
}

void print_allocations() {
    printf("\\n[SUMMARY] Active allocations: %d\\n", allocation_count);
    
    if (allocation_count == 0) {
        printf("No active allocations\\n");
        return;
    }
    
    size_t total = 0;
    for (int i = 0; i < allocation_count; i++) {
        printf("  %zu bytes at %p (%s:%d)\\n",
               allocations[i].size, allocations[i].ptr,
               allocations[i].location, allocations[i].line);
        total += allocations[i].size;
    }
    
    printf("Total: %zu bytes\\n\\n", total);
}

#define MALLOC(size) tracked_malloc(size, __FILE__, __LINE__)
#define FREE(ptr) tracked_free(ptr)

int main() {
    printf("--- Allocation Tracking System ---\\n\\n");
    
    int *arr1 = (int*)MALLOC(100 * sizeof(int));
    int *arr2 = (int*)MALLOC(50 * sizeof(int));
    char *str = (char*)MALLOC(256);
    
    print_allocations();
    
    FREE(arr2);
    printf("Freed one allocation\\n");
    print_allocations();
    
    FREE(arr1);
    FREE(str);
    printf("Freed remaining allocations\\n");
    print_allocations();
    
    return 0;
}`,
      explanation: [
        'Track all allocations in global table',
        'Record address, size, location, line number',
        'Detect leaked allocations (not freed)',
        'Catch double-free attempts',
        'Print summary of active allocations',
        'Macros capture file and line info',
        'Foundation for custom memory managers',
        'Useful for embedded systems and debugging'
      ],
      output: '--- Allocation Tracking System ---\n\n[ALLOC] 400 bytes at 0x15ea010 (example7.c:86)\n[ALLOC] 200 bytes at 0x15ea1d0 (example7.c:87)\n[ALLOC] 256 bytes at 0x15ea3b0 (example7.c:88)\n\n[SUMMARY] Active allocations: 3\n  400 bytes at 0x15ea010 (example7.c:86)\n  200 bytes at 0x15ea1d0 (example7.c:87)\n  256 bytes at 0x15ea3b0 (example7.c:88)\nTotal: 856 bytes\n\n[FREE] 200 bytes at 0x15ea1d0 (example7.c:87)\nFreed one allocation\n\n[SUMMARY] Active allocations: 2\n  256 bytes at 0x15ea3b0 (example7.c:88)\n  400 bytes at 0x15ea010 (example7.c:86)\nTotal: 656 bytes\n\n[FREE] 400 bytes at 0x15ea010 (example7.c:86)\n[FREE] 256 bytes at 0x15ea3b0 (example7.c:88)\nFreed remaining allocations\n\n[SUMMARY] Active allocations: 0\nNo active allocations'
    },

    {
      example: 'Example 8: Pointer Validation Patterns',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SAFE_FREE(p) do { if(p) { free(p); p=NULL; } } while(0)

// Validate pointer before use
int is_valid_pointer(void *ptr) {
    // NULL is invalid
    if (ptr == NULL) return 0;
    
    // In real world, you can't reliably test validity
    // This is just a simple check
    return 1;
}

// Safe string operation
int safe_string_copy(char *dest, int dest_size, 
                     const char *src) {
    // Validate inputs
    if (dest == NULL || src == NULL || dest_size <= 0) {
        printf("Invalid parameters\\n");
        return 0;
    }
    
    // Check length
    int src_len = strlen(src);
    if (src_len >= dest_size) {
        printf("Source too long\\n");
        return 0;
    }
    
    strcpy(dest, src);
    return 1;
}

// Safe array access
int safe_array_access(int *array, int size, int index) {
    if (array == NULL) {
        printf("Array is NULL\\n");
        return -1;
    }
    
    if (index < 0 || index >= size) {
        printf("Index out of bounds\\n");
        return -1;
    }
    
    return array[index];
}

int main() {
    printf("--- Pointer Validation Patterns ---\\n\\n");
    
    printf("String operations:\\n");
    char buffer[20];
    
    if (safe_string_copy(buffer, sizeof(buffer), "Hello")) {
        printf("Copied successfully: %s\\n", buffer);
    }
    
    printf("\\nArray access:\\n");
    int arr[] = {10, 20, 30, 40, 50};
    int size = sizeof(arr) / sizeof(arr[0]);
    
    int val = safe_array_access(arr, size, 2);
    if (val >= 0) {
        printf("Array[2] = %d\\n", val);
    }
    
    val = safe_array_access(arr, size, 10);  // Out of bounds
    if (val < 0) {
        printf("Access failed\\n");
    }
    
    printf("\\n");
    printf("Safe free pattern (SAFE_FREE macro):\\n");
    int *ptr = malloc(sizeof(int));
    printf("Pointer allocated\\n");
    
    SAFE_FREE(ptr);
    printf("Safely freed (won't double-free)\\n");
    
    SAFE_FREE(ptr);
    printf("Safe redoing free (safe because NULL checked)\\n");
    
    return 0;
}`,
      explanation: [
        'Validate all pointer inputs',
        'Check NULL before dereferencing',
        'Verify array bounds before access',
        'Check string lengths before copying',
        'SAFE_FREE macro: checks NULL, sets NULL',
        'Prevents common mistakes',
        'Returns error codes for failures',
        'Defensive programming reduces bugs'
      ],
      output: '--- Pointer Validation Patterns ---\n\nString operations:\nCopied successfully: Hello\n\nArray access:\nArray[2] = 30\nIndex out of bounds\nAccess failed\n\nSafe free pattern (SAFE_FREE macro):\nPointer allocated\nSafely freed (won\'t double-free)\nSafe redoing free (safe because NULL checked)'
    },

    {
      example: 'Example 9: Memory Fragmentation and Allocation Efficiency',
      code: `#include <stdio.h>
#include <stdlib.h>

void demonstrate_fragmentation() {
    printf("--- Memory Fragmentation Demo ---\\n\\n");
    
    printf("Pattern 1: Interleaved allocation/deallocation\\n");
    int *a = malloc(100);
    int *b = malloc(100);
    int *c = malloc(100);
    printf("Allocated: A(100), B(100), C(100)\\n");
    
    free(b);
    printf("Freed: B (100 bytes hole in middle)\\n");
    
    // Try allocating 150 - may fail or use fragmented memory
    int *d = malloc(150);
    if (d == NULL) {
        printf("Could not allocate 150 bytes contiguously\\n");
    } else {
        printf("Allocated D(150) using fragmented memory\\n");
    }
    
    free(a);
    free(c);
    free(d);
    printf("\\n");
}

void efficient_allocation() {
    printf("Pattern 2: Efficient allocation (fewer fragments)\\n");
    int *ptrs[5];
    
    printf("Allocate all first:\\n");
    for (int i = 0; i < 5; i++) {
        ptrs[i] = malloc(50 * (i + 1));
    }
    printf("Allocated 5 blocks\\n");
    
    printf("Free in order:\\n");
    for (int i = 0; i < 5; i++) {
        free(ptrs[i]);
    }
    printf("Freed all blocks\\n\\n");
}

void pool_allocation() {
    printf("Pattern 3: Pool allocation (reduces fragmentation)\\n");
    
    // Allocate one large block
    char *pool = malloc(1000);
    
    // Subdivide manually
    char *section1 = pool;         // 0-99
    char *section2 = pool + 100;   // 100-199
    char *section3 = pool + 200;   // 200-299
    
    printf("Allocated 1000-byte pool\\n");
    printf("Section 1: %p\\n", (void*)section1);
    printf("Section 2: %p\\n", (void*)section2);
    printf("Section 3: %p\\n", (void*)section3);
    
    // Use sections...
    
    // Single free
    free(pool);
    printf("Freed entire pool with one call\\n\\n");
}

int main() {
    printf("--- Memory Fragmentation ---\\n\\n");
    
    demonstrate_fragmentation();
    efficient_allocation();
    pool_allocation();
    
    printf("Tips for efficiency:\\n");
    printf("1. Allocate similar-sized chunks together\\n");
    printf("2. Free in same order as allocation\\n");
    printf("3. Use object pools for many small objects\\n");
    printf("4. Avoid frequent allocate/deallocate cycles\\n");
    printf("5. Consider stack allocation for small data\\n");
    printf("6. Minimize dyn allocation in callbacks\\n");
    
    return 0;
}`,
      explanation: [
        'Fragmentation: gaps between allocated blocks',
        'Interleaved alloc/free creates holes',
        'Reduces available contiguous memory',
        'Can cause allocation failures',
        'Object pools: single allocation, subdivide manually',
        'Reduces fragmentation overhead',
        'Pre-allocate for predictable workloads',
        'Cache locality benefits from contiguous memory'
      ],
      output: '--- Memory Fragmentation ---\n\n--- Memory Fragmentation Demo ---\n\nPattern 1: Interleaved allocation/deallocation\nAllocated: A(100), B(100), C(100)\nFreed: B (100 bytes hole in middle)\nAllocated D(150) using fragmented memory\n\nPattern 2: Efficient allocation (fewer fragments)\nAllocate all first:\nAllocated 5 blocks\nFree in order:\nFreed all blocks\n\nPattern 3: Pool allocation (reduces fragmentation)\nAllocated 1000-byte pool\nSection 1: 0x7ffee2c0\nSection 2: 0x7ffee324\nSection 3: 0x7ffee388\nFreed entire pool with one call\n\nTips for efficiency:\n1. Allocate similar-sized chunks together\n2. Free in same order as allocation\n3. Use object pools for many small objects\n4. Avoid frequent allocate/deallocate cycles\n5. Consider stack allocation for small data\n6. Minimize dyn allocation in callbacks'
    },

    {
      example: 'Example 10: Practical - Linked List with Proper Memory Management',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

typedef struct {
    Node *head;
    int count;
} LinkedList;

// Initialize list
LinkedList* create_list() {
    LinkedList *list = malloc(sizeof(LinkedList));
    if (list == NULL) return NULL;
    list->head = NULL;
    list->count = 0;
    return list;
}

// Add node
int add_node(LinkedList *list, int value) {
    if (list == NULL) return 0;
    
    Node *new_node = malloc(sizeof(Node));
    if (new_node == NULL) return 0;
    
    new_node->data = value;
    new_node->next = list->head;
    list->head = new_node;
    list->count++;
    return 1;
}

// Print list
void print_list(LinkedList *list) {
    if (list == NULL) return;
    printf("List (%d nodes): ", list->count);
    
    Node *current = list->head;
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\\n");
}

// Free entire list
void free_list(LinkedList *list) {
    if (list == NULL) return;
    
    Node *current = list->head;
    while (current != NULL) {
        Node *next = current->next;
        free(current);
        current = next;
    }
    
    free(list);
}

int main() {
    printf("--- Linked List Memory Management ---\\n\\n");
    
    LinkedList *list = create_list();
    if (list == NULL) {
        printf("Failed to create list\\n");
        return 1;
    }
    
    printf("Adding elements...\\n");
    add_node(list, 10);
    add_node(list, 20);
    add_node(list, 30);
    
    print_list(list);
    printf("\\n");
    
    // Cleanup: MUST free nodes before freeing list
    printf("Freeing list...\\n");
    free_list(list);
    printf("List freed successfully\\n");
    printf("Total allocations freed: 4 (3 nodes + 1 list)\\n");
    
    return 0;
}`,
      explanation: [
        'Each node allocated separately',
        'List structure points to first node',
        'Traversal follows next pointers',
        'Free all nodes before freeing list',
        'Traverse: current = current->next',
        'Common data structure pattern',
        'Proper cleanup: node by node, then head',
        'Use Valgrind to verify no leaks'
      ],
      output: '--- Linked List Memory Management ---\n\nAdding elements...\nList (3 nodes): 30 -> 20 -> 10 -> NULL\n\nFreeing list...\nList freed successfully\nTotal allocations freed: 4 (3 nodes + 1 list)'
    }
  ],

  keyPoints: [
    'Dangling pointer: points to freed memory',
    'Memory leak: allocated but never freed',
    'Always initialize pointers to NULL',
    'Always check malloc() return value',
    'Set pointer to NULL after free()',
    'Buffer overflow: strncpy not strcpy',
    'Out of bounds: stay within allocation',
    'Use tools: Valgrind, AddressSanitizer, GDB',
    'Double free: check for NULL before freeing',
    'Test with: various inputs, stress tests, debuggers'
  ]
};
