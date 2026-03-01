// Chapter 1: Dynamic Memory Allocation - malloc, calloc, realloc, free

export const memoryManagementChapter1 = {
  id: 'dynamic_allocation',
  title: 'Chapter 1: Dynamic Memory Allocation - malloc, calloc, realloc, free',
  info: `Dynamic memory allocation allows programs to request memory at runtime instead of compile time. The heap provides large, flexible memory for data that size is unknown or changes during execution.

MEMORY LAYOUT:
Stack (Auto):
  int x;              // Auto on stack, freed at scope end
  struct Employee e;  // Entire struct on stack (limited)

Heap (Dynamic):
  int *ptr = malloc(sizeof(int));    // Allocate on heap, persist until free()
  struct Employee *emp = malloc();   // Pointer on stack, data on heap

KEY FUNCTIONS:

1. malloc(size) - Memory Allocation
   void *ptr = malloc(size);         // Allocate size bytes
   Returns: address of allocated block OR NULL if failed
   Characteristics: Uninitialized (contains garbage)
   Must free: When done, call free(ptr)

2. calloc(count, size) - Cleared Allocation
   void *ptr = calloc(count, size);  // Allocate count*size bytes, ZERO INITIALIZED
   Returns: address OR NULL
   Characteristics: All bytes set to 0 (safer)
   Must free: When done, call free(ptr)

3. realloc(ptr, newSize) - Reallocate
   void *newptr = realloc(ptr, newSize);  // Resize existing block
   Returns: address of resized block (may differ!) OR NULL
   Preserves: Existing data in resized area
   Free: old ptr automatically handled by realloc
   DANGER: If newSize > old, new bytes uninitialized!

4. free(ptr) - Deallocate
   free(ptr);                        // Release memory, mark as available
   After free: ptr still holds address (dangling) - don't use!
   NULL is safe: free(NULL) does nothing (safe call)
   Double-free: free(ptr); free(ptr); = CRASH

WHEN TO USE EACH:
char *str = malloc(100);      // Unknown initial size
int *arr = calloc(50, sizeof(int()));  // Want guaranteed zeros
old_ptr = realloc(old_ptr, newsize);   // Need to resize existing
free(ptr);                    // Always when done

CRITICAL RULES:
1. Always check return value (malloc can fail)
2. Always free allocated memory (prevent leaks)
3. Never access after free() (use-after-free)
4. Never double-free (crash!)
5. Set to NULL after free() (optional but good practice)`,
  useCases: [
    { case: 'String Buffers', example: 'char *buffer = malloc(1024); Read user input dynamically' },
    { case: 'Dynamic Arrays', example: 'int *arr = malloc(n * sizeof(int)); Array size from user input' },
    { case: 'Linked Lists', example: 'struct Node *head = malloc(sizeof(struct Node)); Create list nodes' },
    { case: 'Matrix/Grid', example: 'int **matrix = malloc(rows * sizeof(int*)); 2D arrays' },
    { case: 'Growing Arrays', example: 'arr = realloc(arr, newSize); Resize when full' },
    { case: 'Struct Objects', example: 'struct Person *p = malloc(sizeof(struct Person)); Create objects' }
  ],
  features: [
    { feature: 'malloc() Allocation', example: 'void *ptr = malloc(size); Allocate uninitialized bytes' },
    { feature: 'calloc() Zero Init', example: 'void *ptr = calloc(count, size); Allocate and zero-fill' },
    { feature: 'realloc() Resize', example: 'ptr = realloc(ptr, newSize); Change allocation size' },
    { feature: 'free() Deallocation', example: 'free(ptr); Release memory, mark available' },
    { feature: 'NULL Check', example: 'if (ptr == NULL) return ERR; Check allocation success' },
    { feature: 'Pointer Arithmetic', example: 'ptr++, ptr += 5; Navigate allocated memory' }
  ],
  tricks: [
    {
      trick: 'malloc() returns uninitialized garbage - ALWAYS initialize or use calloc()',
      description: 'malloc() fast but data contains random values. calloc() slower but zeroed. Use calloc() for safety',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== malloc vs calloc Initialization ===\\n\\n");
    
    // malloc - UNINITIALIZED (garbage values)
    int *arr1 = malloc(5 * sizeof(int));
    printf("malloc array (uninitialized):\\n");
    for (int i = 0; i < 5; i++) {
        printf("  arr1[%d] = %d (garbage!)\\n", i, arr1[i]);
    }
    
    // calloc - INITIALIZED to 0
    int *arr2 = calloc(5, sizeof(int));
    printf("\\ncalloc array (zeroed):\\n");
    for (int i = 0; i < 5; i++) {
        printf("  arr2[%d] = %d (safe!)\\n", i, arr2[i]);
    }
    
    // Proper malloc usage - MUST initialize
    int *arr3 = malloc(5 * sizeof(int));
    for (int i = 0; i < 5; i++) {
        arr3[i] = i * 10;  // Initialize immediately
    }
    printf("\\nmalloced and initialized:\\n");
    for (int i = 0; i < 5; i++) {
        printf("  arr3[%d] = %d\\n", i, arr3[i]);
    }
    
    free(arr1);
    free(arr2);
    free(arr3);
    
    printf("\\nBEST PRACTICE: Use calloc() for arrays (safer!)\\n");
    
    return 0;
}`
    },
    {
      trick: 'ALWAYS check malloc/calloc return value - can fail and return NULL!',
      description: 'malloc() can fail if not enough memory. Using NULL pointer causes crash. Must check before use',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Checking malloc Return Value ===\\n\\n");
    
    // WRONG - don't check (crashes if malloc fails)
    // int *arr = malloc(1000000 * sizeof(int));
    // arr[0] = 10;  // CRASH if malloc returned NULL!
    
    // CORRECT - check before use
    int *arr = malloc(1000000 * sizeof(int));
    
    if (arr == NULL) {
        printf("ERROR: malloc failed - not enough memory!\\n");
        return 1;  // Exit with error
    }
    
    printf("malloc succeeded, memory allocated\\n");
    arr[0] = 10;
    printf("arr[0] = %d\\n", arr[0]);
    
    free(arr);
    
    printf("\\nAlways check: if (ptr == NULL) {...}\\n");
    
    return 0;
}`
    },
    {
      trick: 'realloc() can move memory - old pointer becomes invalid, use return value!',
      description: 'realloc() may move data to different address. Must ALWAYS use returned pointer, never old one',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== realloc() Address Change ===\\n\\n");
    
    // Allocate initial
    int *arr = malloc(3 * sizeof(int));
    arr[0] = 10; arr[1] = 20; arr[2] = 30;
    
    printf("Original: addr=%p, data={%d, %d, %d}\\n", 
           (void *)arr, arr[0], arr[1], arr[2]);
    
    // WRONG - reuse old pointer
    // int *oldarr = arr;
    // realloc(arr, 5 * sizeof(int));  // May move!
    // oldarr[0] = ???  // CRASH - oldarr now invalid!
    
    // CORRECT - use realloc return value
    int *newarr = realloc(arr, 5 * sizeof(int));
    
    if (newarr == NULL) {
        printf("realloc failed\\n");
        free(arr);  // Free original on failure
        return 1;
    }
    
    printf("After realloc: addr=%p, data={%d, %d, %d, ?, ?}\\n", 
           (void *)newarr, newarr[0], newarr[1], newarr[2]);
    printf("Address changed: %s\\n", arr != newarr ? "YES" : "NO");
    
    newarr[3] = 40;
    newarr[4] = 50;
    
    printf("After init: data={%d, %d, %d, %d, %d}\\n",
           newarr[0], newarr[1], newarr[2], newarr[3], newarr[4]);
    
    free(newarr);
    
    printf("\\nAlways: ptr = realloc(ptr, newsize);\\n");
    
    return 0;
}`
    },
    {
      trick: 'free(NULL) is safe, but free(invalid) or double-free() crashes program!',
      description: 'NULL is always safe to free. Any other invalid pointer or freeing twice = crash. Set to NULL after free',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Free Safety Rules ===\\n\\n");
    
    int *ptr = malloc(sizeof(int));
    if (ptr == NULL) return 1;
    
    *ptr = 42;
    printf("Before free: ptr=%p, *ptr=%d\\n", (void *)ptr, *ptr);
    
    // Safe: free the allocated memory
    free(ptr);
    printf("After free: memory released\\n");
    
    // ptr still holds old address (dangling pointer!)
    printf("Dangling ptr=%p (DON'T USE!)\\n", (void *)ptr);
    
    // WRONG - access after free (use-after-free)
    // printf("*ptr = %d\\n", *ptr);  // CRASH/undefined
    
    // WRONG - double free (crash!)
    // free(ptr);  // CRASH!!!
    
    // CORRECT - set to NULL after free
    ptr = NULL;
    printf("After setting to NULL: ptr=%p\\n", (void *)ptr);
    
    // Safe to check and free NULL
    if (ptr == NULL) {
        printf("Pointer is NULL - safe\\n");
    }
    
    free(ptr);  // free(NULL) does nothing - safe!
    
    printf("\\nRULES: free(NULL)=OK, free(invalid)=CRASH, double-free=CRASH\\n");
    
    return 0;
}`
    },
    {
      trick: 'sizeof() on pointer gives pointer size (8 bytes), not what it points to!',
      description: 'sizeof(ptr) = sizeof(pointer) not sizeof(type). Use sizeof(*ptr) or sizeof(type) for allocation',
      example: `#include <stdio.h>
#include <stdlib.h>

struct Employee {
    int id;
    char name[50];
    float salary;
};

int main() {
    printf("=== sizeof() Mistakes ===\\n\\n");
    
    printf("Pointer sizes (always same):\\n");
    int *iptr;
    char *cptr;
    struct Employee *eptr;
    
    printf("  sizeof(int *) = %zu\\n", sizeof(int *));
    printf("  sizeof(char *) = %zu\\n", sizeof(char *));
    printf("  sizeof(struct Employee *) = %zu\\n", sizeof(struct Employee *));
    
    printf("\\nWHAT THEY POINT TO:\\n");
    printf("  sizeof(int) = %zu\\n", sizeof(int));
    printf("  sizeof(char) = %zu\\n", sizeof(char));
    printf("  sizeof(struct Employee) = %zu\\n", sizeof(struct Employee));
    
    printf("\\n=== CORRECT vs WRONG ===\\n");
    
    // WRONG - allocates pointer size (8 bytes), not struct!
    struct Employee *emp1 = malloc(sizeof(struct Employee *));  // Only 8 bytes!
    printf("WRONG: malloc(sizeof(struct Employee *)) = %zu bytes\\n", 
           sizeof(struct Employee *));
    
    // CORRECT - allocates full struct size
    struct Employee *emp2 = malloc(sizeof(struct Employee));     // Full struct!
    printf("CORRECT: malloc(sizeof(struct Employee)) = %zu bytes\\n",
           sizeof(struct Employee));
    
    // BEST - using dereferenced pointer
    struct Employee *emp3 = malloc(sizeof(*emp3));  // Sizeof what ptr points to
    printf("BEST: malloc(sizeof(*emp3)) = %zu bytes\\n", sizeof(*emp3));
    
    free(emp1);
    free(emp2);
    free(emp3);
    
    printf("\\nALWAYS: malloc(sizeof(type)) or malloc(sizeof(*ptr))\\n");
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic malloc - Allocate and Use Memory',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Basic malloc Usage ===\\n\\n");
    
    // Allocate memory for single integer
    int *ptr = malloc(sizeof(int));
    
    if (ptr == NULL) {
        printf("malloc failed!\\n");
        return 1;
    }
    
    printf("Memory allocated (size: %zu bytes)\\n", sizeof(int));
    printf("Pointer address: %p\\n", (void *)ptr);
    
    // Use allocated memory
    *ptr = 42;
    printf("Stored value: %d\\n", *ptr);
    
    // Modify through pointer
    *ptr = 100;
    printf("Modified value: %d\\n", *ptr);
    
    // Free the memory
    free(ptr);
    printf("Memory freed\\n");
    
    // Optional but safe - set to NULL
    ptr = NULL;
    if (ptr == NULL) {
        printf("Pointer set to NULL\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Line 8: malloc(sizeof(int)) allocates 4 bytes for int',
        'Lines 10-13: Check if malloc returned NULL (failure check)',
        'Line 15: sizeof(int) typically 4 bytes',
        'Line 18-20: Dereference pointer (*ptr) to use allocated memory',
        'Line 23-24: Modify value through pointer',
        'Line 27: free() deallocates memory back to heap',
        'Line 30: Set to NULL after freeing (good practice)',
        'Key: Always allocate, check, use, free, and clear pointer'
      ],
      output: `=== Basic malloc Usage ===

Memory allocated (size: 4 bytes)
Pointer address: 0x12345678
Stored value: 42
Modified value: 100
Memory freed
Pointer set to NULL`
    },
    {
      example: 'Example 2: Dynamic Array with malloc - Variable Size',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Dynamic Array Allocation ===\\n\\n");
    
    // Read size from user (array size unknown at compile time)
    int size = 5;  // In real program: scanf("%d", &size);
    printf("Creating array of size %d\\n", size);
    
    // Allocate array dynamically
    int *arr = malloc(size * sizeof(int));
    
    if (arr == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    printf("Allocated: %d * %zu = %zu bytes\\n", 
           size, sizeof(int), size * sizeof(int));
    
    // Initialize array
    printf("Initializing values:\\n");
    for (int i = 0; i < size; i++) {
        arr[i] = (i + 1) * 10;
        printf("  arr[%d] = %d\\n", i, arr[i]);
    }
    
    // Calculate sum
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    printf("\\nSum of array: %d\\n", sum);
    printf("Average: %.1f\\n", (float)sum / size);
    
    // Free the array
    free(arr);
    printf("\\nArray freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'Line 8: Array size determined at runtime (not compile time)',
        'Line 11: malloc(size * sizeof(int)) allocates space for size integers',
        'Line 13-16: Check for allocation failure',
        'Lines 22-26: Initialize array elements using indexing (arr[i])',
        'Lines 29-33: Use array for calculations',
        'Line 36: free(arr) releases entire array',
        'Key: malloc enables arrays of user-determined size'
      ],
      output: `=== Dynamic Array Allocation ===

Creating array of size 5
Allocated: 5 * 4 = 20 bytes
Initializing values:
  arr[0] = 10
  arr[1] = 20
  arr[2] = 30
  arr[3] = 40
  arr[4] = 50

Sum of array: 150
Average: 30.0

Array freed successfully`
    },
    {
      example: 'Example 3: calloc - Allocate and Zero-Initialize',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student {
    int rollNo;
    char name[30];
    float gpa;
};

int main() {
    printf("=== calloc() Zero Initialization ===\\n\\n");
    
    int numStudents = 3;
    
    // calloc allocates AND zeros all bytes
    struct Student *students = calloc(numStudents, sizeof(struct Student));
    
    if (students == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    printf("Allocated %d students (calloc zeroed memory)\\n\\n", numStudents);
    
    // Initialize manually
    students[0].rollNo = 101;
    strcpy(students[0].name, "Alice");
    students[0].gpa = 9.2;
    
    students[1].rollNo = 102;
    strcpy(students[1].name, "Bob");
    students[1].gpa = 8.5;
    
    students[2].rollNo = 103;
    strcpy(students[2].name, "Charlie");
    students[2].gpa = 8.9;
    
    printf("Student Records:\\n");
    printf("Roll | Name      | GPA\\n");
    printf("----|-----------|-----\\n");
    
    for (int i = 0; i < numStudents; i++) {
        printf("%4d | %-9s | %.2f\\n", 
               students[i].rollNo, students[i].name, students[i].gpa);
    }
    
    // calloc benefit: all fields started at 0 before our initialization
    printf("\\nBenefit: calloc zeroed memory prevents garbage values\\n");
    
    free(students);
    printf("\\nArray freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 16: calloc(count, size) allocates count*size bytes and zeros them',
        'Line 18-21: Check for allocation failure',
        'Line 23: calloc zeroed all memory, preventing garbage values',
        'Lines 26-35: Manually initialize struct fields',
        'Lines 39-44: Display initialized records',
        'Line 48: calloc advantage = zero initialization (safer than malloc)',
        'Key: Use calloc when you need guaranteed zeros'
      ],
      output: `=== calloc() Zero Initialization ===

Allocated 3 students (calloc zeroed memory)

Student Records:
Roll | Name      | GPA
----|-----------|-----
 101 | Alice     | 9.20
 102 | Bob       | 8.50
 103 | Charlie   | 8.90

Benefit: calloc zeroed memory prevents garbage values

Array freed`
    },
    {
      example: 'Example 4: realloc() - Resizing Allocated Memory',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== realloc() Resize Allocated Memory ===\\n\\n");
    
    int capacity = 3;
    int count = 0;
    
    // Initial allocation
    int *arr = malloc(capacity * sizeof(int));
    if (arr == NULL) return 1;
    
    printf("Initial capacity: %d\\n", capacity);
    printf("Initial address: %p\\n\\n", (void *)arr);
    
    // Add elements until full, then realloc
    int values[] = {10, 20, 30, 40, 50};
    int numValues = 5;
    
    for (int i = 0; i < numValues; i++) {
        // Check if full
        if (count >= capacity) {
            printf("Array full! Resizing from %d to %d\\n", capacity, capacity * 2);
            
            // Resize with realloc
            int *newArr = realloc(arr, (capacity * 2) * sizeof(int));
            
            if (newArr == NULL) {
                printf("realloc failed!\\n");
                free(arr);
                return 1;
            }
            
            arr = newArr;  // Use new pointer
            printf("New address: %p\\n", (void *)arr);
            capacity *= 2;
            
            // Initialize new allocated space
            for (int j = count; j < capacity; j++) {
                arr[j] = 0;
            }
        }
        
        arr[count] = values[i];
        printf("Added %d at index %d\\n", arr[count], count);
        count++;
    }
    
    printf("\\nFinal array: ");
    for (int i = 0; i < count; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    printf("Used %d of %d capacity\\n", count, capacity);
    
    free(arr);
    printf("\\nMemory freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 7: capacity tracks allocated size, count tracks used',
        'Line 10: Initial malloc allocates space for 3 elements',
        'Lines 20-42: Add elements, realloc when full',
        'Line 24: realloc() resizes to double capacity',
        'Line 26-29: Check realloc failure and use new pointer',
        'Line 31: Update arr to point to resized block',
        'Lines 36-38: Initialize newly allocated space',
        'Key: realloc enables dynamic arrays that grow as needed'
      ],
      output: `=== realloc() Resize Allocated Memory ===

Initial capacity: 3
Initial address: 0x12345678

Array full! Resizing from 3 to 6
New address: 0x12345700
Added 10 at index 0
Added 20 at index 1
Added 30 at index 2
Array full! Resizing from 6 to 12
New address: 0x12346000
Added 40 at index 3
Added 50 at index 4

Final array: 10 20 30 40 50
Used 5 of 12 capacity

Memory freed`
    },
    {
      example: 'Example 5: String Dynamic Allocation - Building Strings at Runtime',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Dynamic String Allocation ===\\n\\n");
    
    // Allocate buffer for string
    char *buffer = malloc(100);  // 100 bytes for string + null terminator
    
    if (buffer == NULL) {
        printf("malloc failed\\n");
        return 1;
    }
    
    // Build string dynamically
    strcpy(buffer, "Hello");
    printf("String: %s (length: %zu)\\n", buffer, strlen(buffer));
    
    // Concatenate
    strcat(buffer, " ");
    strcat(buffer, "World");
    printf("String: %s (length: %zu)\\n", buffer, strlen(buffer));
    
    // Copy to another string (dynamic)
    char *copy = malloc(strlen(buffer) + 1);  // +1 for null terminator
    if (copy == NULL) {
        free(buffer);
        return 1;
    }
    
    strcpy(copy, buffer);
    printf("\\nCopy: %s\\n", copy);
    
    // Reverse string using dynamic allocation
    char *reversed = malloc(strlen(buffer) + 1);
    if (reversed == NULL) {
        free(buffer);
        free(copy);
        return 1;
    }
    
    int len = strlen(buffer);
    for (int i = 0; i < len; i++) {
        reversed[i] = buffer[len - 1 - i];
    }
    reversed[len] = '\\0';  // Null terminate
    
    printf("Reversed: %s\\n", reversed);
    
    // Free all allocated memory
    free(buffer);
    free(copy);
    free(reversed);
    
    printf("\\nAll strings freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 8: malloc(100) allocates 100 bytes for string buffer',
        'Lines 10-13: Check allocation success',
        'Line 16: strcpy() copies string into allocated buffer',
        'Lines 21-22: strcat() concatenates to allocated buffer',
        'Line 25: malloc(strlen() + 1) allocates exact size needed (+ null terminator)',
        'Line 35: Allocate reversed string',
        'Lines 41-45: Build reversed string manually',
        'Line 46: Don\'t forget null terminator!',
        'Lines 49-51: Free all allocated strings',
        'Key: Dynamic allocation enables runtime string manipulation'
      ],
      output: `=== Dynamic String Allocation ===

String: Hello (length: 5)
String: Hello World (length: 11)

Copy: Hello World
Reversed: dlroW olleH

All strings freed`
    },
    {
      example: 'Example 6: Memory for Structs - Dynamic Object Creation',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Book {
    int bookId;
    char title[50];
    char author[30];
    float price;
};

int main() {
    printf("=== Dynamically Allocated Structs ===\\n\\n");
    
    // Allocate single struct
    struct Book *book1 = malloc(sizeof(struct Book));
    
    if (book1 == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    // Initialize struct
    book1->bookId = 1;
    strcpy(book1->title, "The C Programming Language");
    strcpy(book1->author, "Kernighan & Ritchie");
    book1->price = 89.99;
    
    printf("Single Book:\\n");
    printf("  ID: %d\\n", book1->bookId);
    printf("  Title: %s\\n", book1->title);
    printf("  Author: %s\\n", book1->author);
    printf("  Price: $%.2f\\n\\n", book1->price);
    
    // Allocate array of structs
    int numBooks = 3;
    struct Book *library = malloc(numBooks * sizeof(struct Book));
    
    if (library == NULL) {
        free(book1);
        printf("Allocation failed\\n");
        return 1;
    }
    
    // Initialize array
    struct Book bookData[] = {
        {101, "C Basics", "Steven", 45.99},
        {102, "Advanced C", "Michael", 65.99},
        {103, "C Mastery", "David", 79.99}
    };
    
    for (int i = 0; i < numBooks; i++) {
        library[i] = bookData[i];
    }
    
    printf("Library (%d books):\\n", numBooks);
    printf("ID  | Title          | Author   | Price\\n");
    printf("----|----------------|----------|-------\\n");
    
    for (int i = 0; i < numBooks; i++) {
        printf("%3d | %-14s | %-8s | $%6.2f\\n",
               library[i].bookId,
               library[i].title,
               library[i].author,
               library[i].price);
    }
    
    // Free all
    free(book1);
    free(library);
    
    printf("\\nAll allocations freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 15: malloc(sizeof(struct Book)) allocates single struct',
        'Lines 17-20: Check allocation success',
        'Lines 23-26: Initialize using arrow operator (->)',
        'Lines 33-35: malloc(count * size) allocates array of structs',
        'Lines 37-40: Check array allocation success',
        'Lines 44-48: Initialize array from local data',
        'Lines 50-53: Copy local data to allocated array',
        'Lines 56-64: Display from allocated memory',
        'Lines 67-68: Free both single struct and array',
        'Key: malloc enables dynamic object creation'
      ],
      output: `=== Dynamically Allocated Structs ===

Single Book:
  ID: 1
  Title: The C Programming Language
  Author: Kernighan & Ritchie
  Price: $89.99

Library (3 books):
ID  | Title          | Author   | Price
----|----------------|----------|-------
101 | C Basics       | Steven   | $45.99
102 | Advanced C     | Michael  | $65.99
103 | C Mastery      | David    | $79.99

All allocations freed`
    },
    {
      example: 'Example 7: Safe Realloc Pattern - Growing Buffer',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INITIAL_SIZE 10
#define GROWTH_FACTOR 2

int main() {
    printf("=== Safe realloc() Pattern ===\\n\\n");
    
    int capacity = INITIAL_SIZE;
    int count = 0;
    
    int *arr = malloc(capacity * sizeof(int));
    if (arr == NULL) return 1;
    
    printf("Initial capacity: %d\\n", capacity);
    
    // Simulate adding many elements
    for (int i = 1; i <= 25; i++) {
        // Check if need to grow
        if (count >= capacity) {
            int newCapacity = capacity * GROWTH_FACTOR;
            printf("Grew buffer: %d -> %d\\n", capacity, newCapacity);
            
            // Safe realloc pattern
            int *temp = realloc(arr, newCapacity * sizeof(int));
            
            if (temp == NULL) {
                printf("realloc failed - keeping old array\\n");
                // Old array still valid in arr
                free(arr);
                return 1;
            }
            
            arr = temp;  // Safe: only update if realloc succeeded
            capacity = newCapacity;
        }
        
        arr[count] = i * 100;
        printf("  Added element %d: %d\\n", count + 1, arr[count]);
        count++;
    }
    
    printf("\\nFinal: %d elements in capacity %d\\n", count, capacity);
    
    free(arr);
    printf("Memory freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 11-13: Track capacity and count separately',
        'Line 20-22: Check if realloc needed before full',
        'Line 23-24: Calculate new capacity with growth factor',
        'Line 27: Use temp pointer for realloc (preserve old ptr)',
        'Lines 29-33: Check failure - if temp NULL, arr still valid',
        'Line 35: Only update arr if realloc succeeded',
        'Lines 40-43: Add elements and track count',
        'Key: Safe pattern protects against realloc failure'
      ],
      output: `=== Safe realloc() Pattern ===

Initial capacity: 10
Grew buffer: 10 -> 20
  Added element 1: 100
  ... (adding more elements)
  Added element 10: 1000
Grew buffer: 20 -> 40
  Added element 11: 1100
  ... (continuing)
  Added element 25: 2500

Final: 25 elements in capacity 40
Memory freed`
    },
    {
      example: 'Example 8: 2D Dynamic Arrays - Dynamic Matrix',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Dynamic 2D Array (Matrix) ===\\n\\n");
    
    int rows = 3, cols = 4;
    
    // Allocate array of pointers (one for each row)
    int **matrix = malloc(rows * sizeof(int *));
    if (matrix == NULL) return 1;
    
    printf("Allocating %dx%d matrix\\n", rows, cols);
    
    // Allocate each row
    for (int i = 0; i < rows; i++) {
        matrix[i] = malloc(cols * sizeof(int));
        if (matrix[i] == NULL) return 1;
    }
    
    // Initialize matrix
    int value = 1;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            matrix[i][j] = value++;
        }
    }
    
    printf("\\nMatrix:\\n");
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%3d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    // Calculate sum of row 1
    int rowSum = 0;
    for (int j = 0; j < cols; j++) {
        rowSum += matrix[1][j];
    }
    printf("\\nSum of row 1: %d\\n", rowSum);
    
    // Free matrix (reverse order: rows first, then array)
    for (int i = 0; i < rows; i++) {
        free(matrix[i]);
    }
    free(matrix);
    
    printf("Matrix freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 10: malloc array of pointers (rows)',
        'Lines 16-18: Allocate each row individually',
        'Lines 21-26: Initialize matrix using [][] notation',
        'Lines 29-33: Display matrix row by row',
        'Lines 36-39: Calculate row sum using indexing',
        'Lines 42-45: Free in correct order (rows first, then array)',
        'Key: Dynamic 2D arrays require two levels of allocation'
      ],
      output: `=== Dynamic 2D Array (Matrix) ===

Allocating 3x4 matrix

Matrix:
  1   2   3   4
  5   6   7   8
  9  10  11  12

Sum of row 1: 26
Matrix freed`
    },
    {
      example: 'Example 9: Linked List Node Creation - Dynamic List Building',
      code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node* createNode(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));
    if (newNode == NULL) return NULL;
    
    newNode->data = value;
    newNode->next = NULL;
    return newNode;
}

int main() {
    printf("=== Linked List with Dynamic Nodes ===\\n\\n");
    
    // Create first node
    struct Node *head = createNode(10);
    if (head == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    // Create and link more nodes
    struct Node *current = head;
    
    printf("Creating linked list: 10 -> 20 -> 30 -> 40\\n");
    
    for (int i = 20; i <= 40; i += 10) {
        struct Node *newNode = createNode(i);
        if (newNode == NULL) return 1;
        
        current->next = newNode;
        current = newNode;
    }
    
    // Display list
    printf("\\nList contents: ");
    struct Node *p = head;
    while (p != NULL) {
        printf("%d -> ", p->data);
        p = p->next;
    }
    printf("NULL\\n");
    
    // Free entire list
    printf("\\nFreeing list...\\n");
    p = head;
    while (p != NULL) {
        struct Node *temp = p;
        p = p->next;
        free(temp);
    }
    
    printf("List freed\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-7: Node struct with data and next pointer',
        'Lines 9-15: createNode() factory allocates and initializes node',
        'Line 21: Create head node dynamically',
        'Lines 27-37: Create and link additional nodes',
        'Lines 40-46: Traverse and display list',
        'Lines 50-56: Free entire list (traverse and free each)',
        'Key: Linked lists require dynamic allocation of nodes'
      ],
      output: `=== Linked List with Dynamic Nodes ===

Creating linked list: 10 -> 20 -> 30 -> 40

List contents: 10 -> 20 -> 30 -> 40 -> NULL

Freeing list...
List freed`
    },
    {
      example: 'Example 10: Complete Program - Contact Database with Dynamic Storage',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Contact {
    int id;
    char name[50];
    char phone[20];
    char email[50];
};

int main() {
    printf("=== Dynamic Contact Database ===\\n\\n");
    
    int capacity = 5;
    int count = 0;
    
    struct Contact *contacts = malloc(capacity * sizeof(struct Contact));
    if (contacts == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    printf("Initial capacity: %d contacts\\n\\n", capacity);
    
    // Add sample contacts
    struct Contact data[] = {
        {1, "Alice Johnson", "555-1001", "alice@email.com"},
        {2, "Bob Smith", "555-1002", "bob@email.com"},
        {3, "Charlie Brown", "555-1003", "charlie@email.com"},
        {4, "Diana Prince", "555-1004", "diana@email.com"},
        {5, "Eve Wilson", "555-1005", "eve@email.com"},
        {6, "Frank Miller", "555-1006", "frank@email.com"}
    };
    
    // Add contacts with realloc if needed
    int numData = 6;
    for (int i = 0; i < numData; i++) {
        if (count >= capacity) {
            capacity *= 2;
            printf("Growing capacity to: %d\\n", capacity);
            
            struct Contact *temp = realloc(contacts, capacity * sizeof(struct Contact));
            if (temp == NULL) {
                printf("realloc failed\\n");
                free(contacts);
                return 1;
            }
            contacts = temp;
        }
        
        contacts[count] = data[i];
        count++;
    }
    
    printf("\\nContacts stored: %d/%d\\n\\n", count, capacity);
    
    printf("Contact List:\\n");
    printf("ID | Name           | Phone      | Email\\n");
    printf("----|----------------|------------|------------------\\n");
    
    for (int i = 0; i < count; i++) {
        printf("%2d | %-14s | %-10s | %s\\n",
               contacts[i].id,
               contacts[i].name,
               contacts[i].phone,
               contacts[i].email);
    }
    
    // Search
    printf("\\nSearching for 'Diana'...\\n");
    for (int i = 0; i < count; i++) {
        if (strstr(contacts[i].name, "Diana") != NULL) {
            printf("Found: %s - %s - %s\\n", 
                   contacts[i].name,
                   contacts[i].phone,
                   contacts[i].email);
        }
    }
    
    // Free all
    free(contacts);
    printf("\\nDatabase freed\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-10: Contact struct with fields',
        'Lines 14-16: Capacity and count tracking',
        'Lines 18-22: Initial allocation with check',
        'Lines 25-32: Sample contact data',
        'Lines 35-49: Add contacts with realloc on capacity exceeded',
        'Lines 52-59: Display all contacts',
        'Lines 61-67: Search functionality',
        'Lines 70: Free allocated memory',
        'Key: Complete system using malloc/realloc for dynamic storage'
      ],
      output: `=== Dynamic Contact Database ===

Initial capacity: 5 contacts

Growing capacity to: 10

Contacts stored: 6/10

Contact List:
ID | Name           | Phone      | Email
----|----------------|------------|------------------
 1 | Alice Johnson  | 555-1001   | alice@email.com
 2 | Bob Smith      | 555-1002   | bob@email.com
 3 | Charlie Brown  | 555-1003   | charlie@email.com
 4 | Diana Prince   | 555-1004   | diana@email.com
 5 | Eve Wilson     | 555-1005   | eve@email.com
 6 | Frank Miller   | 555-1006   | frank@email.com

Searching for 'Diana'...
Found: Diana Prince - 555-1004 - diana@email.com

Database freed`
    }
  ],
  realWorldApplications: `Dynamic memory allocation is essential for real-world systems. Web servers use malloc for request buffers and connection structures. Databases use malloc for query results and index buffers. Game engines use malloc for entity management and resource loading. Image processing uses malloc for pixel buffers (often huge). Compilers use malloc for parse trees and symbol tables. Operating systems use malloc for process control blocks and file descriptors. Network libraries use malloc for packet buffers and connection state. Video players use malloc for frame buffers and codec workspaces. Any program processing variable-size data depends on malloc/free for memory management.`
};
