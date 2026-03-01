// Chapter 1: Introduction to Strings (char array) - String Input/Output
export const stringChapter1 = {
  id: 'string_intro',
  title: 'Chapter 1: Introduction to Strings - Char Arrays and I/O',
  description: 'Learn string basics: declaration, initialization, input/output operations, and character array manipulation',
  info: `Strings in C are arrays of characters terminated by null character ('\\0'). Unlike languages with built-in string types, C treats strings as char arrays, teaching fundamental memory and array concepts.

**String Fundamentals**
- String = sequential array of char values
- Null terminator ('\\0') marks end
- String length doesn't include null terminator
- char str[] = "Hello" and char *str = "Hello" are different

**String Storage**
- Stack: char str[20] = "text" - allocates on stack
- Heap: char *str = malloc(20) - allocates on heap
- Read-only: char *str = "text" - literal in memory

**String Length**
- "Hello" has 5 characters + 1 null = 6 bytes
- strlen("Hello") returns 5 (doesn't count null)
- char str[6] = "Hello" exactly fits`,

  useCases: [
    { case: 'User Input Collection', example: 'Read name, email, password from user input' },
    { case: 'Command Line Arguments', example: 'Process program arguments: argc, argv[]' },
    { case: 'File Path Handling', example: 'Store and manipulate file paths as strings' },
    { case: 'Configuration Data', example: 'Read config files containing text data' },
    { case: 'Text Processing', example: 'Parse, format, and display text output' },
    { case: 'Message Passing', example: 'Send messages between functions and processes' }
  ],

  features: [
    { feature: 'Char Array Declaration', explanation: 'char str[50] declares array for 50 chars', example: 'Includes space for null terminator' },
    { feature: 'Null Termination', explanation: 'String ends with \'\\0\' automatically', example: '"Hi" stored as \'H\', \'i\', \'\\0\'' },
    { feature: 'String Initialization', explanation: 'Multiple ways to initialize strings', example: 'char str[] = "text" or char str[] = {\'t\',\'e\',\'x\',\'t\',\'\\0\'}' },
    { feature: 'Input Functions', explanation: 'scanf(), gets(), fgets() for reading', example: 'scanf("%s") reads string from input' },
    { feature: 'Output Functions', explanation: 'printf(), puts() for displaying', example: 'printf("%s\\n") prints string with newline' }
  ],

  types: [
    {
      type: 'String Array',
      definition: 'Fixed-size character array on stack',
      syntax: 'char str[50] = "Hello";',
      explanation: 'Mutable, fixed size, auto null-terminated if initialized with string literal'
    },
    {
      type: 'String Pointer',
      definition: 'Pointer to string literal (read-only)',
      syntax: 'char *str = "Hello";',
      explanation: 'Immutable string literal, pointer points to code segment'
    },
    {
      type: 'Character Array',
      definition: 'Manual character-by-character',
      syntax: 'char str[] = {\'H\', \'e\', \'l\', \'l\', \'o\', \'\\0\'};',
      explanation: 'Must manually add null terminator'
    }
  ],

  sections: [
    {
      sectionTitle: 'String Declaration and Initialization',
      sectionDescription: 'How to create and initialize strings',
      content: 'Three ways to declare strings: (1) char str[20] = "hello" - allocates 20 bytes, initializes with "hello" + null. (2) char str[] = "hello" - compiler calculates size (6 bytes for "hello\\0"). (3) char str[6] = {\'h\',\'e\',\'l\',\'l\',\'o\',\'\\0\'} - manual initialization. The size must be enough for string plus null terminator. Off-by-one error: char str[5] = "hello" is WRONG (needs 6 for null term).'
    },
    {
      sectionTitle: 'String Input and Output Operations',
      sectionDescription: 'Reading and displaying strings safely',
      content: 'Input: scanf("%s", str) reads until whitespace, gets(str) reads line (UNSAFE), fgets(str, size, stdin) reads safely. Output: printf("%s", str) displays string, puts(str) displays with newline. Safety: Always limit input size with scanf("%20s", str) to prevent buffer overflow. Use fgets() instead of gets() for safety. Check fgets() return value for errors.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: String Declaration and Initialization',
      code: `#include <stdio.h>

int main() {
    printf("--- String Declaration and Initialization ---\\n\\n");
    
    // Method 1: Initialize with string literal
    char str1[20] = "Hello";
    printf("Method 1: char str1[20] = \\"Hello\\"\\n");
    printf("String: %s\\n", str1);
    printf("Size allocated: 20 bytes\\n\\n");
    
    // Method 2: Compiler-calculated size
    char str2[] = "C Programming";
    printf("Method 2: char str2[] = \\"C Programming\\"\\n");
    printf("String: %s\\n", str2);
    printf("Size calculated: %zu bytes (14 chars + 1 null)\\n\\n", sizeof(str2));
    
    // Method 3: Manual character array
    char str3[] = {'W', 'o', 'r', 'l', 'd', '\\0'};
    printf("Method 3: Manual char array\\n");
    printf("String: %s\\n", str3);
    printf("Size: %zu bytes\\n\\n", sizeof(str3));
    
    // Method 4: Empty string
    char str4[10] = "";
    printf("Method 4: Empty string\\n");
    printf("String: '%s' (empty)\\n", str4);
    printf("Length: 0 characters\\n\\n");
    
    // Method 5: Partial initialization
    char str5[30] = "Test";
    printf("Method 5: Partial init (30 bytes, 4 chars used)\\n");
    printf("String: %s\\n", str5);
    printf("Allocated: 30, Used: 5 (4 chars + null)\\n");
    
    return 0;
}`,
      explanation: [
        'String literal in quotes: "Hello" automatically null-terminated',
        'char str[size] must be large enough for string + null terminator',
        'sizeof(str) gives allocated bytes, not string length',
        'Uninitialized part of array contains garbage values',
        'Manual initialization requires explicit null terminator',
        'String length ≠ array size (array has extra space)',
        'Empty string "" is just null terminator: \'\\0\'',
        'Always allocate size + 1 for null terminator'
      ],
      output: '--- String Declaration and Initialization ---\n\nMethod 1: char str1[20] = "Hello"\nString: Hello\nSize allocated: 20 bytes\n\nMethod 2: char str2[] = "C Programming"\nString: C Programming\nSize calculated: 14 bytes (14 chars + 1 null)\n\nMethod 3: Manual char array\nString: World\nSize: 6 bytes\n\nMethod 4: Empty string\nString: \'\' (empty)\nLength: 0 characters\n\nMethod 5: Partial init (30 bytes, 4 chars used)\nString: Test\nAllocated: 30, Used: 5 (4 chars + null)'
    },

    {
      example: 'Example 2: Null Terminator Importance',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- Null Terminator Importance ---\\n\\n");
    
    // Correct: Null-terminated string
    char str1[] = "Hello";
    printf("Correct - Null terminated:\\n");
    printf("String: %s\\n", str1);
    printf("Array bytes: ");
    for (int i = 0; i < 6; i++) {
        printf("'%c'(%d) ", str1[i] == '\\0' ? 'N' : str1[i], (unsigned char)str1[i]);
    }
    printf("\\n\\n");
    
    // WRONG: No null terminator
    char str2[] = {'H', 'i', '!', 'X', 'Y', 'Z'};
    printf("WRONG - No null terminator:\\n");
    printf("String: %s\\n", str2);  // Will read beyond until finds null!
    printf("WARNING: reads garbage after array!\\n\\n");
    
    // Correct: Manual null terminator
    char str3[] = {'G', 'o', 'o', 'd', 'b', 'y', 'e', '\\0'};
    printf("Correct - Manual null terminator:\\n");
    printf("String: %s\\n", str3);
    printf("Length: %zu characters\\n", strlen(str3));
    printf("\\n");
    
    // String length without null
    printf("String lengths (without null terminator):\\n");
    printf("strlen(\\"Hello\\") = %zu\\n", strlen("Hello"));
    printf("sizeof(\\"Hello\\") = %zu (includes null)\\n", sizeof("Hello"));
    
    return 0;
}`,
      explanation: [
        'Null terminator (\'\\0\') marks string end',
        'printf("%s") reads until null terminator found',
        'Without null terminator: reads garbage memory',
        'strlen() counts characters BEFORE null terminator',
        'sizeof() on string literal includes null',
        'Always add \'\\0\' when creating string manually',
        'String functions depend on null terminator',
        'Off-by-one: allocate string_length + 1'
      ],
      output: '--- Null Terminator Importance ---\n\nCorrect - Null terminated:\nString: Hello\nArray bytes: \'H\'(72) \'e\'(101) \'l\'(108) \'l\'(108) \'o\'(111) \'N\'(0)\n\nWRONG - No null terminator:\nWARNING: reads garbage after array!\n\nCorrect - Manual null terminator:\nString: Goodbye\nLength: 7 characters\n\nString lengths (without null terminator):\nstrlen("Hello") = 5\nsizeof("Hello") = 6 (includes null)'
    },

    {
      example: 'Example 3: String Input with scanf()',
      code: `#include <stdio.h>

int main() {
    printf("--- String Input with scanf() ---\\n\\n");
    
    char name[50];
    char city[30];
    
    printf("Enter your name (max 49 chars): ");
    scanf("%s", name);  // Reads until whitespace
    printf("You entered: %s\\n\\n", name);
    
    printf("Enter city (max 29 chars): ");
    scanf("%s", city);
    printf("City: %s\\n\\n", city);
    
    // Safe scanning with size limit
    char email[50];
    printf("Enter email (max 49 chars): ");
    scanf("%49s", email);  // Limits to 49 chars (+ 1 null)
    printf("Email: %s\\n\\n", email);
    
    // Multiple strings in one input
    char first[20], second[20];
    printf("Enter two words: ");
    scanf("%s %s", first, second);
    printf("First: %s\\n", first);
    printf("Second: %s\\n\\n", second);
    
    printf("Important notes:\\n");
    printf("1. scanf(\\"%%s\\") stops at whitespace (space, tab, newline)\\n");
    printf("2. Always use size limit: scanf(\\"%%49s\\") for 50-byte array\\n");
    printf("3. No size limit = BUFFER OVERFLOW RISK\\n");
    printf("4. Better alternative: fgets() handles newlines safely\\n");
    
    return 0;
}`,
      explanation: [
        'scanf("%s") reads string from input',
        'Stops reading at whitespace (space, tab, newline)',
        'No size limit in scanf("%s") = UNSAFE',
        'Always use size limit: scanf("%49s") for char[50]',
        'Size limit in scanf = max chars (not including null)',
        'fgets() is safer alternative (handles size better)',
        'Multiple strings can be read with multiple %s',
        'Check scanf() return value for errors'
      ],
      output: '--- String Input with scanf() ---\n\nEnter your name (max 49 chars): Alice\nYou entered: Alice\n\nEnter city (max 29 chars): NewYork\nCity: NewYork\n\nEnter email (max 49 chars): alice@example.com\nEmail: alice@example.com\n\nEnter two words: Hello World\nFirst: Hello\nSecond: World\n\nImportant notes:\n1. scanf("%s") stops at whitespace (space, tab, newline)\n2. Always use size limit: scanf("%49s") for 50-byte array\n3. No size limit = BUFFER OVERFLOW RISK\n4. Better alternative: fgets() handles newlines safely'
    },

    {
      example: 'Example 4: String Input with fgets() - Safe Method',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- String Input with fgets() - Safe Method ---\\n\\n");
    
    char name[50];
    char address[100];
    
    printf("Enter name: ");
    fgets(name, sizeof(name), stdin);
    
    // Remove trailing newline from fgets
    name[strcspn(name, "\\n")] = 0;
    printf("Name: %s\\n\\n", name);
    
    printf("Enter address: ");
    fgets(address, sizeof(address), stdin);
    address[strcspn(address, "\\n")] = 0;
    printf("Address: %s\\n\\n", address);
    
    // fgets with size limit
    char password[30];
    printf("Enter password (max 29 chars): ");
    fgets(password, sizeof(password), stdin);
    password[strcspn(password, "\\n")] = 0;
    printf("Password accepted\\n\\n");
    
    printf("Advantages of fgets():\\n");
    printf("1. Includes size limit in function call\\n");
    printf("2. Safer than scanf(%s)\\n");
    printf("3. Reads entire line (including spaces)\\n");
    printf("4. Includes newline in buffer (remove with strcspn)\\n");
    printf("5. Returns NULL on EOF or error\\n");
    
    return 0;
}`,
      explanation: [
        'fgets(buffer, size, stdin) reads from input',
        'Size parameter: maximum chars to read (including null)',
        'Safer than scanf() - prevents buffer overflow',
        'Reads entire line including spaces',
        'Includes trailing newline \'\\n\' in buffer',
        'Remove newline with strcspn(str, "\\n")',
        'Check return value for EOF or errors',
        'Best practice for user input in production code'
      ],
      output: '--- String Input with fgets() - Safe Method ---\n\nEnter name: Alice Smith\nName: Alice Smith\n\nEnter address: 123 Main Street, City\nAddress: 123 Main Street, City\n\nEnter password (max 29 chars): (input hidden)\nPassword accepted\n\nAdvantages of fgets():\n1. Includes size limit in function call\n2. Safer than scanf("%s")\n3. Reads entire line (including spaces)\n4. Includes newline in buffer (remove with strcspn)\n5. Returns NULL on EOF or error'
    },

    {
      example: 'Example 5: String Output with printf() and puts()',
      code: `#include <stdio.h>

int main() {
    printf("--- String Output Operations ---\\n\\n");
    
    char str1 = "Hello World";
    char str2[] = "C Programming";
    char str3[] = "Strings are arrays!";
    
    // printf with %s
    printf("Using printf with %%s:\\n");
    printf("str1: %s\\n", str1);
    printf("str2: %s\\n", str2);
    
    printf("\\n");
    
    // printf with format specifiers
    printf("Format specifiers:\\n");
    printf("Uppercase: %S (if supported)\\n", "Platform dependent");
    printf("With precision: %.5s (first 5 chars)\\n", "HelloWorld");
    printf("Left aligned: %-20s!\\n", "Left");
    printf("Right aligned: %20s!\\n", "Right");
    
    printf("\\n");
    
    // puts() - automatically adds newline
    printf("Using puts():\\n");
    puts("This uses puts()");
    puts("Puts adds newline automatically");
    
    printf("\\n");
    
    // Character by character
    printf("Character output:\\n");
    char str[] = "Array";
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("%c ", str[i]);
    }
    printf("\\n\\n");
    
    // Multiple strings
    printf("Multiple strings:\\n");
    printf("%s %s %s\\n", "Hello", "from", "C");
    
    return 0;
}`,
      explanation: [
        'printf("%s") displays string without newline',
        'puts() displays string WITH newline',
        'printf has more formatting options',
        'puts() is simpler but less flexible',
        '%.5s prints only first 5 characters',
        '%20s right-aligns in 20-char field',
        '%-20s left-aligns in 20-char field',
        'Loop through string using null terminator check'
      ],
      output: '--- String Output Operations ---\n\nUsing printf with %s:\nstr1: Hello World\nstr2: C Programming\n\nFormat specifiers:\nLeft aligned: Left                !\nRight aligned:                Right!\n\nUsing puts():\nThis uses puts()\nPuts adds newline automatically\n\nCharacter output:\nA r r a y\n\nMultiple strings:\nHello from C'
    },

    {
      example: 'Example 6: String Address and Pointer',
      code: `#include <stdio.h>

int main() {
    printf("--- String Address and Pointer ---\\n\\n");
    
    char str1[] = "Hello";
    char *str2 = "World";
    
    printf("Array string: char str1[] = \\"Hello\\"\\n");
    printf("String value: %s\\n", str1);
    printf("Array address: %p\\n", (void*)str1);
    printf("First char address: %p\\n", (void*)&str1[0]);
    printf("Same? %s\\n\\n", str1 == &str1[0] ? "Yes" : "No");
    
    printf("Pointer string: char *str2 = \\"World\\"\\n");
    printf("String value: %s\\n", str2);
    printf("Pointer value: %p\\n", (void*)str2);
    printf("\\n");
    
    // Pointer arithmetic with strings
    printf("Pointer arithmetic:\\n");
    printf("str1[0] = %c\\n", str1[0]);
    printf("*(str1) = %c\\n", *(str1));
    printf("*(str1 + 1) = %c\\n", *(str1 + 1));
    printf("str1[2] = %c\\n", str1[2]);
    
    printf("\\n");
    
    // Iterate using pointer
    printf("Iterate with pointer:\\n");
    char *ptr = str1;
    while (*ptr != '\\0') {
        printf("%c ", *ptr);
        ptr++;
    }
    printf("\\n\\n");
    
    // Difference between arrays and pointers
    printf("Key differences:\\n");
    printf("char arr[] can be modified\\n");
    printf("char *ptr to literal is read-only\\n");
    printf("arr address is fixed\\n");
    printf("ptr can be reassigned to different string\\n");
    
    return 0;
}`,
      explanation: [
        'Array name decays to pointer to first element',
        'str[0] and *str are equivalent',
        'str and &str[0] have same address',
        'Pointer arithmetic: ptr + 1 moves to next char',
        'Traverse string: while (*ptr != \'\\0\')',
        'Array address fixed, pointer address variable',
        'char arr[] is mutable, char *str is immutable',
        'Both support str[i] and *(str+i) access'
      ],
      output: '--- String Address and Pointer ---\n\nArray string: char str1[] = "Hello"\nString value: Hello\nArray address: 0x7fff5fbff5d0\nFirst char address: 0x7fff5fbff5d0\nSame? Yes\n\nPointer string: char *str2 = "World"\nString value: World\nPointer value: 0x400800\n\nPointer arithmetic:\nstr1[0] = H\n*(str1) = H\n*(str1 + 1) = e\nstr1[2] = l\n\nIterate with pointer:\nH e l l o\n\nKey differences:\nchar arr[] can be modified\nchar *ptr to literal is read-only\narr address is fixed\nptr can be reassigned to different string'
    },

    {
      example: 'Example 7: String Modification',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- String Modification ---\\n\\n");
    
    // Modifying character array
    char str1[] = "hello";
    printf("Original: %s\\n", str1);
    
    printf("Converting to uppercase:\\n");
    for (int i = 0; str1[i] != '\\0'; i++) {
        if (str1[i] >= 'a' && str1[i] <= 'z') {
            str1[i] = str1[i] - 32;  // Convert to uppercase
        }
    }
    printf("Modified: %s\\n\\n", str1);
    
    // Copying string into another
    char str2[50];
    strcpy(str2, str1);
    printf("Copied to str2: %s\\n", str2);
    
    // Replacing string content
    strcpy(str2, "NEW CONTENT");
    printf("Replaced: %s\\n\\n", str2);
    
    // Character-by-character modification
    char str3[] = "test";
    printf("Original str3: %s\\n", str3);
    str3[0] = 'T';
    str3[1] = 'E';
    str3[2] = 'S';
    str3[3] = 'T';
    printf("Modified char by char: %s\\n\\n", str3);
    
    // Insert character (shift others)
    char str4[] = "Helo ";
    printf("Original: %s\\n", str4);
    for (int i = 4; i > 1; i--) {
        str4[i] = str4[i-1];
    }
    str4[2] = 'l';  // Insert 'l'
    printf("After insert: %s\\n", str4);
    
    return 0;
}`,
      explanation: [
        'char arr[] is mutable - can modify each character',
        'Modification: str[i] = new_char',
        'Uppercase conversion: subtract 32 from lowercase',
        'strcpy() replaces entire string',
        'Can modify char by char in loop',
        'Inserting requires shifting characters',
        'String literal (char *) is read-only',
        'strcmp() compares before modifying'
      ],
      output: '--- String Modification ---\n\nOriginal: hello\nConverting to uppercase:\nModified: HELLO\n\nCopied to str2: HELLO\nReplaced: NEW CONTENT\n\nOriginal str3: test\nModified char by char: TEST\n\nOriginal: Helo \nAfter insert: Hello'
    },

    {
      example: 'Example 8: Measuring String Length',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- Measuring String Length ---\\n\\n");
    
    char str1[] = "Hello";
    char str2[] = "C Programming";
    char str3[] = "";
    char str4[] = "    ";  // 4 spaces
    
    // Using strlen()
    printf("Using strlen():\\n");
    printf("strlen(\\"Hello\\") = %zu\\n", strlen(str1));
    printf("strlen(\\"C Programming\\") = %zu\\n", strlen(str2));
    printf("strlen(\\"\\") = %zu (empty string)\\n", strlen(str3));
    printf("strlen(\\"    \\") = %zu (spaces count)\\n\\n", strlen(str4));
    
    // Using sizeof vs strlen
    printf("sizeof vs strlen:\\n");
    printf("sizeof(str1) = %zu bytes (array size)\\n", sizeof(str1));
    printf("strlen(str1) = %zu characters\\n", strlen(str1));
    printf("Difference: %zu bytes (null term + padding)\\n\\n", sizeof(str1) - strlen(str1));
    
    // Manual length calculation
    printf("Manual length calculation:\\n");
    int manual_len = 0;
    while (str2[manual_len] != '\\0') {
        manual_len++;
    }
    printf("Manual len(\\"C Programming\\") = %d\\n", manual_len);
    printf("strlen(\\"C Programming\\") = %zu\\n", strlen(str2));
    printf("Match? %s\\n\\n", manual_len == (int)strlen(str2) ? "Yes" : "No");
    
    // String with null terminator in middle
    char str5[] = "Hello\\0World";
    printf("String with embedded null:\\n");
    printf("str5 = %s (stops at first null)\\n", str5);
    printf("strlen(str5) = %zu\\n", strlen(str5));
    
    return 0;
}`,
      explanation: [
        'strlen() returns number of characters (not including null)',
        'sizeof() returns bytes allocated (includes null and padding)',
        'strlen(str) = 5, sizeof(str) = 6 for "Hello"',
        'strlen() counts until first null terminator',
        'Manual counting: loop until \'\\0\' found',
        'Empty string: strlen("") = 0',
        'Spaces count as characters',
        'strlen() used for string operations'
      ],
      output: '--- Measuring String Length ---\n\nUsing strlen():\nstrlen("Hello") = 5\nstrlen("C Programming") = 13\nstrlen("") = 0 (empty string)\nstrlen("    ") = 4 (spaces count)\n\nsizeof vs strlen:\nsizeof(str1) = 6 bytes (array size)\nstrlen(str1) = 5 characters\nDifference: 1 bytes (null term + padding)\n\nManual length calculation:\nManual len("C Programming") = 13\nstrlen("C Programming") = 13\nMatch? Yes\n\nString with embedded null:\nstr5 = Hello (stops at first null)\nstrlen(str5) = 5'
    },

    {
      example: 'Example 9: Array of Strings',
      code: `#include <stdio.h>

int main() {
    printf("--- Array of Strings ---\\n\\n");
    
    // Array of strings
    char *languages[] = {
        "C", "C++", "Java", "Python", "JavaScript", "Go", "Rust", "Ruby"
    };
    
    int count = sizeof(languages) / sizeof(languages[0]);
    
    printf("Programming Languages:\\n");
    for (int i = 0; i < count; i++) {
        printf("%d. %s\\n", i + 1, languages[i]);
    }
    printf("\\n");
    
    // 2D char array (different from above)
    char langs[5][15] = {
        "Python",
        "JavaScript",
        "C#",
        "PHP",
        "Go"
    };
    
    printf("2D Char Array (Fixed Size):\\n");
    for (int i = 0; i < 5; i++) {
        printf("%d. %s\\n", i + 1, langs[i]);
    }
    printf("\\n");
    
    // Finding specific string
    printf("Search result:\\n");
    char *search = "Java";
    for (int i = 0; i < count; i++) {
        if (strcmp(languages[i], search) == 0) {
            printf("Found \\\"%s\\\" at index %d\\n\\n", search, i);
            break;
        }
    }
    
    // Printing with formatting
    printf("Formatted output:\\n");
    printf("%-12s | Length\\n", "Language");
    printf("-------------|--------\\n");
    for (int i = 0; i < count; i++) {
        printf("%-12s | %2zu\\n", languages[i], strlen(languages[i]));
    }
    
    return 0;
}`,
      explanation: [
        'char *arr[] is array of string pointers',
        'Each element points to string in memory',
        'Efficient: stores pointers, not copies',
        'char arr[n][M] is 2D array: fixed size',
        'Array of pointers: flexible size',
        '2D array: sequential memory access',
        'Both can iterate and access strings',
        'String search: iterate and compare'
      ],
      output: '--- Array of Strings ---\n\nProgramming Languages:\n1. C\n2. C++\n3. Java\n4. Python\n5. JavaScript\n6. Go\n7. Rust\n8. Ruby\n\n2D Char Array (Fixed Size):\n1. Python\n2. JavaScript\n3. C#\n4. PHP\n5. Go\n\nSearch result:\nFound "Java" at index 2\n\nFormatted output:\nLanguage     | Length\n-------------|--------\nC            |  1\nC++          |  3\nJava         |  4\nPython       |  6\nJavaScript   | 10'
    },

    {
      example: 'Example 10: Practical - Simple String Validation',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int is_numeric(char *str) {
    if (str == NULL || strlen(str) == 0) return 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (!isdigit(str[i])) return 0;
    }
    return 1;
}

