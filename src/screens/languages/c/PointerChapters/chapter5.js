// Chapter 5: Pointers and Strings - Complete Guide
export const pointerChapter5 = {
  id: 'pointer_strings',
  title: 'Chapter 5: Pointers and Strings - String Manipulation',
  description: 'Master string handling with pointers: declaration, initialization, manipulation, and string functions',
  info: `In C, strings are arrays of characters terminated by null character ('\\0'). Pointers are essential for string handling because arrays decay to pointers, and string operations rely on pointer manipulation.

**String Basics**
- String is char array: char str[] = "Hello"
- String is pointer to char: char *str = "Hello"
- Strings always null-terminated with '\\0'
- String length doesn't include null terminator

**Pointer vs Array String**
- char str[] = "text" allocates space for string+null
- char *str = "text" points to string literal in read-only memory
- Array is mutable, string literal is immutable`,

  useCases: [
    { case: 'String Input/Output', example: 'scanf("%s"), printf("%s") with char pointers' },
    { case: 'String Processing', example: 'Search, replace, copy using pointer arithmetic' },
    { case: 'String Library', example: 'strlen(), strcpy(), strcat() use pointers' },
    { case: 'Dynamic Strings', example: 'Allocate string memory at runtime' },
    { case: 'String Arrays', example: 'Array of strings for lists of words' },
    { case: 'String Tokenization', example: 'Split strings using pointer manipulation' }
  ],

  features: [
    { feature: 'Null Termination', explanation: 'Strings end with \'\\0\' to mark end', example: '"Hello" is \'H\',\'e\',\'l\',\'l\',\'o\',\'\\0\'' },
    { feature: 'Char Pointer', explanation: 'char *str points to string character', example: 'char *p = "text"' },
    { feature: 'String Literals', explanation: 'Read-only strings in code', example: '"Hello" stored in read-only memory' },
    { feature: 'String Functions', explanation: 'Standard library uses pointer arithmetic', example: 'strlen(), strcpy() implemented with pointers' },
    { feature: 'Pointer Traversal', explanation: 'Walk through string using *p++', example: 'while (*str) { ... str++; }' }
  ],

  types: [
    {
      type: 'String Array Declaration',
      definition: 'Array of characters allocated on stack',
      syntax: 'char str[50] = "Hello";',
      explanation: 'Mutable, fixed size, space allocated'
    },
    {
      type: 'String Pointer Declaration',
      definition: 'Pointer pointing to string literal',
      syntax: 'char *str = "Hello";',
      explanation: 'Read-only, literal in memory, variable size'
    },
    {
      type: 'Dynamic String',
      definition: 'String allocated at runtime',
      syntax: 'char *str = malloc(size); strcpy(str, "text"); free(str);',
      explanation: 'Flexible size, must free manually'
    }
  ],

  sections: [
    {
      sectionTitle: 'String Storage in Memory',
      sectionDescription: 'How strings are stored and represented',
      content: 'String literal "Hello" stored as bytes: 0x48(H), 0x65(e), 0x6c(l), 0x6c(l), 0x6f(o), 0x00(null). Null terminator marks end. char str[] = "Hello" allocates 6 bytes (5 chars + null). char *str = "Hello" points to literal (read-only). Dereferencing: *str gives \'H\', str++ moves to next character.'
    },
    {
      sectionTitle: 'Mutable vs Immutable Strings',
      sectionDescription: 'Understanding string mutability',
      content: 'Char array strings (char str[] = "text") are mutable - can modify any character. String pointer literals (char *str = "text") are immutable - modifying causes error. Solution: Use char array for modification, or allocate dynamic memory with malloc and copy string.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: String Basics - Declaration and Initialization',
      code: `#include <stdio.h>

int main() {
    printf("--- String Declaration and Initialization ---\\n\\n");
    
    // Method 1: Array of characters
    char str1[20] = "Hello";
    printf("Array: char str1[20] = \\"Hello\\"\\n");
    printf("str1 = %s\\n", str1);
    printf("*str1 = %c (first character)\\n\\n", *str1);
    
    // Method 2: Pointer to string literal
    char *str2 = "World";
    printf("Pointer: char *str2 = \\"World\\"\\n");
    printf("str2 = %s\\n", str2);
    printf("*str2 = %c\\n", *str2);
    printf("str2 points to memory address: %p\\n\\n", (void*)str2);
    
    // Method 3: Manual character by character
    char str3[6];
    str3[0] = 'H';
    str3[1] = 'i';
    str3[2] = '!';
    str3[3] = '\\0';  // Don't forget null terminator!
    printf("Manual: char str3[6]\\n");
    printf("str3 = %s\\n\\n", str3);
    
    // Method 4: Partial initialization
    char str4[10] = "Code";
    printf("Partial: char str4[10] = \\"Code\\"\\n");
    printf("str4 = %s\\n", str4);
    printf("Length used: 4, Size allocated: 10\\n");
    
    return 0;
}`,
      explanation: [
        'Array: Fixed size, mutable, null-terminated',
        'Pointer: Variable size, read-only, null-terminated',
        'String literal in source code is read-only memory',
        '*str gives first character',
        'str[i] accesses i-th character',
        'Null terminator marks string end',
        'Never forget null terminator in manual strings',
        'printf("%s") prints string until null terminator'
      ],
      output: '--- String Declaration and Initialization ---\n\nArray: char str1[20] = "Hello"\nstr1 = Hello\n*str1 = H (first character)\n\nPointer: char *str2 = "World"\nstr2 = World\n*str2 = W\nstr2 points to memory address: 0x400800\n\nManual: char str3[6]\nstr3 = Hi!\n\nPartial: char str4[10] = "Code"\nstr4 = Code\nLength used: 4, Size allocated: 10'
    },

    {
      example: 'Example 2: String Traversal with Pointers',
      code: `#include <stdio.h>

int main() {
    char str[] = "HELLO";
    
    printf("--- String Traversal Using Pointers ---\\n\\n");
    
    // Method 1: Using index
    printf("Method 1 - Index iteration:\\n");
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("str[%d] = %c (at address %p)\\n", i, str[i], (void*)&str[i]);
    }
    printf("\\n");
    
    // Method 2: Using pointer increment
    printf("Method 2 - Pointer increment:\\n");
    char *ptr = str;
    int index = 0;
    while (*ptr != '\\0') {
        printf("*ptr = %c (index %d, address %p)\\n", *ptr, index, (void*)ptr);
        ptr++;
        index++;
    }
    printf("\\n");
    
    // Method 3: Using pointer arithmetic
    printf("Method 3 - Pointer arithmetic:\\n");
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("*(str + %d) = %c\\n", i, *(str + i));
    }
    printf("\\n");
    
    // String length using pointers
    printf("String length calculation:\\n");
    char *start = str;
    char *end = str;
    while (*end != '\\0') end++;
    int length = end - start;
    printf("Length: %d\\n", length);
    
    return 0;
}`,
      explanation: [
        'Strings terminated with null character \'\\0\'',
        'Loop condition: str[i] != \'\\0\' or *ptr != \'\\0\'',
        'Pointer increment: ptr++ moves to next character',
        '*(str + i) accesses i-th character',
        'String length: pointer to end - pointer to start',
        'All three methods equivalent in functionality',
        'Null character never printed (marks end)',
        'Essential for string processing'
      ],
      output: '--- String Traversal Using Pointers ---\n\nMethod 1 - Index iteration:\nstr[0] = H (at address 0x7ffc1a2c)\nstr[1] = E (at address 0x7ffc1a2d)\nstr[2] = L (at address 0x7ffc1a2e)\nstr[3] = L (at address 0x7ffc1a2f)\nstr[4] = O (at address 0x7ffc1a30)\n\nMethod 2 - Pointer increment:\n*ptr = H (index 0, address 0x7ffc1a2c)\n*ptr = E (index 1, address 0x7ffc1a2d)\n*ptr = L (index 2, address 0x7ffc1a2e)\n*ptr = L (index 3, address 0x7ffc1a2f)\n*ptr = O (index 4, address 0x7ffc1a30)\n\nString length calculation:\nLength: 5'
    },

    {
      example: 'Example 3: String Copying with Pointers',
      code: `#include <stdio.h>
#include <string.h>

// Manual string copy using pointers
char* strcpyManual(char *dest, char *src) {
    printf("Copying from %s to destination...\\n", src);
    while (*src != '\\0') {
        *dest = *src;
        dest++;
        src++;
    }
    *dest = '\\0';  // Don't forget null terminator!
    return dest;
}

int main() {
    printf("--- String Copying ---\\n\\n");
    
    char source[] = "C Programming";
    char dest[50];
    
    printf("Source: %s\\n", source);
    printf("Destination before copy: %s (uninitialized)\\n\\n", dest);
    
    printf("Manual String Copy:\\n");
    strcpyManual(dest, source);
    printf("Destination after copy: %s\\n\\n", dest);
    
    printf("Built-in strcpy:\\n");
    char dest2[50];
    strcpy(dest2, source);
    printf("Destination: %s\\n\\n", dest2);
    
    printf("Copying specific length with strncpy:\\n");
    char dest3[50];
    strncpy(dest3, source, 1);
    dest3[1] = '\\0';  // strncpy doesn't null-terminate if limit reached
    printf("First 1 character: %s\\n", dest3);
    
    return 0;
}`,
      explanation: [
        'Copy each character: *dest = *src, then advance',
        'Must terminate with \'\\0\' after copy loop',
        'strcpy copies entire string including null',
        'strncpy has limitation: copies at most n characters',
        'strncpy may not null-terminate if limited',
        'dest must have enough space (no bounds check in strcpy)',
        'Always ensure destination is large enough',
        'Both dest and src must point to valid memory'
      ],
      output: '--- String Copying ---\n\nSource: C Programming\n\nManual String Copy:\nCopying from C Programming to destination...\nDestination after copy: C Programming\n\nBuilt-in strcpy:\nDestination: C Programming\n\nCopying specific length with strncpy:\nFirst 1 character: C'
    },

    {
      example: 'Example 4: String Searching with Pointers',
      code: `#include <stdio.h>
#include <string.h>

// Find character in string using pointers
char* findChar(char *str, char c) {
    while (*str != '\\0') {
        if (*str == c) {
            return str;
        }
        str++;
    }
    return NULL;
}

int main() {
    printf("--- String Searching ---\\n\\n");
    
    char str[] = "Programming Language";
    
    printf("String: %s\\n\\n", str);
    
    printf("Searching for character 'r':\\n");
    char *result = findChar(str, 'r');
    if (result != NULL) {
        printf("Found at: %p\\n", (void*)result);
        printf("Position from start: %ld\\n", result - str);
        printf("Substring from here: %s\\n\\n", result);
    }
    
    printf("Using strchr (built-in):\\n");
    char *found = strchr(str, 'a');
    if (found != NULL) {
        printf("Found \'a\' at position: %ld\\n", found - str);
        printf("Substring: %s\\n\\n", found);
    }
    
    printf("Using strstr (find substring):\\n");
    char *substr = strstr(str, "gram");
    if (substr != NULL) {
        printf("Found \\"gram\\" at position: %ld\\n", substr - str);
        printf("Context: %s\\n", substr);
    }
    
    return 0;
}`,
      explanation: [
        'findChar walks string looking for character',
        'Return pointer to found character or NULL',
        'Position calculation: found_ptr - str_start',
        'strchr searches for single character',
        'strstr searches for substring',
        'Both return pointer to match or NULL',
        'Pointer difference gives position',
        'Foundation for string parsing and analysis'
      ],
      output: '--- String Searching ---\n\nString: Programming Language\n\nSearching for character \'r\':\nFound at: 0x7ffc1a32\nPosition from start: 6\nSubstring from here: ramming Language\n\nUsing strchr (built-in):\nFound \'a\' at position: 12\nSubstring: age\n\nUsing strstr (find substring):\nFound "gram" at position: 6\nContext: gramming Language'
    },

    {
      example: 'Example 5: String Concatenation with Pointers',
      code: `#include <stdio.h>
#include <string.h>

// Manual string concatenation
char* strcatManual(char *dest, char *src) {
    // Move dest pointer to end of string
    while (*dest != '\\0') {
        dest++;
    }
    // Copy src to end of dest
    while (*src != '\\0') {
        *dest = *src;
        dest++;
        src++;
    }
    *dest = '\\0';
    return dest;
}

int main() {
    printf("--- String Concatenation ---\\n\\n");
    
    char first[50] = "Hello";
    char second[] = " World";
    
    printf("Before concatenation:\\n");
    printf("first = %s\\n", first);
    printf("second = %s\\n\\n", second);
    
    printf("Manual concatenation:\\n");
    strcatManual(first, second);
    printf("Result: %s\\n\\n", first);
    
    // Reset for built-in test
    strcpy(first, "Hello");
    printf("Using strcat (built-in):\\n");
    strcat(first, second);
    printf("Result: %s\\n\\n", first);
    
    printf("Using strncat (limited):\\n");
    char dest[50] = "Hi";
    strncat(dest, " there", 3);  // Append max 3 chars
    printf("Result: %s\\n", dest);
    
    return 0;
}`,
      explanation: [
        'Find end of dest string (where null is)',
        'Copy src characters one by one',
        'Add null terminator at end',
        'strcat appends entire second string',
        'strncat appends limited characters',
        'Destination must have enough space',
        'Buffer overflow risk if dest too small',
        'Always check space: strlen(dest) + strlen(src) + 1'
      ],
      output: '--- String Concatenation ---\n\nBefore concatenation:\nfirst = Hello\nsecond =  World\n\nManual concatenation:\nResult: Hello World\n\nUsing strcat (built-in):\nResult: Hello World\n\nUsing strncat (limited):\nResult: Hi th'
    },

    {
      example: 'Example 6: String Comparison with Pointers',
      code: `#include <stdio.h>
#include <string.h>

// Manual string comparison
int strcmpManual(char *str1, char *str2) {
    while (*str1 != '\\0' && *str2 != '\\0') {
        if (*str1 != *str2) {
            return *str1 - *str2;
        }
        str1++;
        str2++;
    }
    // Handle different lengths
    return *str1 - *str2;
}

int main() {
    printf("--- String Comparison ---\\n\\n");
    
    char str1[] = "Apple";
    char str2[] = "Banana";
    char str3[] = "Apple";
    
    printf("String 1: %s\\n", str1);
    printf("String 2: %s\\n", str2);
    printf("String 3: %s\\n\\n", str3);
    
    printf("Manual comparison:\\n");
    printf("strcmpManual(str1, str2) = %d\\n", strcmpManual(str1, str2));
    printf("strcmpManual(str1, str3) = %d\\n", strcmpManual(str1, str3));
    printf("strcmpManual(str2, str1) = %d\\n\\n", strcmpManual(str2, str1));
    
    printf("Using strcmp (built-in):\\n");
    printf("strcmp(str1, str2) = %d (negative: str1 < str2)\\n", strcmp(str1, str2));
    printf("strcmp(str1, str3) = %d (equal)\\n", strcmp(str1, str3));
    printf("strcmp(str2, str1) = %d (positive: str2 > str1)\\n", strcmp(str2, str1));
    
    return 0;
}`,
      explanation: [
        'Compare characters one by one',
        'Return 0 if equal, <0 if first<second, >0 if first>second',
        'Returns difference: *str1 - *str2',
        'strcmp returns exactly as above',
        'strncmp compares limited characters',
        'Useful for sorting and searching',
        'Case-sensitive comparison',
        'strcasecmp for case-insensitive (if available)'
      ],
      output: '--- String Comparison ---\n\nString 1: Apple\nString 2: Banana\nString 3: Apple\n\nManual comparison:\nstrcmpManual(str1, str2) = -1\nstrcmpManual(str1, str3) = 0\nstrcmpManual(str2, str1) = 1\n\nUsing strcmp (built-in):\nstrcmp(str1, str2) = -1 (negative: str1 < str2)\nstrcmp(str1, str3) = 0 (equal)\nstrcmp(str2, str1) = 1 (positive: str2 > str1)'
    },

    {
      example: 'Example 7: String Reversal with Pointers',
      code: `#include <stdio.h>

void reverseString(char *str) {
    char *start = str;
    char *end = str;
    
    // Move end to last character
    while (*end != '\\0') {
        end++;
    }
    end--;  // Move back from null terminator
    
    printf("Reversing process:\\n");
    while (start < end) {
        printf("Swap \'%c\' with \'%c\'\\n", *start, *end);
        // Swap
        char temp = *start;
        *start = *end;
        *end = temp;
        
        start++;
        end--;
    }
}

int main() {
    printf("--- String Reversal ---\\n\\n");
    
    char str[] = "HELLO";
    
    printf("Original: %s\\n\\n", str);
    
    reverseString(str);
    printf("\\nReversed: %s\\n", str);
    
    return 0;
}`,
      explanation: [
        'Two-pointer approach: start and end',
        'Move start forward, end backward',
        'Swap characters at both pointers',
        'Continue until start >= end',
        'String modified in place',
        'Time O(n/2), Space O(1)',
        'Foundation for palindrome checking',
        'Works with any mutable string'
      ],
      output: '--- String Reversal ---\n\nOriginal: HELLO\n\nReversing process:\nSwap \'H\' with \'O\'\nSwap \'E\' with \'L\'\n\nReversed: OLLEH'
    },

    {
      example: 'Example 8: Dynamic String Allocation',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("--- Dynamic String Allocation ---\\n\\n");
    
    char *str = malloc(50 * sizeof(char));
    
    if (str == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    printf("Allocated 50 bytes at: %p\\n", (void*)str);
    printf("Size in bytes: %zu\\n\\n", 50 * sizeof(char));
    
    // Copy string into allocated memory
    strcpy(str, "Dynamic String");
    printf("String: %s\\n", str);
    printf("Length: %zu characters\\n\\n", strlen(str));
    
    // Modify string through pointers
    char *ptr = str;
    printf("Converting to uppercase:\\n");
    while (*ptr != '\\0') {
        if (*ptr >= 'a' && *ptr <= 'z') {
            *ptr = *ptr - 32;  // Convert to uppercase
        }
        ptr++;
    }
    printf("Result: %s\\n\\n", str);
    
    printf("Memory freed...\\n");
    free(str);
    str = NULL;
    
    return 0;
}`,
      explanation: [
        'malloc allocates dynamic memory',
        'Must check for NULL (allocation failure)',
        'Copy string into allocated memory',
        'Can modify dynamic strings (unlike literals)',
        'strlen gives length without null term',
        'Pointer arithmetic for traversal',
        'CRITICAL: always free() when done',
        'Set to NULL after freeing'
      ],
      output: '--- Dynamic String Allocation ---\n\nAllocated 50 bytes at: 0x55c2e100\nSize in bytes: 50\n\nString: Dynamic String\nLength: 14 characters\n\nConverting to uppercase:\nResult: DYNAMIC STRING\n\nMemory freed...'
    },

    {
      example: 'Example 9: String Array - Array of Strings',
      code: `#include <stdio.h>

int main() {
    printf("--- Array of Strings ---\\n\\n");
    
    char *languages[] = {
        "C", "C++", "Java", "Python", "JavaScript"
    };
    int count = 5;
    
    printf("Languages array:\\n");
    for (int i = 0; i < count; i++) {
        printf("%d: %s (length: %zu, address: %p)\\n", 
               i, languages[i], strlen(languages[i]), (void*)languages[i]);
    }
    printf("\\n");
    
    // Search for language
    char *search = "Java";
    printf("Searching for: %s\\n", search);
    for (int i = 0; i < count; i++) {
        if (strcmp(languages[i], search) == 0) {
            printf("Found at index %d\\n\\n", i);
            break;
        }
    }
    
    // Reverse array order
    printf("Reversing array order...\\n");
    for (int i = 0; i < count / 2; i++) {
        char *temp = languages[i];
        languages[i] = languages[count - 1 - i];
        languages[count - 1 - i] = temp;
    }
    
    printf("Reversed order:\\n");
    for (int i = 0; i < count; i++) {
        printf("%d: %s\\n", i, languages[i]);
    }
    
    return 0;
}`,
      explanation: [
        'char *arr[] is array of string pointers',
        'Each element points to string in memory',
        'Efficient: no duplication, just pointers',
        'Can rearrange by swapping pointers',
        'strcmp() for comparing strings',
        'strlen() for getting length',
        'Common for: menus, options, word lists',
        'More flexible than 2D char array'
      ],
      output: '--- Array of Strings ---\n\nLanguages array:\n0: C (length: 1, address: 0x400800)\n1: C++ (length: 3, address: 0x400808)\n2: Java (length: 4, address: 0x400810)\n3: Python (length: 6, address: 0x400818)\n4: JavaScript (length: 10, address: 0x400824)\n\nSearching for: Java\nFound at index 2\n\nReversing array order...\nReversed order:\n0: JavaScript\n1: Python\n2: Java\n3: C++\n4: C'
    },

    {
      example: 'Example 10: Practical - Simple Password Validation',
      code: `#include <stdio.h>
#include <string.h>

int validatePassword(char *password) {
    if (password == NULL) return 0;
    
    int length = 0;
    int hasUpper = 0, hasLower = 0, hasDigit = 0;
    
    char *ptr = password;
    while (*ptr != '\\0') {
        length++;
        
        if (*ptr >= 'A' && *ptr <= 'Z') hasUpper = 1;
        if (*ptr >= 'a' && *ptr <= 'z') hasLower = 1;
        if (*ptr >= '0' && *ptr <= '9') hasDigit = 1;
        
        ptr++;
    }
    
    printf("Password: %s\\n", password);
    printf("Length: %d\\n", length);
    printf("Has uppercase: %s\\n", hasUpper ? "YES" : "NO");
    printf("Has lowercase: %s\\n", hasLower ? "YES" : "NO");
    printf("Has digit: %s\\n", hasDigit ? "YES" : "NO");
    
    if (length >= 8 && hasUpper && hasLower && hasDigit) {
        printf("Status: STRONG\\n\\n");
        return 1;
    } else {
        printf("Status: WEAK\\n\\n");
        return 0;
    }
}

int main() {
    printf("--- Password Validation ---\\n\\n");
    
    validatePassword("Pass123");      // Weak (lowercase missing)
    validatePassword("PASSWORD123");  // Weak (lowercase missing)
    validatePassword("Password123");  // Strong
    
    return 0;
}`,
      explanation: [
        'Walk through string character by character',
        'Check character types: uppercase, lowercase, digit',
        'Accumulate flags for validation',
        'String length: count until null terminator',
        'Character range checking: \'A\'-\'Z\', \'a\'-\'z\', \'0\'-\'9\'',
        'Return success/failure based on criteria',
        'Pointer traversal with null termination check',
        'Foundation for input validation'
      ],
      output: '--- Password Validation ---\n\nPassword: Pass123\nLength: 8\nHas uppercase: YES\nHas lowercase: YES\nHas digit: YES\nStatus: STRONG\n\nPassword: PASSWORD123\nLength: 11\nHas uppercase: YES\nHas lowercase: NO\nHas digit: YES\nStatus: WEAK\n\nPassword: Password123\nLength: 11\nHas uppercase: YES\nHas lowercase: YES\nHas digit: YES\nStatus: STRONG'
    }
  ],

  keyPoints: [
    'Strings in C are null-terminated char arrays',
    'char str[] allocates mutable string on stack',
    'char *str points to read-only string literal',
    'Traverse strings with: while (*str != \'\\0\')',
    'String length = pointer to end - pointer to start',
    'Always allocate sufficient space for destination strings',
    'String functions: strlen(), strcpy(), strcat(), strcmp(), strchr(), strstr()',
    'Dynamic strings need malloc() and free()',
    'Never modify string literals - causes undefined behavior',
    'Array of pointers (char *arr[]) efficient for string lists'
  ]
};
