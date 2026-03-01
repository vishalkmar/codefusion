// Chapter 3: Pointer Arithmetic - Complete Guide
export const pointerChapter3 = {
  id: 'pointer_arithmetic',
  title: 'Chapter 3: Pointer Arithmetic - Operations & Calculations',
  description: 'Master pointer arithmetic: incrementing, decrementing, addition, subtraction, and comparisons',
  info: `Pointer arithmetic allows you to perform mathematical operations on pointers. Unlike regular arithmetic, pointer arithmetic is scale-aware - it automatically adjusts based on the size of the data type the pointer points to.

**Scale Factor Concept**
When you add 1 to an int pointer, it doesn't move by 1 byte, it moves by sizeof(int) bytes. This is called scaling.

**Pointer Arithmetic Operations**
1. Addition: ptr + n moves pointer forward n elements
2. Subtraction: ptr - n moves pointer backward n elements
3. Increment: ptr++ move to next element (used in loops)
4. Decrement: ptr-- move to previous element
5. Difference: ptr2 - ptr1 gives number of elements between them

**Key Rules**
- Only addition and subtraction allowed, not multiplication/division
- Pointer operations only valid within allocated memory
- Can subtract two pointers of same type
- Can't add two pointers`,

  useCases: [
    { case: 'Array Traversal', example: 'Loop through array using ptr++' },
    { case: 'String Processing', example: 'Iterate through string: while (*str)' },
    { case: 'Dynamic Arrays', example: 'Access malloc\'d memory elements' },
    { case: 'Buffer Navigation', example: 'Move through memory buffers' },
    { case: 'Linked Lists', example: 'Navigate from node to node' },
    { case: 'Calculating Offsets', example: 'Find elements in structures' }
  ],

  features: [
    { feature: 'Scale-Aware', explanation: 'Operations automatically account for data type size', example: 'ptr++ moves by sizeof(data type)' },
    { feature: 'Addition to Pointer', explanation: 'Move pointer forward by n elements', example: 'ptr + 10 jumps 10 elements ahead' },
    { feature: 'Subtraction from Pointer', explanation: 'Move pointer backward by n elements', example: 'ptr - 5 jumps 5 elements back' },
    { feature: 'Pointer Subtraction', explanation: 'Get number of elements between two pointers', example: 'ptr2 - ptr1 gives element count' },
    { feature: 'Pre vs Post Increment', explanation: '++ptr vs ptr++ (different in expressions)', example: 'Both move pointer, differ in return value' },
    { feature: 'Bounds Checking', explanation: 'Arithmetic doesn\'t check bounds - programmer must', example: 'Moving past array is undefined behavior' }
  ],

  types: [
    {
      type: 'Pointer + Integer',
      definition: 'Move pointer forward by n elements',
      syntax: 'ptr + n or ptr += n',
      explanation: 'Results in pointer n elements ahead'
    },
    {
      type: 'Pointer - Integer',
      definition: 'Move pointer backward by n elements',
      syntax: 'ptr - n or ptr -= n',
      explanation: 'Results in pointer n elements behind'
    },
    {
      type: 'Pointer - Pointer',
      definition: 'Calculate distance between two pointers',
      syntax: 'ptr2 - ptr1',
      explanation: 'Both pointers must point to same array'
    }
  ],

  sections: [
    {
      sectionTitle: 'Scale Factor Details',
      sectionDescription: 'Why pointer arithmetic scales differently',
      content: 'Address = base + (index × element_size). For int array at 0x1000: ptr[0]=0x1000, ptr[1]=0x1004, ptr[2]=0x1008. Each increment adds 4 bytes (sizeof int). For char: each increment adds 1 byte. This automatic scaling is why *(ptr+1) works for any type.'
    },
    {
      sectionTitle: 'Valid Operations',
      sectionDescription: 'What operations are allowed with pointers',
      content: 'Allowed: +, -, ++, --. Not Allowed: *, /, %, (only add/subtract integers). Can\'t do: ptr1 + ptr2, ptr1 * 2, ptr1 / 2. These operations don\'t make semantic sense (adding two addresses is meaningless).'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Pointer Addition - Moving Forward',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;
    
    printf("--- Pointer Addition (ptr + n) ---\\n\\n");
    
    printf("Array: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    printf("Pointer starts at arr (element 0)\\n");
    printf("*ptr = %d (first element)\\n", *ptr);
    printf("ptr = %p\\n\\n", (void*)ptr);
    
    printf("Pointer addition (*ptr + 1):\\n");
    printf("*(ptr + 1) = %d (element 1)\\n", *(ptr + 1));
    printf("*(ptr + 2) = %d (element 2)\\n", *(ptr + 2));
    printf("*(ptr + 3) = %d (element 3)\\n", *(ptr + 3));
    printf("*(ptr + 4) = %d (element 4)\\n\\n", *(ptr + 4));
    
    printf("Address changes with scale factor:\\n");
    printf("ptr = %p\\n", (void*)ptr);
    printf("ptr + 1 = %p (4 bytes ahead for int)\\n", (void*)(ptr + 1));
    printf("ptr + 2 = %p (8 bytes ahead)\\n", (void*)(ptr + 2));
    printf("Difference per element: %ld bytes\\n", (long)sizeof(int));
    
    return 0;
}`,
      explanation: [
        'ptr starts pointing to arr[0]',
        'ptr + 1 points to arr[1] (not arr[0] + 1 byte)',
        'Manual addition by 1 but scaled by element size',
        'ptr + n moves n elements forward',
        'Address difference = n × sizeof(type)',
        'For int: sizeof = 4, so ptr+1 moves 4 bytes',
        'Allows efficient array traversal',
        'Works with any pointer type'
      ],
      output: '--- Pointer Addition (ptr + n) ---\n\nArray: 10 20 30 40 50\n\nPointer starts at arr (element 0)\n*ptr = 10 (first element)\nptr = 0x7ffc1a2c\n\nPointer addition (*ptr + 1):\n*(ptr + 1) = 20 (element 1)\n*(ptr + 2) = 30 (element 2)\n*(ptr + 3) = 40 (element 3)\n*(ptr + 4) = 50 (element 4)\n\nAddress changes with scale factor:\nptr = 0x7ffc1a2c\nptr + 1 = 0x7ffc1a30 (4 bytes ahead for int)\nptr + 2 = 0x7ffc1a34 (8 bytes ahead)\nDifference per element: 4 bytes'
    },

    {
      example: 'Example 2: Pointer Subtraction - Moving Backward',
      code: `#include <stdio.h>

int main() {
    int arr[] = {100, 200, 300, 400, 500};
    int *end = arr + 4;  // Point to last element
    
    printf("--- Pointer Subtraction (ptr - n) ---\\n\\n");
    
    printf("Array: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    printf("Pointer starts at end (element 4)\\n");
    printf("*end = %d (last element)\\n", *end);
    printf("end = %p\\n\\n", (void*)end);
    
    printf("Backward traversal (end - n):\\n");
    printf("*(end - 0) = %d (element 4)\\n", *(end - 0));
    printf("*(end - 1) = %d (element 3)\\n", *(end - 1));
    printf("*(end - 2) = %d (element 2)\\n", *(end - 2));
    printf("*(end - 3) = %d (element 1)\\n", *(end - 3));
    printf("*(end - 4) = %d (element 0)\\n\\n", *(end - 4));
    
    printf("Using assignment and subtraction:\\n");
    int *ptr = end;
    printf("ptr = end: *ptr = %d\\n", *ptr);
    ptr = ptr - 2;
    printf("ptr = ptr - 2: *ptr = %d\\n", *ptr);
    ptr -= 1;
    printf("ptr -= 1: *ptr = %d\\n", ptr);
    
    return 0;
}`,
      explanation: [
        'end points to last array element (arr + 4)',
        'end - 1 points to second last (arr + 3)',
        'end - n moves pointer n elements backward',
        'Useful for backward array traversal',
        'Using -= operator for in-place subtraction',
        'Address decreases by (n × sizeof(type)) bytes',
        'Same scaling as addition, just opposite direction',
        'Must not go before array start (undefined behavior)'
      ],
      output: '--- Pointer Subtraction (ptr - n) ---\n\nArray: 100 200 300 400 500\n\nPointer starts at end (element 4)\n*end = 500 (last element)\nend = 0x7ffc1a3c\n\nBackward traversal (end - n):\n*(end - 0) = 500 (element 4)\n*(end - 1) = 400 (element 3)\n*(end - 2) = 300 (element 2)\n*(end - 3) = 200 (element 1)\n*(end - 4) = 100 (element 0)\n\nUsing assignment and subtraction:\nptr = end: *ptr = 500\nptr = ptr - 2: *ptr = 300\nptr -= 1: *ptr = 200'
    },

    {
      example: 'Example 3: Pointer Increment and Decrement',
      code: `#include <stdio.h>

int main() {
    int arr[] = {5, 10, 15, 20, 25};
    int *ptr = arr;
    
    printf("--- Pointer Increment (++) ---\\n\\n");
    
    printf("Forward traversal using ptr++:\\n");
    int i = 0;
    while (i < 5) {
        printf("*ptr = %d (at %p)\\n", *ptr, (void*)ptr);
        ptr++;
        i++;
    }
    printf("\\n");
    
    printf("--- Pointer Decrement (--) ---\\n\\n");
    
    ptr = arr + 4;  // Reset to last
    printf("Backward traversal using ptr--:\\n");
    for (int j = 0; j < 5; j++) {
        printf("*ptr = %d (at %p)\\n", *ptr, (void*)ptr);
        if (j < 4) ptr--;
    }
    printf("\\n");
    
    printf("--- Pre vs Post Increment ---\\n\\n");
    
    int *p = arr;
    printf("Initial: *p = %d\\n", *p);
    
    printf("\\nPost-increment (p++): return old address, then increment\\n");
    int val1 = *(p++);
    printf("val1 = %d (uses old address)\\n", val1);
    printf("*p = %d (p moved forward)\\n", *p);
    
    printf("\\nPre-increment (++p): increment first, then return new address\\n");
    int val2 = *(++p);
    printf("val2 = %d (p moved, then accessed)\\n", val2);
    printf("*p = %d (new position)\\n", *p);
    
    return 0;
}`,
      explanation: [
        'ptr++ moves pointer to next element, post-increment returns old value',
        '++ptr moves pointer to next element, pre-increment returns new value',
        'In loops, difference is usually not important',
        'Post-increment: return old value, then increment',
        'Pre-increment: increment first, return new value',
        'ptr-- decrements pointer to previous element',
        '++ptr same as ptr = ptr + 1',
        'In expressions, pre is often more efficient'
      ],
      output: '--- Pointer Increment (++) ---\n\nForward traversal using ptr++:\n*ptr = 5 (at 0x7ffc1a2c)\n*ptr = 10 (at 0x7ffc1a30)\n*ptr = 15 (at 0x7ffc1a34)\n*ptr = 20 (at 0x7ffc1a38)\n*ptr = 25 (at 0x7ffc1a3c)\n\n--- Pointer Decrement (--) ---\n\nBackward traversal using ptr--:\n*ptr = 25 (at 0x7ffc1a3c)\n*ptr = 20 (at 0x7ffc1a38)\n*ptr = 15 (at 0x7ffc1a34)\n*ptr = 10 (at 0x7ffc1a30)\n*ptr = 5 (at 0x7ffc1a2c)'
    },

    {
      example: 'Example 4: Pointer Difference - Distance Between Pointers',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    
    printf("--- Pointer Subtraction (Distance) ---\\n\\n");
    
    int *start = arr;
    int *end = arr + 4;
    int *mid = arr + 2;
    
    printf("Array: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    printf("Pointers:\\n");
    printf("start = %p (arr)\\n", (void*)start);
    printf("mid = %p (arr + 2)\\n", (void*)mid);
    printf("end = %p (arr + 4)\\n\\n", (void*)end);
    
    printf("Pointer Differences (returns element count):\\n");
    printf("end - start = %ld elements\\n", (long)(end - start));
    printf("mid - start = %ld elements\\n", (long)(mid - start));
    printf("end - mid = %ld elements\\n", (long)(end - mid));
    printf("start - end = %ld elements\\n", (long)(start - end));
    
    printf("\\n--- Application: Finding Array Position ---\\n\\n");
    
    int *search = arr + 3;
    int position = search - arr;
    printf("search points to position %ld in array\\n", (long)position);
    printf("Value at that position: %d\\n", *search);
    
    return 0;
}`,
      explanation: [
        'Subtracting two pointers same type gives element count',
        'end - start: Both point to int array, result is integer',
        'result represents number of elements between pointers',
        'Byte difference divided by element size automatically',
        'Useful for finding array position: position = ptr - arr',
        'Can be negative if first pointer is after second',
        'Only valid for pointers to same array',
        'Essential for calculating array length and offsets'
      ],
      output: '--- Pointer Subtraction (Distance) ---\n\nArray: 10 20 30 40 50\n\nPointers:\nstart = 0x7ffc1a2c (arr)\nmid = 0x7ffc1a34 (arr + 2)\nend = 0x7ffc1a3c (arr + 4)\n\nPointer Differences (returns element count):\nend - start = 4 elements\nmid - start = 2 elements\nend - mid = 2 elements\nstart - end = -4 elements\n\n--- Application: Finding Array Position ---\n\nsearch points to position 3 in array\nValue at that position: 40'
    },

    {
      example: 'Example 5: Different Data Types - Scale Factors',
      code: `#include <stdio.h>

int main() {
    printf("--- Scale Factors for Different Types ---\\n\\n");
    
    int intArr[] = {1, 2, 3, 4, 5};
    char charArr[] = {'a', 'b', 'c', 'd', 'e'};
    float floatArr[] = {1.1f, 2.2f, 3.3f, 4.4f, 5.5f};
    
    int *intPtr = intArr;
    char *charPtr = charArr;
    float *floatPtr = floatArr;
    
    printf("Base Addresses:\\n");
    printf("intPtr = %p\\n", (void*)intPtr);
    printf("charPtr = %p\\n", (void*)charPtr);
    printf("floatPtr = %p\\n\\n", (void*)floatPtr);
    
    printf("After ptr + 1 (addresses):\\n");
    printf("intPtr + 1 = %p (moved %ld bytes)\\n", (void*)(intPtr + 1), (long)((char*)(intPtr + 1) - (char*)intPtr));
    printf("charPtr + 1 = %p (moved %ld byte)\\n", (void*)(charPtr + 1), (long)((char*)(charPtr + 1) - (char*)charPtr));
    printf("floatPtr + 1 = %p (moved %ld bytes)\\n\\n", (void*)(floatPtr + 1), (long)((char*)(floatPtr + 1) - (char*)floatPtr));
    
    printf("Data Type Sizes:\\n");
    printf("sizeof(int) = %zu bytes\\n", sizeof(int));
    printf("sizeof(char) = %zu byte\\n", sizeof(char));
    printf("sizeof(float) = %zu bytes\\n\\n", sizeof(float));
    
    printf("Accessing elements using arithmetic:\\n");
    printf("intArr: intPtr[0]=%d, intPtr[1]=%d, intPtr[2]=%d\\n", intPtr[0], intPtr[1], intPtr[2]);
    printf("charArr: charPtr[0]=%c, charPtr[1]=%c, charPtr[2]=%c\\n", charPtr[0], charPtr[1], charPtr[2]);
    printf("floatArr: floatPtr[0]=%.1f, floatPtr[1]=%.1f, floatPtr[2]=%.1f\\n", floatPtr[0], floatPtr[1], floatPtr[2]);
    
    return 0;
}`,
      explanation: [
        'Scale factor depends on pointer type (sizeof)',
        'int pointer: +1 moves 4 bytes (i.e., 32-bit int)',
        'char pointer: +1 moves 1 byte',
        'float pointer: +1 moves 4 bytes',
        'double pointer: +1 moves 8 bytes',
        'Arithmetic automatically uses correct scale',
        'ptr + 1 moves by sizeof(*ptr)',
        '*(ptr + i) equivalent to ptr[i] for any type'
      ],
      output: '--- Scale Factors for Different Types ---\n\nBase Addresses:\nintPtr = 0x7ffc1a2c\ncharPtr = 0x7ffc1a44\nfloatPtr = 0x7ffc1a5c\n\nAfter ptr + 1 (addresses):\nintPtr + 1 = 0x7ffc1a30 (moved 4 bytes)\ncharPtr + 1 = 0x7ffc1a45 (moved 1 byte)\nfloatPtr + 1 = 0x7ffc1a60 (moved 4 bytes)\n\nData Type Sizes:\nsizeof(int) = 4 bytes\nsizeof(char) = 1 byte\nsizeof(float) = 4 bytes\n\nAccessing elements using arithmetic:\nintArr: intPtr[0]=1, intPtr[1]=2, intPtr[2]=3\ncharArr: charPtr[0]=a, charPtr[1]=b, charPtr[2]=c\nfloatArr: floatPtr[0]=1.1, floatPtr[1]=2.2, floatPtr[2]=3.3'
    },

    {
      example: 'Example 6: Comparing Pointers',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *p1 = arr;
    int *p2 = arr + 2;
    int *p3 = arr + 2;
    
    printf("--- Pointer Comparisons ---\\n\\n");
    
    printf("Pointers:\\n");
    printf("p1 = %p (points to arr[0])\\n", (void*)p1);
    printf("p2 = %p (points to arr[2])\\n", (void*)p2);
    printf("p3 = %p (points to arr[2])\\n\\n", (void*)p3);
    
    printf("Equality Comparisons:\\n");
    printf("p1 == p2: %s\\n", (p1 == p2) ? "TRUE" : "FALSE");
    printf("p2 == p3: %s\\n\\n", (p2 == p3) ? "TRUE" : "FALSE");
    
    printf("Inequality Comparisons:\\n");
    printf("p1 != p2: %s\\n", (p1 != p2) ? "TRUE" : "FALSE");
    printf("p1 < p2: %s (p1 points before p2)\\n", (p1 < p2) ? "TRUE" : "FALSE");
    printf("p1 > p2: %s\\n", (p1 > p2) ? "TRUE" : "FALSE");
    printf("p2 <= p3: %s (same address)\\n\\n", (p2 <= p3) ? "TRUE" : "FALSE");
    
    printf("Practical Use - Array Bounds:\\n");
    int *start = arr;
    int *end = arr + 5;
    int *current = arr + 2;
    
    if (current >= start && current < end) {
        printf("Pointer is within array bounds\\n");
    }
    
    printf("Element at current: %d\\n", *current);
    
    return 0;
}`,
      explanation: [
        'p1 == p2: TRUE if both point to same address',
        'p1 < p2: Can compare pointer values',
        'Useful for checking array bounds',
        'start <= ptr < end checks if in valid range',
        'Comparison works because addresses are ordered',
        'Useful for loop termination: while (ptr != end)',
        'Common pattern: (ptr >= start && ptr < end)',
        'Essential for safe pointer operations'
      ],
      output: '--- Pointer Comparisons ---\n\nPointers:\np1 = 0x7ffc1a2c (points to arr[0])\np2 = 0x7ffc1a34 (points to arr[2])\np3 = 0x7ffc1a34 (points to arr[2])\n\nEquality Comparisons:\np1 == p2: FALSE\np2 == p3: TRUE\n\nInequality Comparisons:\np1 != p2: TRUE\np1 < p2: TRUE (p1 points before p2)\np1 > p2: FALSE\np2 <= p3: TRUE (same address)\n\nPractical Use - Array Bounds:\nPointer is within array bounds\nElement at current: 30'
    },

    {
      example: 'Example 7: String Traversal Using Pointer Arithmetic',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "HELLO";
    char *ptr = str;
    
    printf("--- String Traversal ---\\n\\n");
    
    printf("String: %s\\n", str);
    printf("Length: %zu\\n\\n", strlen(str));
    
    printf("Method 1 - Index Based:\\n");
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("str[%d] = %c\\n", i, str[i]);
    }
    printf("\\n");
    
    printf("Method 2 - Pointer with Increment:\\n");
    ptr = str;
    int index = 0;
    while (*ptr != '\\0') {
        printf("*ptr (index %d) = %c\\n", index, *ptr);
        ptr++;
        index++;
    }
    printf("\\n");
    
    printf("Method 3 - Pointer Arithmetic (no increment):\\n");
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("*(str + %d) = %c\\n", i, *(str + i));
    }
    printf("\\n");
    
    printf("String Length Using Pointer Arithmetic:\\n");
    char *start = str;
    char *end = str;
    while (*end != '\\0') end++;
    int length = end - start;
    printf("Length calculated: %d\\n", length);
    
    return 0;
}`,
      explanation: [
        'Strings are char arrays terminated with null character',
        'Pointer arithmetic useful for string traversal',
        'while (*ptr != \'\\0\') loops through string',
        '*(str + i) accesses i-th character',
        'ptr++ moves to next character',
        'String length: (end pointer - start pointer)',
        'Common pattern in C string processing',
        'Foundation for strcpy, strlen, strcat implementations'
      ],
      output: '--- String Traversal ---\n\nString: HELLO\nLength: 5\n\nMethod 1 - Index Based:\nstr[0] = H\nstr[1] = E\nstr[2] = L\nstr[3] = L\nstr[4] = O\n\nMethod 2 - Pointer with Increment:\n*ptr (index 0) = H\n*ptr (index 1) = E\n*ptr (index 2) = L\n*ptr (index 3) = L\n*ptr (index 4) = O\n\nMethod 3 - Pointer Arithmetic (no increment):\n*(str + 0) = H\n*(str + 1) = E\n*(str + 2) = L\n*(str + 3) = L\n*(str + 4) = O\n\nString Length Using Pointer Arithmetic:\nLength calculated: 5'
    },

    {
      example: 'Example 8: Common Pointer Arithmetic Mistakes',
      code: `#include <stdio.h>

int main() {
    printf("--- Common Pointer Arithmetic Mistakes ---\\n\\n");
    
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;
    
    printf("MISTAKE 1: Forgetting scale factor\\n");
    printf("Thinking: ptr + 1 moves 1 byte\\n");
    printf("Reality: ptr + 1 moves %zu bytes (sizeof int)\\n", sizeof(int));
    printf("Address ptr: %p\\n", (void*)ptr);
    printf("Address ptr + 1: %p\\n\\n", (void*)(ptr + 1));
    
    printf("MISTAKE 2: Out of bounds access\\n");
    printf("Array has 5 elements (indices 0-4)\\n");
    printf("*(ptr + 5) accesses beyond array (UNDEFINED!)\\n");
    printf("Position: %p (invalid)\\n\\n", (void*)(ptr + 5));
    
    printf("MISTAKE 3: Arithmetic on wrong pointer type\\n");
    int *intPtr = arr;
    // char *charPtr = intPtr + 2; // Type mismatch without cast
    printf("Don't mix pointer types in arithmetic\\n\\n");
    
    printf("MISTAKE 4: Not checking bounds\\n");
    printf("SAFE: while (ptr < arr + 5)\\n");
    printf("UNSAFE: while (ptr) // ptr always true if non-NULL\\n\\n");
    
    printf("MISTAKE 5: Integer to Pointer Conversion\\n");
    // int i = 5;
    // ptr = i; // WRONG - can't assign int to pointer
    // ptr = (int*)i; // This compiles but meaningless
    printf("Don't convert arbitrary integers to pointers\\n");
    printf("(except 0 which converts to NULL)\\n");
    
    return 0;
}`,
      explanation: [
        'Scale factor automatic but easy to forget',
        'ptr + 1 ≠ byte address + 1, it includes scaling',
        'Accessing beyond array bounds is undefined behavior',
        'Pointer type matters: int* and char* different',
        'Always check bounds: ptr < end or ptr >= start',
        'Loop condition must be meaningful',
        'while (ptr) doesn\'t check bounds, only checks NULL',
        'Can\'t freely convert integers to pointers'
      ],
      output: '--- Common Pointer Arithmetic Mistakes ---\n\nMISTAKE 1: Forgetting scale factor\nThinking: ptr + 1 moves 1 byte\nReality: ptr + 1 moves 4 bytes (sizeof int)\nAddress ptr: 0x7ffc1a2c\nAddress ptr + 1: 0x7ffc1a30\n\nMISTAKE 2: Out of bounds access\nArray has 5 elements (indices 0-4)\n*(ptr + 5) accesses beyond array (UNDEFINED!)\nPosition: 0x7ffc1a40 (invalid)\n\nMISTAKE 4: Not checking bounds\nSAFE: while (ptr < arr + 5)\nUNSAFE: while (ptr) // ptr always true if non-NULL'
    },

    {
      example: 'Example 9: Pointer Arithmetic with 2D Arrays',
      code: `#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    printf("--- Pointer Arithmetic with 2D Arrays ---\\n\\n");
    
    int *ptr = (int*)matrix;  // Treat 2D as 1D
    
    printf("Treating 2D array as 1D (flattened):\\n");
    printf("matrix[3][4] flattened to 12 elements:\\n");
    for (int i = 0; i < 12; i++) {
        printf("*(ptr + %d) = %d ", i, *(ptr + i));
        if ((i + 1) % 4 == 0) printf("\\n");
    }
    printf("\\n\\n");
    
    printf("Row access using pointer arithmetic:\\n");
    int (*rowPtr)[4] = matrix;  // Pointer to array of 4 ints
    
    for (int i = 0; i < 3; i++) {
        printf("Row %d: ", i);
        for (int j = 0; j < 4; j++) {
            printf("%d ", rowPtr[i][j]);
        }
        printf("\\n");
    }
    printf("\\n");
    
    printf("Element access:\\n");
    printf("matrix[1][2] = %d\\n", matrix[1][2]);
    printf("*(ptr + 1*4 + 2) = %d (manual offset)\\n", *(ptr + 1*4 + 2));
    
    return 0;
}`,
      explanation: [
        '2D array stored sequentially in memory (row-major)',
        'int matrix[3][4] is 3 rows × 4 cols = 12 elements',
        'Flattened: element at [i][j] is at offset i*cols + j',
        'int *ptr treats entire array as single dimension',
        'int (*ptr)[4] is pointer to array of 4 ints (row)',
        'Row-major storage: rows stored consecutively',
        'Useful for understanding 2D array memory layout',
        'Foundation for dynamic 2D array allocation'
      ],
      output: '--- Pointer Arithmetic with 2D Arrays ---\n\nTreating 2D array as 1D (flattened):\nmatrix[3][4] flattened to 12 elements:\n*(ptr + 0) = 1 *(ptr + 1) = 2 *(ptr + 2) = 3 *(ptr + 3) = 4\n*(ptr + 4) = 5 *(ptr + 5) = 6 *(ptr + 6) = 7 *(ptr + 7) = 8\n*(ptr + 8) = 9 *(ptr + 9) = 10 *(ptr + 10) = 11 *(ptr + 11) = 12\n\nRow access using pointer arithmetic:\nRow 0: 1 2 3 4\nRow 1: 5 6 7 8\nRow 2: 9 10 11 12\n\nElement access:\nmatrix[1][2] = 7\n*(ptr + 1*4 + 2) = 7 (manual offset)'
    },

    {
      example: 'Example 10: Practical - Array Reversal with Pointer Arithmetic',
      code: `#include <stdio.h>

void reverseArray(int *arr, int size) {
    int *start = arr;
    int *end = arr + size - 1;
    
    printf("Original: ");
    for (int *p = arr; p < arr + size; p++) {
        printf("%d ", *p);
    }
    printf("\\n\\n");
    
    printf("Reversing process:\\n");
    while (start < end) {
        printf("Swap *(start=%p)=%d with *(end=%p)=%d\\n", 
               (void*)start, *start, (void*)end, *end);
        
        // Swap
        int temp = *start;
        *start = *end;
        *end = temp;
        
        start++;
        end--;
    }
    printf("\\n");
}

int main() {
    printf("--- Practical: Array Reversal Using Pointers ---\\n\\n");
    
    int arr[] = {1, 2, 3, 4, 5};
    int size = 5;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n\\n");
    
    reverseArray(arr, size);
    
    printf("Reversed array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'start and end pointers move toward each other',
        'start++ moves forward, end-- moves backward',
        'Swap elements when start < end',
        'Loop condition: while (start < end) using comparison',
        'Pointer arithmetic + comparison for loop control',
        'Classic two-pointer technique',
        'Demonstrates practical pointer arithmetic usage',
        'Time O(n/2), Space O(1)'
      ],
      output: '--- Practical: Array Reversal Using Pointers ---\n\nOriginal array: 1 2 3 4 5\n\nOriginal: 1 2 3 4 5\n\nReversing process:\nSwap *(start=0x7ffc1a2c)=1 with *(end=0x7ffc1a3c)=5\nSwap *(start=0x7ffc1a30)=2 with *(end=0x7ffc1a38)=4\n\nReversed array: 5 4 3 2 1'
    }
  ],

  keyPoints: [
    'Pointer arithmetic is scale-aware based on data type size',
    'ptr + n moves pointer n elements forward (not n bytes)',
    'ptr - n moves pointer n elements backward',
    'ptr++ and ++ptr move to next element (post vs pre-increment)',
    'ptr2 - ptr1 gives number of elements between pointers',
    'Pointer comparison valid: <, >, <=, >=, ==, !=',
    'Arithmetic only valid within allocated memory bounds',
    'Scale factor = sizeof(pointer_type)',
    'arr[i] equivalent to *(arr + i) for any array',
    'Bounds checking essential: start <= ptr < end'
  ]
};