int is_alpha(char *str) {
    if (str == NULL || strlen(str) == 0) return 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (!isalpha(str[i])) return 0;
    }
    return 1;
}

int count_vowels(char *str) {
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }
    return count;
}

int main() {
    printf("--- String Validation Examples ---\\n\\n");
    
    char input1[] = "12345";
    char input2[] = "Hello";
    char input3[] = "Test123";
    char input4[] = "Programming";
    
    printf("Input: %s\\n", input1);
    printf("Is numeric? %s\\n", is_numeric(input1) ? "Yes" : "No");
    printf("Is alpha? %s\\n\\n", is_alpha(input1) ? "Yes" : "No");
    
    printf("Input: %s\\n", input2);
    printf("Is numeric? %s\\n", is_numeric(input2) ? "Yes" : "No");
    printf("Is alpha? %s\\n\\n", is_alpha(input2) ? "Yes" : "No");
    
    printf("Input: %s\\n", input3);
    printf("Is numeric? %s\\n", is_numeric(input3) ? "Yes" : "No");
    printf("Is alpha? %s\\n\\n", is_alpha(input3) ? "Yes" : "No");
    
    printf("Vowel counting:\\n");
    printf("\\\"%s\\\" has %d vowels\\n", input2, count_vowels(input2));
    printf("\\\"%s\\\" has %d vowels\\n", input4, count_vowels(input4));
    
    return 0;
}`,
      explanation: [
        'Validate string content: numeric, alpha',
        'Check NULL and empty string first',
        'Loop through each character checking condition',
        'isdigit(), isalpha() from ctype.h',
        'tolower() for case-insensitive comparison',
        'Vowels: a, e, i, o, u (case-insensitive)',
        'Return 0/1 for boolean result',
        'Apply validation before using string'
      ],
      output: '--- String Validation Examples ---\n\nInput: 12345\nIs numeric? Yes\nIs alpha? No\n\nInput: Hello\nIs numeric? No\nIs alpha? Yes\n\nInput: Test123\nIs numeric? No\nIs alpha? No\n\nVowel counting:\n"Hello" has 2 vowels\n"Programming" has 3 vowels'
    }
  ],

  keyPoints: [
    'String = null-terminated char array (\'\\0\' marks end)',
    'char str[50] allocates space for 50 chars including null',
    'Allocate size = string length + 1 (for null terminator)',
    'scanf("%s") unsafe - use scanf("%49s") with size limit',
    'fgets() safer alternative for reading strings',
    'strlen() returns character count (not including null)',
    'sizeof(str) returns allocated bytes, not string length',
    'char arr[] is mutable, char *str = "literal" is immutable',
    'Array name decays to pointer: str == &str[0]',
    'Always check for NULL and empty strings in functions'
  ]
};
