// Chapter 2: Memory Leak Concepts - Detection, Prevention, and Debugging

export const memoryManagementChapter2 = {
  id: 'memory_leaks',
  title: 'Chapter 2: Memory Leak Concepts - Detection, Prevention, and Debugging',
  info: `A memory leak occurs when allocated memory is no longer needed but not deallocated. The program loses ability to reference that memory, but the OS doesn't reclaim it. Memory leaks accumulate over time, eventually exhausting available memory.

MEMORY LEAK ANATOMY:
Normal flow:
  ptr = malloc(1024);    // Allocate
  use_data(ptr);         // Use
  free(ptr);             // Free ✓
  
Leak scenario:
  ptr = malloc(1024);    // Allocate
  use_data(ptr);         // Use
  return;                // Forgot to free! ✗ LEAK
  
After return: Memory is allocated but unreachable. Program can't use it (lost pointer), OS can't reclaim it (still "in use").

TYPES OF LEAKS:

1. Lost Pointer Leak
   int *arr = malloc(1000);
   arr = malloc(2000);  // Overwrites old pointer!
   free(arr);           // Only frees newest, OLD leak!

2. Early Return Leak
   void process() {
       int *data = malloc(100);
       if (error) return;  // Oops! No free before return
       process_data(data);
       free(data);
   }

3. Exception/Error Leak
   int *p = malloc(100);
   if (function_fails()) {  // Doesn't return here
       printf("Error");      // But forgot to free before!
   }
   free(p);  // Only freed on success path

4. Circular Reference / Container Leak
   struct Node *head = malloc(...);
   // Build linked list
   // But forget to free list entirely at shutdown
   // Common: malloc but never cleanup on exit

5. Array Element Leak
   char **strings = malloc(10 * sizeof(char*));
   for (i = 0; i < 10; i++) {
       strings[i] = malloc(50);  // Allocate each
   }
   free(strings);  // LEAK! Freed array but not strings[i]

DETECTION METHODS:

1. Manual Tracking
   - Count malloc/calloc calls vs free calls
   - Add debugging prints on allocation/deallocation
   - Simple but labor-intensive

2. Valgrind Tool (Linux/Mac)
   valgrind --leak-check=full ./program
   Shows: how many leaks, where allocated, where lost

3. Memory Debuggers
   - AddressSanitizer (asan) - built into GCC/Clang
   - LeakSanitizer - detects unreachable blocks
   - mpatrol, dmalloc - Linux tools

4. Runtime Monitoring
   - Track total allocated vs freed bytes
   - Monitor process memory growth
   - Alert if exceeds threshold

PREVENTION PATTERNS:

1. Cleanup Before Return
   void work() {
       int *data = malloc(100);
       if (error) {
           free(data);  // Free before return
           return error_handler();
       }
       process(data);
       free(data);  // Always free
   }

2. Temporary Pointers for realloc
   int *temp = realloc(ptr, newsize);
   if (temp == NULL) {
       free(ptr);  // Free old if realloc failed
       return error;
   }
   ptr = temp;

3. Wrapper Functions / Cleanup Helpers
   typedef struct {
       int *data;
       int size;
   } DynamicArray;
   
   DynamicArray* create_array(int size) { ... malloc ... }
   void free_array(DynamicArray *arr) { free(arr->data); free(arr); }
   
   Ensures matched create/free calls

4. Owner Pattern (One Object Owns Pointer)
   struct Container {
       int *data;      // Container owns pointer
   };
   
   When Container freed, free owned data too:
   void free_container(Container *c) {
       if (c -> data) free(c->data);
       free(c);
   }

BEST PRACTICES:

1. Always initialize pointers to NULL
   int *ptr = NULL;  // NULL means "not allocated"

2. Check all allocation returns
   int *p = malloc(size);
   if (p == NULL) return ERROR;  // Don't continue blind

3. Free immediately when done
   Don't delay freeing - reduces leak window

4. Set pointer to NULL after free
   free(ptr);
   ptr = NULL;
   Now second free(ptr) is safe

5. Use scope to limit lifetime
   { int *temp = malloc(10); } // Good, limited scope
   free(temp);  // temp still exists but NULL marked

6. Static analysis and testing
   Compile with warnings: gcc -Wall -Wextra
   Use valgrind regularly during development
   Add tests that check for leaks

COMMON LEAK PATTERNS TO AVOID:

Pattern 1: Overwrite without freeing
   // BAD
   int *arr = malloc(100);
   arr = malloc(200);  // First allocation lost!
   
   // GOOD
   int *temp = malloc(200);
   if (temp) {
       free(arr);
       arr = temp;
   }

Pattern 2: Lost reference in loop
   // BAD
   for (i = 0; i < 10; i++) {
       int *p = malloc(100);
       ptr = p;  // Overwrites ptr each iteration
   }  // Only last p freed, first 9 leak!
   
   // GOOD
   int **ptrs = malloc(10 * sizeof(int*));
   for (i = 0; i < 10; i++) {
       ptrs[i] = malloc(100);
   }
   // Free all
   for (i = 0; i < 10; i++) free(ptrs[i]);
   free(ptrs);

Pattern 3: Error path leaks
   // BAD
   ptr1 = malloc(100);
   ptr2 = malloc(200);
   if (validate(ptr1, ptr2) < 0) return ERROR_CODE;
   // If validation fails, both leak!
   
   // GOOD
   ptr1 = malloc(100);
   if (!ptr1) return ERROR;
   ptr2 = malloc(200);
   if (!ptr2) { free(ptr1); return ERROR; }
   if (validate(ptr1, ptr2) < 0) {
       free(ptr1);
       free(ptr2);
       return ERROR_CODE;
   }
   free(ptr1);
   free(ptr2);
   return SUCCESS;

Pattern 4: Container not freed
   // BAD
   void shutdown() {
       // Program exits without freeing dynamically allocated data
   }
   
   // GOOD
   void cleanup() {
       cleanup_all_lists();
       cleanup_all_trees();
       cleanup_all_arrays();
   }`,
  useCases: [
    { case: 'Long-Running Servers', example: 'Server loops continuously freeing is essential or memory exhausted' },
    { case: 'Game Engines', example: 'Levels loaded/unloaded repeatedly - leaks multiply per level' },
    { case: 'Mobile Apps', example: 'Limited memory on phones - even small leak = crash' },
    { case: 'System Services', example: 'Daemons run for months/years - tiny leak becomes huge' },
    { case: 'Embedded Devices', example: 'No swap/virtual memory - leak = immediate failure' },
    { case: 'Real-Time Systems', example: 'Unpredictable latency from memory exhaustion unacceptable' }
  ],
  features: [
    { feature: 'Leak Detection', example: 'Valgrind/AddressSanitizer identify exact leak source' },
    { feature: 'Manual Tracking', example: 'Print statements on malloc/free track allocation' },
    { feature: 'Cleanup Functions', example: 'Wrapper functions ensure matched allocate/deallocate' },
    { feature: 'Error Path Safety', example: 'Cleanup before every return in error cases' },
    { feature: 'Container Ownership', example: 'Struct owns and cleans up its allocated members' },
    { feature: 'Static Analysis', example: 'Compiler warnings detect obvious leak patterns' }
  ],
  tricks: [
    {
      trick: 'Lost pointer leaks - overwriting pointer without freeing old allocation',
      description: 'Mistake: ptr = malloc(...); ptr = malloc(...); First allocation lost. Always free before reassigning',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Lost Pointer Leak ===\\n\\n");
    
    // Create first allocation
    int *arr1 = malloc(100 * sizeof(int));
    if (arr1 == NULL) return 1;
    
    arr1[0] = 10;
    printf("First allocation: %p (size: 100)\\n", (void *)arr1);
    printf("Value: %d\\n", arr1[0]);
    
    // WRONG - Overwrite without freeing
    printf("\\nOverwriting pointer without free...\\n");
    int *arr2 = malloc(200 * sizeof(int));
    if (arr2 == NULL) return 1;
    
    printf("Second allocation: %p (size: 200)\\n", (void *)arr2);
    
    arr1 = arr2;  // LEAK! Lost first allocation!
    printf("arr1 now points to: %p\\n", (void *)arr1);
    printf("First allocation (%p) is forever lost - MEMORY LEAK\\n", (void *)arr2 - 100);
    
    free(arr1);
    printf("\\nFreed only second - First 100 integers still allocated!\\n");
    
    printf("\\n=== CORRECT APPROACH ===\\n\\n");
    
    int *a = malloc(100 * sizeof(int));
    int *b = malloc(200 * sizeof(int));
    
    printf("Allocated a: %p\\n", (void *)a);
    printf("Allocated b: %p\\n", (void *)b);
    
    free(a);  // Free original before reassigning
    printf("Freed a\\n");
    
    a = b;    // Now safe to reassign
    printf("a now points to b\\n");
    
    free(a);  // Free b through a
    printf("Freed b through a\\n");
    printf("No leak!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Early return leaks - forgetting to free before return in error cases',
      description: 'Common: allocate, check something, return on error without freeing. Use goto cleanup pattern',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int process_file_wrong() {
    printf("=== Early Return - WRONG (LEAK) ===\\n");
    
    char *buffer = malloc(1000);
    if (buffer == NULL) return -1;
    
    strcpy(buffer, "Data");
    printf("Allocated buffer: %p\\n", (void *)buffer);
    
    // Check something
    if (strlen(buffer) == 0) {
        printf("Empty buffer - returning\\n");
        return -2;  // LEAK! Forgot to free buffer!
    }
    
    free(buffer);  // Only reached on success
    return 0;
}

int process_file_correct() {
    printf("\\n=== Early Return - CORRECT (goto cleanup) ===\\n");
    
    char *buffer = malloc(1000);
    if (buffer == NULL) return -1;
    
    strcpy(buffer, "Data");
    printf("Allocated buffer: %p\\n", (void *)buffer);
    
    // Check something
    if (strlen(buffer) == 0) {
        printf("Empty buffer - going to cleanup\\n");
        goto cleanup;  // Jump to cleanup
    }
    
    printf("Buffer OK, processing...\\n");
    
cleanup:
    printf("Cleanup: freeing buffer\\n");
    free(buffer);
    return 0;
}

int main() {
    process_file_wrong();   // Leaks on error
    process_file_correct(); // No leak
    
    return 0;
}`
    },
    {
      trick: 'Leaking container elements - freeing container but not elements inside',
      description: 'Array of pointers allocated, but pointers inside not freed. Must free all levels',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Container Element Leaks ===\\n\\n");
    
    printf("=== WRONG: Free container but not elements ===\\n");
    
    int n = 3;
    char **strings = malloc(n * sizeof(char*));
    
    for (int i = 0; i < n; i++) {
        strings[i] = malloc(50);
        sprintf(strings[i], "String %d", i + 1);
        printf("Allocated strings[%d]: %p\\n", i, (void *)strings[i]);
    }
    
    printf("\\nFreeing array container...\\n");
    free(strings);  // LEAK! Strings[0-2] still allocated!
    printf("Container freed but 3 strings still leak!\\n");
    
    printf("\\n=== CORRECT: Free all levels ===\\n\\n");
    
    char **strings2 = malloc(n * sizeof(char*));
    
    for (int i = 0; i < n; i++) {
        strings2[i] = malloc(50);
        sprintf(strings2[i], "String %d", i + 1);
        printf("Allocated strings2[%d]: %p\\n", i, (void *)strings2[i]);
    }
    
    printf("\\nFreeing strings first...\\n");
    for (int i = 0; i < n; i++) {
        free(strings2[i]);
        printf("Freed strings2[%d]\\n", i);
    }
    
    printf("Freeing array container...\\n");
    free(strings2);
    printf("All freed - no leaks!\\n");
    
    return 0;
}`
    },
    {
      trick: 'No null check before use - segmentation fault or undefined behavior',
      description: 'malloc can fail and return NULL. Using NULL pointer crashes or corrupts. Must always check',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Null Check Critical ===\\n\\n");
    
    printf("=== WRONG: No null check ===\\n");
    
    int *arr = malloc(sizeof(int));
    // arr could be NULL if malloc failed!
    
    // *arr = 100;  // WRONG! If arr is NULL, this CRASHES
    printf("Allocated (unchecked): %p\\n", (void *)arr);
    
    printf("\\n=== CORRECT: Always check ===\\n");
    
    int *arr2 = malloc(sizeof(int));
    
    if (arr2 == NULL) {
        printf("ERROR: malloc failed!\\n");
        return -1;  // Exit safely
    }
    
    printf("Allocated (checked): %p\\n", (void *)arr2);
    
    *arr2 = 100;
    printf("Successfully initialized: %d\\n", *arr2);
    
    free(arr2);
    
    printf("\\nNode: Always check allocation before use!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Double-free or use-after-free - accessing freed memory or freeing twice',
      description: 'After free(), pointer is dangling. Using it or freeing again causes crash/corruption',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Double-Free and Use-After-Free ===\\n\\n");
    
    int *ptr = malloc(sizeof(int));
    if (ptr == NULL) return 1;
    
    *ptr = 42;
    printf("Allocated: %p\\n", (void *)ptr);
    printf("Value: %d\\n", *ptr);
    
    free(ptr);
    printf("Freed successfully\\n");
    printf("ptr still holds: %p (DANGLING!)\\n", (void *)ptr);
    
    printf("\\n=== DANGERS ===\\n");
    
    printf("\\nDanger 1: Use-after-free\\n");
    printf("// printf(\"%%d\", *ptr);  // CRASH/undefined\\n");
    printf("Explanation: ptr is dangling, memory reused, value unpredictable\\n");
    
    printf("\\nDanger 2: Double-free\\n");
    printf("// free(ptr);             // CRASH!\\n");
    printf("Explanation: Already freed, freeing again corrupts heap\\n");
    
    printf("\\n=== SOLUTION: Set to NULL ===\\n");
    
    int *ptr2 = malloc(sizeof(int));
    if (ptr2 == NULL) return 1;
    
    *ptr2 = 100;
    printf("Allocated: %p\\n", (void *)ptr2);
    
    free(ptr2);
    ptr2 = NULL;  // GOOD PRACTICE
    printf("Freed and set to NULL: %p\\n", (void *)ptr2);
    
    if (ptr2 == NULL) {
        printf("Pointer is NULL - safe to check\\n");
    }
    
    free(ptr2);  // free(NULL) is safe - does nothing
    printf("free(NULL) called - safe!\\n");
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Detecting a Simple Memory Leak',
      code: `#include <stdio.h>
#include <stdlib.h>

void function_with_leak() {
    printf("=== Function with Memory Leak ===\\n\\n");
    
    // Allocate array
    int *arr = malloc(10 * sizeof(int));
    
    if (arr == NULL) {
        printf("malloc failed\\n");
        return;
    }
    
    // Initialize
    for (int i = 0; i < 10; i++) {
        arr[i] = i * 10;
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    
    // OOPS! Forgot free(arr); here
    printf("\\nFunction done - but arr never freed!\\n");
    printf("MEMORY LEAK: 40 bytes still allocated\\n");
    
    // arr is in scope but goes out of scope
    // Compiler doesn't care
    // Runtime: 40 bytes unreachable forever
}

int main() {
    printf("Starting program\\n");
    printf("Allocate heap memory: total ~10MB available\\n\\n");
    
    // Call function multiple times
    for (int i = 0; i < 5; i++) {
        function_with_leak();
        printf("---\\n");
    }
    
    printf("\\nProgram continues...\\n");
    printf("Total leaked: 40 bytes * 5 calls = 200 bytes\\n");
    printf("In real programs with thousands of calls, becomes HUGE\\n");
    printf("Eventually: malloc fails, program crashes!\\n");
    
    return 0;
}`,
      explanation: [
        'Line 6-11: Allocate array with malloc',
        'Lines 14-18: Initialize with values',
        'Line 20: CRITICAL BUG - forgot free(arr)!',
        'Line 24: Function exits, arr goes out of scope',
        'Result: Memory allocated but no pointer to it - LEAK',
        'Line 36-39: Call leaking function multiple times',
        'Line 44: Each call adds more leak - accumulates!',
        'Key: Small leaks in frequently-called functions become disasters'
      ],
      output: `Starting program
Allocate heap memory: total ~10MB available

=== Function with Memory Leak ===

arr[0] = 0
arr[1] = 10
arr[2] = 20
arr[3] = 30
arr[4] = 40
arr[5] = 50
arr[6] = 60
arr[7] = 70
arr[8] = 80
arr[9] = 90

Function done - but arr never freed!
MEMORY LEAK: 40 bytes still allocated
---
[... 4 more times ...]

Program continues...
Total leaked: 40 bytes * 5 calls = 200 bytes
In real programs with thousands of calls, becomes HUGE
Eventually: malloc fails, program crashes!`
    },
    {
      example: 'Example 2: Tracking Leaks Manually - Malloc/Free Counter',
      code: `#include <stdio.h>
#include <stdlib.h>

// Global counters
int malloc_count = 0;
int free_count = 0;
long total_allocated = 0;
long total_freed = 0;

void* tracked_malloc(size_t size) {
    void *ptr = malloc(size);
    if (ptr != NULL) {
        malloc_count++;
        total_allocated += size;
        printf("[MALLOC] #%d: allocated %zu bytes at %p (total: %ld)\\n",
               malloc_count, size, ptr, total_allocated);
    }
    return ptr;
}

void tracked_free(void *ptr) {
    if (ptr != NULL) {
        free_count++;
        printf("[FREE] #%d: freed %p (freed calls: %d)\\n",
               free_count, ptr, free_count);
    }
}

void print_leak_summary() {
    printf("\\n=== LEAK SUMMARY ===\\n");
    printf("Total malloc calls: %d\\n", malloc_count);
    printf("Total free calls: %d\\n", free_count);
    printf("Outstanding allocs: %d\\n", malloc_count - free_count);
    printf("Total allocated: %ld bytes\\n", total_allocated);
    printf("Total freed estimated: %ld bytes\\n", total_freed);
    
    if (malloc_count > free_count) {
        printf("\\nLEAK DETECTED: %d allocations not freed!\\n",
               malloc_count - free_count);
    } else {
        printf("\\nNo leaks detected\\n");
    }
}

int main() {
    printf("=== Manual Leak Tracking ===\\n\\n");
    
    // Good allocation
    int *arr1 = (int*)tracked_malloc(100 * sizeof(int));
    printf("Using arr1...\\n");
    tracked_free(arr1);
    
    // Leak 1
    int *arr2 = (int*)tracked_malloc(200 * sizeof(int));
    printf("Using arr2...\\n");
    // Forgot to free!
    
    // Leak 2
    char *str = (char*)tracked_malloc(50);
    printf("Using str...\\n");
    // Forgot to free!
    
    // Good allocation
    int *arr3 = (int*)tracked_malloc(150 * sizeof(int));
    printf("Using arr3...\\n");
    tracked_free(arr3);
    
    print_leak_summary();
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Global counters track allocations',
        'Lines 10-16: tracked_malloc wraps malloc, increments counter',
        'Lines 18-24: tracked_free wraps free, increments counter',
        'Lines 26-41: print_leak_summary shows leak report',
        'Lines 50-63: Test with some allocs freed, some leaked',
        'Result: Easy to spot unmatched malloc/free',
        'Key: Simple tracking tool identifies leaks quickly'
      ],
      output: `=== Manual Leak Tracking ===

[MALLOC] #1: allocated 400 bytes at 0x12345678 (total: 400)
Using arr1...
[FREE] #1: freed 0x12345678 (freed calls: 1)
[MALLOC] #2: allocated 800 bytes at 0x12346000 (total: 1200)
Using arr2...
[MALLOC] #3: allocated 50 bytes at 0x12347000 (total: 1250)
Using str...
[MALLOC] #4: allocated 600 bytes at 0x12348000 (total: 1850)
Using arr3...
[FREE] #2: freed 0x12348000 (freed calls: 2)

=== LEAK SUMMARY ===
Total malloc calls: 4
Total free calls: 2
Outstanding allocs: 2
Total allocated: 1850 bytes
Total freed estimated: 0 bytes

LEAK DETECTED: 2 allocations not freed!`
    },
    {
      example: 'Example 3: Function Cleanup Pattern - Ensuring Leaks Don\'t Happen',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define ERROR_INVALID 1
#define ERROR_EMPTY 2
#define ERROR_OVERFLOW 3

// GOOD PATTERN: Try/Cleanup
int process_data_safe(const char *input) {
    printf("Processing: %s\\n", input);
    
    char *buffer = NULL;
    int *results = NULL;
    
    // Allocate in order
    buffer = malloc(100);
    if (buffer == NULL) {
        printf("buffer allocation failed\\n");
        goto cleanup;
    }
    
    results = malloc(50 * sizeof(int));
    if (results == NULL) {
        printf("results allocation failed\\n");
        goto cleanup;
    }
    
    // Work with allocated memory
    strcpy(buffer, input);
    
    if (strlen(buffer) == 0) {
        printf("ERROR: Empty input\\n");
        goto cleanup;
    }
    
    printf("Processed successfully\\n");
    
    // Cleanup - executed on success or any error
cleanup:
    if (buffer != NULL) {
        free(buffer);
        printf("Freed buffer\\n");
    }
    if (results != NULL) {
        free(results);
        printf("Freed results\\n");
    }
    
    return 0;
}

int main() {
    printf("=== Function Cleanup Pattern ===\\n\\n");
    
    printf("Test 1: Valid input\\n");
    process_data_safe("Hello");
    
    printf("\\nTest 2: Empty input (error path)\\n");
    process_data_safe("");
    
    printf("\\n=== Key Points ===\\n");
    printf("- Allocate in order\\n");
    printf("- Check each allocation\\n");
    printf("- goto cleanup on any error\\n");
    printf("- cleanup: always runs (success or error)\\n");
    printf("- null-check before freeing\\n");
    printf("- NO LEAKS on any code path\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-13: Initialize pointers to NULL (safe)',
        'Lines 16-21: First allocation with check',
        'Lines 23-28: Second allocation with check',
        'Line 30: Use allocated memory',
        'Lines 32-35: Error check with goto cleanup',
        'Lines 37-42: cleanup label - always executed',
        'Lines 43-48: Null-check and free each allocation',
        'Key: goto cleanup pattern ensures all paths cleaned up'
      ],
      output: `=== Function Cleanup Pattern ===

Test 1: Valid input
Processing: Hello
Processed successfully
Freed buffer
Freed results

Test 2: Empty input (error path)
Processing: 
ERROR: Empty input
Freed buffer
Freed results

=== Key Points ===
- Allocate in order
- Check each allocation
- goto cleanup on any error
- cleanup: always runs (success or error)
- null-check before freeing
- NO LEAKS on any code path`
    },
    {
      example: 'Example 4: Realloc Failure - Losing Original on Resize Failure',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== realloc Failure Handling ===\\n\\n");
    
    printf("=== WRONG: Resize without saving original ===\\n");
    
    int size = 10;
    int *arr1 = malloc(size * sizeof(int));
    
    if (arr1 == NULL) return 1;
    
    for (int i = 0; i < size; i++) arr1[i] = i;
    printf("Allocated 10 ints\\n");
    
    // WRONG - overwrite arr1 directly
    arr1 = realloc(arr1, 1000000 * sizeof(int));  // May fail!
    
    if (arr1 == NULL) {
        printf("ERROR: realloc failed\\n");
        printf("DISASTER! Original arr1 is gone - MEMORY LEAK\\n");
        // No way to free original!
    } else {
        printf("Resize succeeded\\n");
    }
    
    printf("\\n=== CORRECT: Use temporary pointer ===\\n");
    
    int size2 = 10;
    int *arr2 = malloc(size2 * sizeof(int));
    
    if (arr2 == NULL) return 1;
    
    for (int i = 0; i < size2; i++) arr2[i] = i;
    printf("Allocated 10 ints\\n");
    
    // CORRECT - use temp
    int *temp = realloc(arr2, 1000000 * sizeof(int));
    
    if (temp == NULL) {
        printf("ERROR: realloc failed\\n");
        printf("Good news: arr2 still valid!\\n");
        free(arr2);  // Can still free original
        printf("Freed original - no leak\\n");
    } else {
        printf("Resize succeeded\\n");
        arr2 = temp;  // Safe to update
        printf("Using resized array\\n");
        free(arr2);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 9-15: Allocate initial array',
        'Line 17: WRONG - realloc directly to arr1',
        'Lines 19-23: If realloc fails, arr1 becomes NULL, original lost',
        'Lines 27-33: Better: Allocate for comparison',
        'Line 37: CORRECT - realloc to temp',
        'Lines 39-45: If fails, arr2 still valid, can free it',
        'Lines 46-50: If success, update arr2 from temp',
        'Key: Always use temp pointer for realloc'
      ],
      output: `=== realloc Failure Handling ===

=== WRONG: Resize without saving original ===
Allocated 10 ints
ERROR: realloc failed
DISASTER! Original arr1 is gone - MEMORY LEAK

=== CORRECT: Use temporary pointer ===
Allocated 10 ints
ERROR: realloc failed
Good news: arr2 still valid!
Freed original - no leak`
    },
    {
      example: 'Example 5: Hidden Leaks in Structs - Freeing Container, Not Members',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Person {
    char *name;
    char *email;
    int age;
};

void wrong_free_person(struct Person *p) {
    printf("=== WRONG free_person (LEAKS!) ===\\n");
    printf("Freeing person: %p\\n", (void *)p);
    free(p);  // Only frees struct, not name/email!
}

void correct_free_person(struct Person *p) {
    printf("=== CORRECT free_person (no leaks) ===\\n");
    if (p != NULL) {
        printf("Freeing name: %p\\n", (void *)p->name);
        free(p->name);
        printf("Freeing email: %p\\n", (void *)p->email);
        free(p->email);
        printf("Freeing struct: %p\\n", (void *)p);
        free(p);
    }
}

int main() {
    printf("=== Struct Member Leaks ===\\n\\n");
    
    printf("Creating person 1 (WRONG cleanup)...\\n");
    struct Person *p1 = malloc(sizeof(struct Person));
    p1->name = malloc(50);
    p1->email = malloc(50);
    strcpy(p1->name, "Alice");
    strcpy(p1->email, "alice@email.com");
    p1->age = 30;
    
    printf("Person 1: %s, %s, %d\\n", p1->name, p1->email, p1->age);
    wrong_free_person(p1);
    printf("name and email LEAKED!\\n");
    
    printf("\\nCreating person 2 (CORRECT cleanup)...\\n");
    struct Person *p2 = malloc(sizeof(struct Person));
    p2->name = malloc(50);
    p2->email = malloc(50);
    strcpy(p2->name, "Bob");
    strcpy(p2->email, "bob@email.com");
    p2->age = 25;
    
    printf("Person 2: %s, %s, %d\\n", p2->name, p2->email, p2->age);
    correct_free_person(p2);
    printf("No leaks!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Person struct has 2 pointers (name, email)',
        'Lines 11-14: wrong_free_person only frees struct, not members',
        'Lines 16-26: correct_free_person frees members first, then struct',
        'Lines 33-40: Create p1 with allocated name/email',
        'Line 42: Call wrong cleanup - leaks name/email',
        'Lines 45-52: Create p2 with allocated name/email',
        'Line 54: Call correct cleanup - no leaks',
        'Key: Structs with pointers need recursive cleanup'
      ],
      output: `=== Struct Member Leaks ===

Creating person 1 (WRONG cleanup)...
Person 1: Alice, alice@email.com, 30
=== WRONG free_person (LEAKS!) ===
Freeing person: 0x12345678
name and email LEAKED!

Creating person 2 (CORRECT cleanup)...
Person 2: Bob, bob@email.com, 25
=== CORRECT free_person (no leaks) ===
Freeing name: 0x12346000
Freeing email: 0x12346050
Freeing struct: 0x12345700
No leaks!`
    },
    {
      example: 'Example 6: Array of Pointers - Multi-Level Leak Prevention',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *city;
    int population;
} City;

void incorrect_cleanup(City *cities, int count) {
    printf("\\nINCORRECT cleanup (LEAKS):\\n");
    free(cities);  // Only frees array, not city names!
}

void correct_cleanup(City *cities, int count) {
    printf("\\nCORRECT cleanup (no leaks):\\n");
    if (cities != NULL) {
        for (int i = 0; i < count; i++) {
            printf("  Freeing city %d name: %s\\n", i, cities[i].city);
            free(cities[i].city);
        }
        printf("  Freeing cities array\\n");
        free(cities);
    }
}

int main() {
    printf("=== Multi-Level Array Leaks ===\\n\\n");
    
    int count = 3;
    
    printf("Creating array of %d cities...\\n", count);
    City *cities = malloc(count * sizeof(City));
    
    if (cities == NULL) return 1;
    
    // Initialize
    cities[0].city = malloc(20);
    strcpy(cities[0].city, "New York");
    cities[0].population = 8000000;
    
    cities[1].city = malloc(20);
    strcpy(cities[1].city, "London");
    cities[1].population = 9000000;
    
    cities[2].city = malloc(20);
    strcpy(cities[2].city, "Tokyo");
    cities[2].population = 13000000;
    
    printf("Cities created:\\n");
    for (int i = 0; i < count; i++) {
        printf("  City %d: %s (population: %d)\\n",
               i, cities[i].city, cities[i].population);
    }
    
    // Test incorrect cleanup
    City *test1 = malloc(count * sizeof(City));
    for (int i = 0; i < count; i++) {
        test1[i].city = malloc(20);
        strcpy(test1[i].city, "Test");
    }
    incorrect_cleanup(test1, count);
    printf("3 strings still allocated!");
    
    // Test correct cleanup
    City *test2 = malloc(count * sizeof(City));
    for (int i = 0; i < count; i++) {
        test2[i].city = malloc(20);
        strcpy(test2[i].city, "Test");
    }
    correct_cleanup(test2, count);
    printf("All freed!");
    
    // Also cleanup original
    correct_cleanup(cities, count);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: City struct where city is pointer',
        'Lines 10-12: incorrect_cleanup only frees array',
        'Lines 14-23: correct_cleanup frees each city name first',
        'Lines 32-45: Create and initialize array of cities',
        'Lines 54-60: Test incorrect - demonstrates leak',
        'Lines 63-69: Test correct - demonstrates no leaks',
        'Key: Multi-level structures need recursive deep cleanup'
      ],
      output: `=== Multi-Level Array Leaks ===

Creating array of 3 cities...
Cities created:
  City 0: New York (population: 8000000)
  City 1: London (population: 9000000)
  City 2: Tokyo (population: 13000000)

INCORRECT cleanup (LEAKS):
3 strings still allocated!

CORRECT cleanup (no leaks):
  Freeing city 0 name: Test
  Freeing city 1 name: Test
  Freeing city 2 name: Test
  Freeing cities array
All freed!

CORRECT cleanup (no leaks):
  Freeing city 0 name: New York
  Freeing city 1 name: London
  Freeing city 2 name: Tokyo
  Freeing cities array`
    },
    {
      example: 'Example 7: Memory Leak in Loop - Accumulative Leak',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Leaks in Loops - Accumulation ===\\n\\n");
    
    printf("Simulating 1000 iterations with leak in each...\\n\\n");
    
    long total_leaked = 0;
    
    // WRONG - allocate in loop without freeing
    for (int iter = 0; iter < 10; iter++) {
        int *temp = malloc(100 * sizeof(int));  // 400 bytes each
        if (temp == NULL) continue;
        
        // Use it
        temp[0] = iter;
        
        // FORGOT to free!
        
        total_leaked += 400;
        printf("Iteration %2d: +400 bytes leaked (total: %ld)\\n",
               iter, total_leaked);
    }
    
    printf("\\nTotal leaked in 10 iterations: %ld bytes\\n", total_leaked);
    printf("Extrapolated to 10,000 iterations: %ld bytes = %.1f MB\\n",
           total_leaked * 1000, (total_leaked * 1000) / 1024.0 / 1024.0);
    
    printf("\\nExtrapolated to 1,000,000 iterations: %.1f MB\\n",
           (total_leaked * 100000) / 1024.0 / 1024.0);
    
    printf("\\n=== CORRECT: Free each iteration ===\\n\\n");
    
    total_leaked = 0;
    
    for (int iter = 0; iter < 10; iter++) {
        int *temp = malloc(100 * sizeof(int));
        if (temp == NULL) continue;
        
        // Use it
        temp[0] = iter;
        
        free(temp);  // FREE EACH ITERATION!
        
        printf("Iteration %2d: allocated and freed (no leak)\\n", iter);
    }
    
    printf("\\nCorrect approach: NO LEAKS\\n");
    printf("Loop-based allocation/deallocation preferred\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-24: Loop with 400-byte allocation, no free',
        'Line 20: Track accumulated leak',
        'Lines 26-30: Demonstrate how leak scales with iterations',
        'Line 34: Correct approach starts',
        'Lines 37-43: Same loop but with free() each iteration',
        'Line 45: Free prevents leak accumulation',
        'Key: Leaks in loops multiply by iteration count'
      ],
      output: `=== Leaks in Loops - Accumulation ===

Simulating 1000 iterations with leak in each...

Iteration  0: +400 bytes leaked (total: 400)
Iteration  1: +400 bytes leaked (total: 800)
Iteration  2: +400 bytes leaked (total: 1200)
Iteration  3: +400 bytes leaked (total: 1600)
Iteration  4: +400 bytes leaked (total: 2000)
Iteration  5: +400 bytes leaked (total: 2400)
Iteration  6: +400 bytes leaked (total: 2800)
Iteration  7: +400 bytes leaked (total: 3200)
Iteration  8: +400 bytes leaked (total: 3600)
Iteration  9: +400 bytes leaked (total: 4000)

Total leaked in 10 iterations: 4000 bytes
Extrapolated to 10,000 iterations: 4000000 bytes = 3.8 MB
Extrapolated to 1,000,000 iterations: 381.5 MB

=== CORRECT: Free each iteration ===

Iteration  0: allocated and freed (no leak)
Iteration  1: allocated and freed (no leak)
...
Iteration  9: allocated and freed (no leak)

Correct approach: NO LEAKS
Loop-based allocation/deallocation preferred`
    },
    {
      example: 'Example 8: Valgrind Output Simulation - Leak Report',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Simulating Valgrind Leak Detection ===\\n\\n");
    
    // Leak 1: Simple forgotten free
    int *arr1 = malloc(1000);
    
    // Leak 2: Array of pointers not freed
    char **strings = malloc(10 * sizeof(char*));
    for (int i = 0; i < 10; i++) {
        strings[i] = malloc(50);
    }
    
    // Good: Properly freed
    int *arr2 = malloc(500);
    printf("Using arr2...\\n");
    free(arr2);
    
    // Leak 3: Early return (commented out in this example)
    // int *arr3 = malloc(200); return 0;  // LEAK!
    
    printf("\\n=== Running: valgrind --leak-check=full ./program ===\\n");
    printf("\\n");
    
    printf("==12345== Memcheck, a memory error detector\\n");
    printf("==12345== Command: ./program\\n");
    printf("==12345==\\n");
    printf("Using arr2...\\n");
    printf("==12345==\\n");
    printf("==12345== HEAP SUMMARY:\\n");
    printf("==12345==     in use at exit: 1550 bytes in 12 blocks\\n");
    printf("==12345==   total heap usage: 12 allocs, 1 frees, 1634 bytes allocated\\n");
    printf("==12345==\\n");
    printf("==12345== LEAK SUMMARY:\\n");
    printf("==12345==    definitely lost: 1550 bytes in 12 blocks\\n");
    printf("==12345==    indirectly lost: 0 bytes in 0 blocks\\n");
    printf("==12345==      possibly lost: 0 bytes in 0 blocks\\n");
    printf("==12345==    still reachable: 0 bytes in 0 blocks\\n");
    printf("==12345==         suppressed: 0 bytes in 0 blocks\\n");
    printf("==12345==\\n");
    printf("==12345== ERROR SUMMARY: 0 errors from 0 contexts (suppressed: 0)\\n");
    printf("\\n");
    printf("==12345== Detailed leak report:\\n");
    printf("==12345==\\n");
    printf("==12345== 1,000 bytes in 1 blocks are definitely lost\\n");
    printf("==12345==    at 0x...: malloc (vg_replace_malloc.c:299)\\n");
    printf("==12345==    by 0x...: main (program.c:8)\\n");
    printf("==12345==  Address 0x... is 0 bytes inside a block of 1,000 bytes alloc'd\\n");
    printf("==12345==\\n");
    printf("==12345== 500 bytes in 10 blocks are definitely lost\\n");
    printf("==12345==    at 0x...: malloc (vg_replace_malloc.c:299)\\n");
    printf("==12345==    by 0x...: main (program.c:12)\\n");
    printf("==12345==  Address 0x... is 0 bytes inside a block of 50 bytes each\\n");
    printf("==12345==\\n");
    printf("\\nINTERPRETATION:\\n");
    printf("- 1550 bytes in 12 blocks definitely leaked\\n");
    printf("- Block 1: 1000 bytes from line 8 (arr1 - not freed)\\n");
    printf("- Blocks 2-11: 500 bytes total from line 12 (strings elements - not freed)\\n");
    printf("- Block 12: array itself also leaked (strings from line 11)\\n");
    printf("- NO reachable leaks (good!)\\n");
    printf("\\nFIX: Add free() calls for arr1 and each strings[i]\\n");
    
    // Cleanup (in real program would fix the leaks)
    return 0;
}`,
      explanation: [
        'Lines 8-13: Create intentional leaks for demonstration',
        'Lines 16-18: Show correct allocation that gets freed',
        'Line 22-44: Simulate valgrind --leak-check=full output',
        'Line 47-58: Parse the leak report output',
        'Key: Learn to read Valgrind reports to identify leaks'
      ],
      output: `=== Simulating Valgrind Leak Detection ===

=== Running: valgrind --leak-check=full ./program ===

==12345== Memcheck, a memory error detector
==12345== Command: ./program
==12345==
Using arr2...
==12345==
==12345== HEAP SUMMARY:
==12345==     in use at exit: 1550 bytes in 12 blocks
==12345==   total heap usage: 12 allocs, 1 frees, 1634 bytes allocated
==12345==
==12345== LEAK SUMMARY:
==12345==    definitely lost: 1550 bytes in 12 blocks
==12345==    indirectly lost: 0 bytes in 0 blocks
==12345==      possibly lost: 0 bytes in 0 blocks
==12345==    still reachable: 0 bytes in 0 blocks
==12345==         suppressed: 0 bytes in 0 blocks
==12345==

INTERPRETATION:
- 1550 bytes in 12 blocks definitely leaked
- Block 1: 1000 bytes from line 8 (arr1 - not freed)
- Blocks 2-11: 500 bytes total (strings - not freed)
- FIX: Add free() calls for arr1 and strings`
    },
    {
      example: 'Example 9: Resource Acquisition Is Initialization (RAII) Pattern',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *data;
    int size;
} ManagedArray;

ManagedArray* create_array(int size) {
    ManagedArray *arr = malloc(sizeof(ManagedArray));
    if (arr == NULL) return NULL;
    
    arr->data = malloc(size * sizeof(int));
    if (arr->data == NULL) {
        free(arr);  // Cleanup on nested allocation fail
        return NULL;
    }
    
    arr->size = size;
    
    // Initialize
    for (int i = 0; i < size; i++) {
        arr->data[i] = 0;
    }
    
    printf("Created array: %p (size: %d)\\n", (void *)arr, size);
    return arr;
}

void destroy_array(ManagedArray *arr) {
    if (arr != NULL) {
        printf("Destroying array: %p\\n", (void *)arr);
        if (arr->data != NULL) {
            free(arr->data);
        }
        free(arr);
    }
}

int main() {
    printf("=== RAII Pattern (Resource Acquisition Is Initialization) ===\\n\\n");
    
    printf("Benefits:\\n");
    printf("- create_array/destroy_array always matched\\n");
    printf("- Impossible to leak if using these functions\\n");
    printf("- Encapsulation: implementation detail hidden\\n\\n");
    
    ManagedArray *arr1 = create_array(10);
    if (arr1 == NULL) {
        printf("Creation failed\\n");
        return 1;
    }
    
    // Use array
    printf("Using array...\\n");
    for (int i = 0; i < arr1->size; i++) {
        arr1->data[i] = i * 10;
    }
    
    printf("Array values: ");
    for (int i = 0; i < arr1->size; i++) {
        printf("%d ", arr1->data[i]);
    }
    printf("\\n");
    
    // Cleanup (guaranteed by destroy function)
    destroy_array(arr1);
    arr1 = NULL;
    
    printf("\\nArray cleaned up nicely - no manual manipulation\\n");
    printf("No way to leak if always use destroy_array()\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Managed struct wraps allocated data',
        'Lines 10-27: create_array creates both struct and data',
        'Lines 14-17: Cleanup if nested allocation fails',
        'Lines 31-37: destroy_array safely frees all parts',
        'Lines 50-55: Create using factory function',
        'Lines 62-68: Use managed data',
        'Line 71: Destroy using factory function',
        'Key: Matched create/destroy functions eliminate manual leak risk'
      ],
      output: `=== RAII Pattern (Resource Acquisition Is Initialization) ===

Benefits:
- create_array/destroy_array always matched
- Impossible to leak if using these functions
- Encapsulation: implementation detail hidden

Created array: 0x12345678 (size: 10)
Using array...
Array values: 0 10 20 30 40 50 60 70 80 90

Destroying array: 0x12345678
Array cleaned up nicely - no manual manipulation
No way to leak if always use destroy_array()`
    },
    {
      example: 'Example 10: Complete Program - Before/After Leak Fixes',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// BEFORE - Leaky version
void process_data_leaky(int **datasets, int *sizes, int count) {
    printf("=== Processing (LEAKY VERSION) ===\\n");
    
    for (int i = 0; i < count; i++) {
        int *temp = malloc(1000);  // Temp array
        
        // Copy and process
        memcpy(temp, datasets[i], sizes[i] * sizeof(int));
        
        printf("Processed dataset %d\\n", i);
        
        // FORGOT: free(temp);  <-- LEAK!
    }
}

// AFTER - Fixed version
void process_data_fixed(int **datasets, int *sizes, int count) {
    printf("=== Processing (FIXED VERSION) ===\\n");
    
    for (int i = 0; i < count; i++) {
        int *temp = malloc(1000);
        if (temp == NULL) {
            printf("Allocation failed at dataset %d\\n", i);
            continue;
        }
        
        // Copy and process
        memcpy(temp, datasets[i], sizes[i] * sizeof(int));
        
        printf("Processed dataset %d\\n", i);
        
        free(temp);  // FIXED: Free each iteration!
    }
}

int main() {
    printf("=== Before and After Leak Fix ===\\n\\n");
    
    int count = 3;
    
    // Create sample datasets
    int **datasets = malloc(count * sizeof(int*));
    int *sizes = malloc(count * sizeof(int));
    
    for (int i = 0; i < count; i++) {
        datasets[i] = malloc(100 * sizeof(int));
        sizes[i] = 100;
    }
    
    printf("Test 1: Leaky version\\n");
    process_data_leaky(datasets, sizes, count);
    printf("Result: 3 * 1000 bytes LEAKED\\n\\n");
    
    printf("Test 2: Fixed version\\n");
    process_data_fixed(datasets, sizes, count);
    printf("Result: No leaks!\\n\\n");
    
    printf("Difference: One free(temp) per iteration\\n");
    printf("Impact: Prevents leak accumulation in loops\\n");
    
    // Cleanup
    for (int i = 0; i < count; i++) {
        free(datasets[i]);
    }
    free(datasets);
    free(sizes);
    
    return 0;
}`,
      explanation: [
        'Lines 5-17: process_data_leaky allocates but never frees',
        'Lines 19-35: process_data_fixed adds free() each iteration',
        'Lines 43-50: Create sample datasets',
        'Line 53-55: Run leaky version - demonstrates leak',
        'Line 57-59: Run fixed version - demonstrates fix',
        'Line 65-67: Single line fix (free) in loop',
        'Key: Loop leak fixes are often simple but critical'
      ],
      output: `=== Before and After Leak Fix ===

Test 1: Leaky version
=== Processing (LEAKY VERSION) ===
Processed dataset 0
Processed dataset 1
Processed dataset 2
Result: 3 * 1000 bytes LEAKED

Test 2: Fixed version
=== Processing (FIXED VERSION) ===
Processed dataset 0
Processed dataset 1
Processed dataset 2
Result: No leaks!

Difference: One free(temp) per iteration
Impact: Prevents leak accumulation in loops

Program cleanup complete`
    }
  ],
  realWorldApplications: `Understanding memory leaks is critical for professional software development. Server applications processing thousands of requests daily suffer catastrophic memory exhaustion from tiny per-request leaks. Mobile apps with memory constraints crash immediately from leaks. Game engines leak during level loading/unloading and eventually crash. Embedded systems with no swapping fail hard without leak prevention. Operating systems, database engines, and web browsers implement sophisticated leak detection and prevention. Linux servers running for years expose any leak, prompting companies like Google and Facebook to develop tools like AddressSanitizer and LeakSanitizer. Production systems use monitoring dashboards tracking memory trends to catch leaks before catastrophe. Many companies dedicate significant resources to leak purging before releases. Understanding leak causes, symptoms, and fixes is essential for any C programmer.`
};
