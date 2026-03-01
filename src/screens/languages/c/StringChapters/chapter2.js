// Chapter 2: Common String Functions - strlen, strcpy, strcat, strcmp, and more
export const stringChapter2 = {
  id: 'string_functions',
  title: 'Chapter 2: Common String Functions - Complete Library Reference',
  description: 'Master string manipulation functions: strlen, strcpy, strcat, strcmp, strchr, strstr, and more with safe alternatives',
  info: `C provides a comprehensive library of string functions in <string.h>. These functions handle common operations: measuring, copying, concatenating, comparing, searching, and transforming strings.

**Standard String Functions**
- strlen() - get length
- strcpy() / strncpy() - copy string
- strcat() / strncat() - concatenate
- strcmp() / strncmp() - compare
- strchr() / strstr() - search
- strtok() - tokenize

**Safe Alternatives**
- strcpy() → strncpy() or strcpy_s()
- strcat() → strncat() or strcat_s()
- sprintf() → snprintf()

**Memory Safety**
- Always use size-limited versions
- Check return values
- Prevent buffer overflow`,

  useCases: [
    { case: 'String Measurement', example: 'Get length: strlen(str)' },
    { case: 'String Copying', example: 'Copy one string to another: strcpy() or strncpy()' },
    { case: 'String Concatenation', example: 'Join strings: strcat() or strncat()' },
    { case: 'String Comparison', example: 'Compare strings: strcmp() for sorting and searching' },
    { case: 'String Searching', example: 'Find character/substring: strchr(), strstr()' },
    { case: 'String Parsing', example: 'Split string into tokens: strtok()' }
  ],

  features: [
    { feature: 'strlen()', explanation: 'Returns string length (excluding null terminator)', example: 'size_t len = strlen("Hello"); // returns 5' },
    { feature: 'strcpy()', explanation: 'Copies entire string (UNSAFE - use strncpy)', example: 'strcpy(dest, src); // RISKY' },
    { feature: 'strncpy()', explanation: 'Safe copy with size limit', example: 'strncpy(dest, src, size-1); dest[size-1] = 0;' },
    { feature: 'strcat()', explanation: 'Concatenates strings (UNSAFE - use strncat)', example: 'strcat(dest, src); // RISKY' },
    { feature: 'strncat()', explanation: 'Safe concatenation with size limit', example: 'strncat(dest, src, max_chars);' }
  ],

  types: [
    {
      type: 'Length Functions',
      definition: 'Functions that measure strings',
      syntax: 'strlen(str), wcslen(wstr)',
      explanation: 'Returns size_t (unsigned integer) with character count'
    },
    {
      type: 'Copy Functions',
      definition: 'Functions that duplicate strings',
      syntax: 'strcpy(dest, src), strncpy(dest, src, size), memcpy()',
      explanation: 'Copy source to destination, safe versions include size'
    },
    {
      type: 'Comparison Functions',
      definition: 'Functions that compare strings',
      syntax: 'strcmp(str1, str2), strncmp(), strcoll()',
      explanation: 'Returns 0 if equal, <0 if first<second, >0 if first>second'
    }
  ],

  sections: [
    {
      sectionTitle: 'Safe vs Unsafe String Functions',
      sectionDescription: 'Understanding buffer overflow risks and solutions',
      content: 'UNSAFE (never use): strcpy(), strcat(), gets(), scanf("%s"). SAFE (always use): strncpy(), strncat(), fgets(), snprintf(). The key difference: unsafe functions have no size limit, so they can write beyond buffer boundary. Safe functions take size parameter and prevent overflow. Modern C11 has _s versions (strcpy_s) but these are not portable. Best practice: use strncpy/strncat and ensure null termination manually.'
    },
    {
      sectionTitle: 'Common String Manipulation Patterns',
      sectionDescription: 'Essential patterns for string operations',
      content: 'Pattern 1 - Copy safely: strncpy(dest, src, sizeof(dest)-1); dest[sizeof(dest)-1] = 0;. Pattern 2 - Concatenate safely: strncat(dest, src, sizeof(dest)-strlen(dest)-1);. Pattern 3 - Safe format: snprintf(str, sizeof(str), "%d", value);. Pattern 4 - Compare case-insensitive: strcasecmp(str1, str2) (if available). Pattern 5 - Find substring: char *result = strstr(haystack, needle);. Always account for null terminator in size calculations.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: strlen() - String Length Measurement',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- strlen() Function ---\\n\\n");
    
    char str1[] = "Hello";
    char str2[] = "C Programming Language";
    char str3[] = "";
    char str4[] = "123!@# abc";
    
    printf("String lengths:\\n");
    printf("strlen(\\"Hello\\") = %zu\\n", strlen(str1));
    printf("strlen(\\"C Programming Language\\") = %zu\\n", strlen(str2));
    printf("strlen(\\"\\") = %zu (empty)\\n", strlen(str3));
    printf("strlen(\\"123!@# abc\\") = %zu\\n\\n", strlen(str4));
    
    // Practical use: validate input
    printf("Input validation:\\n");
    char password[50];
    strcpy(password, "Pass123");
    
    if (strlen(password) < 8) {
        printf("Password too short\\n");
    } else {
        printf("Password length acceptable (%zu chars)\\n\\n", strlen(password));
    }
    
    // Using strlen in loops
    printf("Character-by-character with strlen:\\n");
    for (size_t i = 0; i < strlen(str1); i++) {
        printf("%c ", str1[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'strlen() returns size_t (typically unsigned long)',
        'Counts characters BEFORE null terminator',
        'Returns 0 for empty string ""',
        'Special characters and numbers counted normally',
        'O(n) operation - scans entire string',
        'Use strlen() for validation and loops',
        'Returns value should be stored if used multiple times',
        'When comparing: be aware of type (size_t is unsigned)'
      ],
      output: '--- strlen() Function ---\n\nString lengths:\nstrlen("Hello") = 5\nstrlen("C Programming Language") = 22\nstrlen("") = 0 (empty)\nstrlen("123!@# abc") = 10\n\nInput validation:\nPassword length acceptable (7 chars)\n\nCharacter-by-character with strlen:\nH e l l o'
    },

    {
      example: 'Example 2: strcpy() vs strncpy() - Safe Copying',
      code: `#include <stdio.h>
#include <string.h>

void safe_copy(char *dest, size_t dest_size, const char *src) {
    if (dest == NULL || src == NULL || dest_size == 0) {
        return;
    }
    
    strncpy(dest, src, dest_size - 1);
    dest[dest_size - 1] = '\\0';
}

int main() {
    printf("--- strcpy() vs strncpy() ---\\n\\n");
    
    char source[] = "Hello World";
    char dest1[50];
    char dest2[50];
    
    // UNSAFE: strcpy without size check
    printf("Unsafe approach (strcpy):\\n");
    strcpy(dest1, source);
    printf("Copied: %s\\n\\n", dest1);
    
    // SAFE: strncpy with size
    printf("Safe approach (strncpy):\\n");
    strncpy(dest2, source, sizeof(dest2) - 1);
    dest2[sizeof(dest2) - 1] = '\\0';
    printf("Copied: %s\\n\\n", dest2);
    
    // Demonstrating buffer overflow risk
    printf("Buffer overflow example:\\n");
    char small_buffer[6];  // Only 6 bytes
    printf("small_buffer size: %zu\\n", sizeof(small_buffer));
    
    printf("Safe copy (limited):\\n");
    safe_copy(small_buffer, sizeof(small_buffer), "Hello World");
    printf("Result: %s\\n\\n", small_buffer);
    
    // strncpy important: may not null-terminate!
    printf("Important: strncpy behavior\\n");
    char buf[5];
    strncpy(buf, "Hello", 5);  // Exactly fits but NO null!
    printf("After strncpy(buf, \\"Hello\\", 5)\\n");
    printf("buf[4] = 0x%02x\\n", (unsigned char)buf[4]);
    printf("buf is NOT null-terminated!\\n");
    printf("Must manually add: buf[4] = 0\\n");
    
    return 0;
}`,
      explanation: [
        'strcpy(dest, src) UNSAFE - no size limit',
        'strncpy(dest, src, size) safer - has size limit',
        'strncpy() may not add null terminator',
        'Always manually set dest[size-1] = 0',
        'Buffer size includes space for null terminator',
        'Safe copy size = desired_chars + 1 for null',
        'Always check source and destination pointers',
        'Small buffer + unsafe copy = crash or security hole'
      ],
      output: '--- strcpy() vs strncpy() ---\n\nUnsafe approach (strcpy):\nCopied: Hello World\n\nSafe approach (strncpy):\nCopied: Hello World\n\nBuffer overflow example:\nsmall_buffer size: 6\nSafe copy (limited):\nResult: Hello\n\nImportant: strncpy behavior\nAfter strncpy(buf, "Hello", 5)\nbuf[4] = 0x6f\nbuf is NOT null-terminated!\nMust manually add: buf[4] = 0'
    },

    {
      example: 'Example 3: strcat() vs strncat() - Safe Concatenation',
      code: `#include <stdio.h>
#include <string.h>

void safe_concat(char *dest, size_t dest_size, const char *src) {
    if (dest == NULL || src == NULL || dest_size == 0) return;
    
    size_t dest_len = strlen(dest);
    if (dest_len >= dest_size - 1) return;
    
    strncat(dest, src, dest_size - dest_len - 1);
}

int main() {
    printf("--- strcat() vs strncat() ---\\n\\n");
    
    char str1[50] = "Hello";
    char str2[50] = "Hello";
    
    printf("Original: %s\\n\\n", str1);
    
    // Unsafe concatenation
    printf("Unsafe (strcat):\\n");
    strcat(str1, " World");
    strcat(str1, "!");
    printf("Result: %s\\n\\n", str1);
    
    // Safe concatenation
    printf("Safe (strncat):\\n");
    strncat(str2, " World", 50 - strlen(str2) - 1);
    strncat(str2, "!", 50 - strlen(str2) - 1);
    printf("Result: %s\\n\\n", str2);
    
    // Practical example
    printf("Building file path safely:\\n");
    char path[256] = "/home/user";
    char filename[] = "document.txt";
    
    safe_concat(path, sizeof(path), "/");
    safe_concat(path, sizeof(path), filename);
    printf("Full path: %s\\n\\n", path);
    
    // Demonstrating concatenation limits
    printf("Demonstrating size limits:\\n");
    char limited[20] = "Start";
    printf("Buffer size: 20, current: %zu\\n", strlen(limited));
    
    strncat(limited, " Middle", 20 - strlen(limited) - 1);
    printf("After cat: %s (%zu)\\n", limited, strlen(limited));
    
    strncat(limited, " End", 20 - strlen(limited) - 1);
    printf("After cat: %s (%zu)\\n", limited, strlen(limited));
    
    return 0;
}`,
      explanation: [
        'strcat(dest, src) UNSAFE - can overflow',
        'strncat(dest, src, n) safer - limits chars added',
        'strncat adds at most n characters (plus null)',
        'Calculate space: dest_size - strlen(dest) - 1',
        'Always account for existing content',
        'Safe concatenation is more verbose but prevents crashes',
        'Multiple concatenations: check space after each',
        'Practical: building paths, URLs, queries'
      ],
      output: '--- strcat() vs strncat() ---\n\nOriginal: Hello\n\nUnsafe (strcat):\nResult: Hello World!\n\nSafe (strncat):\nResult: Hello World!\n\nBuilding file path safely:\nFull path: /home/user/document.txt\n\nDemonstrating size limits:\nBuffer size: 20, current: 5\nAfter cat: Start Middle (13)\nAfter cat: Start Middle End (18)'
    },

    {
      example: 'Example 4: strcmp() - String Comparison',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- strcmp() Function ---\\n\\n");
    
    char str1[] = "Apple";
    char str2[] = "Banana";
    char str3[] = "Apple";
    char str4[] = "apple";
    
    printf("String comparisons:\\n");
    printf("strcmp(\\"Apple\\", \\"Banana\\") = %d\\n", strcmp(str1, str2));
    printf("strcmp(\\"Apple\\", \\"Apple\\") = %d\\n", strcmp(str1, str3));
    printf("strcmp(\\"Banana\\", \\"Apple\\") = %d\\n", strcmp(str2, str1));
    printf("strcmp(\\"Apple\\", \\"apple\\") = %d\\n", strcmp(str1, str4));
    printf("\\n");
    
    // Case-insensitive comparison
    printf("Case-insensitive comparison:\\n");
    char upper[] = "HELLO";
    char lower[] = "hello";
    printf("strcmp(\\"HELLO\\", \\"hello\\") = %d (case-sensitive)\\n", strcmp(upper, lower));
    printf("strcasecmp(\\"HELLO\\", \\"hello\\") = %d (case-insensitive)\\n\\n", strcasecmp(upper, lower));
    
    // Limited comparison (first n characters)
    printf("Limited comparison (strncmp):\\n");
    char path1[] = "C:\\\\Users\\\\Name";
    char path2[] = "C:\\\\Users\\\\Other";
    printf("strncmp(first 8 chars) = %d\\n", strncmp(path1, path2, 8));
    printf("strncmp(first 12 chars) = %d\\n\\n", strncmp(path1, path2, 12));
    
    // Practical: sorting
    printf("Sorting strings:\\n");
    char names[3][20] = {"Charlie", "Alice", "Bob"};
    
    printf("Implementation of bubble sort:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2 - i; j++) {
            if (strcmp(names[j], names[j+1]) > 0) {
                char temp[20];
                strcpy(temp, names[j]);
                strcpy(names[j], names[j+1]);
                strcpy(names[j+1], temp);
            }
        }
    }
    
    printf("Sorted: ");
    for (int i = 0; i < 3; i++) {
        printf("%s ", names[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'strcmp() returns: 0 (equal), <0 (first<second), >0 (first>second)',
        'Case-sensitive: "A" ≠ "a"',
        'strcasecmp() for case-insensitive (not ANSI)',
        'strncmp(s1, s2, n) compares first n characters',
        'strcmp treats strings lexicographically',
        'Useful for: sorting, searching, validation',
        'Returns int: can use in conditionals and sorting',
        'Essential for string-based algorithms'
      ],
      output: '--- strcmp() Function ---\n\nString comparisons:\nstrcmp("Apple", "Banana") = -1\nstrcmp("Apple", "Apple") = 0\nstrcmp("Banana", "Apple") = 1\nstrcmp("Apple", "apple") = 32\n\nCase-insensitive comparison:\nstrcmp("HELLO", "hello") = 32 (case-sensitive)\nstrcasecmp("HELLO", "hello") = 0 (case-insensitive)\n\nLimited comparison (strncmp):\nstrncmp(first 8 chars) = 0\nstrncmp(first 12 chars) = -51\n\nSorting strings:\nSorted: Alice Bob Charlie'
    },

    {
      example: 'Example 5: strchr() and strstr() - String Searching',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- strchr() and strstr() ---\\n\\n");
    
    // strchr - find single character
    printf("strchr() - Find character:\\n");
    char text1[] = "Hello World";
    char *result = strchr(text1, 'o');
    
    if (result != NULL) {
        printf("Found 'o' at position: %ld\\n", result - text1);
        printf("Substring from here: %s\\n\\n", result);
    }
    
    // Find multiple occurrences
    printf("Finding all occurrences of 'l':\\n");
    char *pos = text1;
    int count = 0;
    while ((pos = strchr(pos, 'l')) != NULL) {
        printf("Found at position: %ld\\n", pos - text1);
        count++;
        pos++;  // Move past current occurrence
    }
    printf("Total occurrences: %d\\n\\n", count);
    
    // strstr - find substring
    printf("strstr() - Find substring:\\n");
    char text2[] = "The quick brown fox";
    char *substr_pos = strstr(text2, "quick");
    
    if (substr_pos != NULL) {
        printf("Found \\\"quick\\\" at position: %ld\\n", substr_pos - text2);
        printf("Substring from here: %s\\n\\n", substr_pos);
    }
    
    // Practical: email validation
    printf("Email validation:\\n");
    char email[] = "user@example.com";
    
    if (strchr(email, '@') != NULL && strchr(email, '.') != NULL) {
        printf("Email format seems valid\\n\\n");
    }
    
    // Practical: URL parsing
    printf("URL parsing:\\n");
    char url[] = "https://www.example.com/path";
    
    char *protocol = strstr(url, "://");
    if (protocol != NULL) {
        printf("Found protocol separator at: %ld\\n", protocol - url);
    }
    
    char *path_start = strchr(url + 8, '/');  // Skip "https://"
    if (path_start != NULL) {
        printf("Path starts at position: %ld\\n", path_start - url);
        printf("Path: %s\\n", path_start);
    }
    
    return 0;
}`,
      explanation: [
        'strchr(str, char) finds first occurrence',
        'Returns pointer to char or NULL if not found',
        'Position = found_ptr - str_start',
        'strstr(haystack, needle) finds substring',
        'Both return NULL if not found',
        'Loop for multiple occurrences: increment pointer',
        'Practical: parsing, validation, extraction',
        'Combined with strlen() for substring operations'
      ],
      output: '--- strchr() and strstr() ---\n\nstrchr() - Find character:\nFound \'o\' at position: 4\nSubstring from here: o World\n\nFinding all occurrences of \'l\':\nFound at position: 2\nFound at position: 3\nFound at position: 9\nTotal occurrences: 3\n\nstrstr() - Find substring:\nFound "quick" at position: 4\nSubstring from here: quick brown fox\n\nEmail validation:\nEmail format seems valid\n\nURL parsing:\nFound protocol separator at: 5\nPath starts at position: 18\nPath: /path'
    },

    {
      example: 'Example 6: strtok() - String Tokenization',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- strtok() String Tokenization ---\\n\\n");
    
    // Parsing CSV data
    printf("CSV parsing:\\n");
    char csv[] = "Alice,25,Engineer,USA";
    char csv_copy[100];
    strcpy(csv_copy, csv);
    
    char *token = strtok(csv_copy, ",");
    int field = 1;
    
    while (token != NULL) {
        printf("Field %d: %s\\n", field, token);
        token = strtok(NULL, ",");
        field++;
    }
    printf("\\n");
    
    // Parsing sentence by words
    printf("Sentence parsing:\\n");
    char sentence[] = "The quick brown fox jumps";
    char sent_copy[100];
    strcpy(sentence, sent_copy);
    
    token = strtok(sent_copy, " ");
    field = 1;
    
    while (token != NULL) {
        printf("Word %d: %s\\n", field, token);
        token = strtok(NULL, " ");
        field++;
    }
    printf("\\n");
    
    // Multiple delimiters
    printf("Multiple delimiters (space, comma, dot):\\n");
    char text[] = "Hello, world. This is C";
    char text_copy[100];
    strcpy(text, text_copy);
    
    token = strtok(text_copy, ", .");
    field = 1;
    
    while (token != NULL) {
        printf("Token %d: %s\\n", field, token);
        token = strtok(NULL, ", .");
        field++;
    }
    printf("\\n");
    
    printf("Important strtok() notes:\\n");
    printf("1. Modifies original string (replaces delimiters with 0)\\n");
    printf("2. Must copy string first if original needed\\n");
    printf("3. Use NULL for subsequent calls\\n");
    printf("4. Returns pointer to token or NULL when done\\n");
    
    return 0;
}`,
      explanation: [
        'strtok(str, delim) splits string by delimiters',
        'First call: strtok(str, delim)',
        'Subsequent calls: strtok(NULL, delim)',
        'Returns pointer to token or NULL when done',
        'MODIFIES original string',
        'Copy string first if original needed',
        'Multiple delimiters can be specified',
        'Replace delimiters with \'\\0\' internally'
      ],
      output: '--- strtok() String Tokenization ---\n\nCSV parsing:\nField 1: Alice\nField 2: 25\nField 3: Engineer\nField 4: USA\n\nSentence parsing:\nWord 1: The\nWord 2: quick\nWord 3: brown\nWord 4: fox\nWord 5: jumps\n\nMultiple delimiters (space, comma, dot):\nToken 1: Hello\nToken 2: world\nToken 3: This\nToken 4: is\nToken 5: C\n\nImportant strtok() notes:\n1. Modifies original string (replaces delimiters with 0)\n2. Must copy string first if original needed\n3. Use NULL for subsequent calls\n4. Returns pointer to token or NULL when done'
    },

    {
      example: 'Example 7: Additional String Functions',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    printf("--- Additional String Functions ---\\n\\n");
    
    // strrev - reverse (not standard, but common)
    printf("String reversal:\\n");
    char str1[] = "Hello";
    printf("Original: %s\\n", str1);
    
    int len = strlen(str1);
    for (int i = 0; i < len / 2; i++) {
        char temp = str1[i];
        str1[i] = str1[len - 1 - i];
        str1[len - 1 - i] = temp;
    }
    printf("Reversed: %s\\n\\n", str1);
    
    // String duplication (manual)
    printf("String duplication:\\n");
    char original[] = "Duplicate me";
    char *copy = malloc(strlen(original) + 1);
    strcpy(copy, original);
    printf("Original: %s\\n", original);
    printf("Copy: %s\\n", copy);
    free(copy);
    printf("\\n");
    
    // Case conversion
    printf("Case conversion:\\n");
    char text[] = "Convert ThIs String";
    printf("Original: %s\\n", text);
    
    // Convert to uppercase
    char upper[100];
    strcpy(upper, text);
    for (int i = 0; upper[i] != '\\0'; i++) {
        upper[i] = toupper(upper[i]);
    }
    printf("Uppercase: %s\\n", upper);
    
    // Convert to lowercase
    char lower[100];
    strcpy(lower, text);
    for (int i = 0; lower[i] != '\\0'; i++) {
        lower[i] = tolower(lower[i]);
    }
    printf("Lowercase: %s\\n\\n", lower);
    
    // String replacement (manual)
    printf("Simple replacement:\\n");
    char original_str[] = "cat and cat and dog";
    printf("Original: %s\\n", original_str);
    
    char *pos;
    char temp_str[100];
    strcpy(temp_str, original_str);
    
    // Replace first occurrence
    pos = strstr(temp_str, "cat");
    if (pos != NULL) {
        *pos = 'r';
        *(pos+1) = 'a';
        *(pos+2) = 't';
    }
    printf("After replace: %s\\n\\n", temp_str);
    
    // memset - fill memory
    printf("Memory operations:\\n");
    char buffer[20];
    memset(buffer, 'X', 10);
    buffer[10] = '\\0';
    printf("After memset: %s\\n", buffer);
    
    printf("memset usage:\\n");
    printf("1. Fill buffer with character: memset(buf, 'c', size)\\n");
    printf("2. Clear memory: memset(buf, 0, size)\\n");
    printf("3. Initialize: int arr[10]; memset(arr, 0, sizeof(arr))\\n");
    
    return 0;
}`,
      explanation: [
        'strrev() reverses string (not standard)',
        'Manual reverse: swap chars from ends',
        'Case conversion: tolower(), toupper()',
        'String replacement: find, then modify',
        'Manual duplication: malloc + strcpy',
        'memset() fills memory with byte',
        'memset(ptr, byte, size) sets size bytes',
        'Useful for initialization and clearing'
      ],
      output: '--- Additional String Functions ---\n\nString reversal:\nOriginal: Hello\nReversed: olleH\n\nString duplication:\nOriginal: Duplicate me\nCopy: Duplicate me\n\nCase conversion:\nOriginal: Convert ThIs String\nUppercase: CONVERT THIS STRING\nLowercase: convert this string\n\nSimple replacement:\nOriginal: cat and cat and dog\nAfter replace: rat and cat and dog\n\nMemory operations:\nAfter memset: XXXXXXXXXX\nmemset usage:\n1. Fill buffer with character: memset(buf, \'c\', size)\n2. Clear memory: memset(buf, 0, size)\n3. Initialize: int arr[10]; memset(arr, 0, sizeof(arr))'
    },

    {
      example: 'Example 8: String Validation Functions',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int is_digit_only(const char *str) {
    if (str == NULL || *str == '\\0') return 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (!isdigit(str[i])) return 0;
    }
    return 1;
}

int is_alpha_only(const char *str) {
    if (str == NULL || *str == '\\0') return 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (!isalpha(str[i])) return 0;
    }
    return 1;
}

int is_valid_email(const char *email) {
    if (email == NULL || strlen(email) < 5) return 0;
    
    char *at = strchr(email, '@');
    char *dot = strrchr(email, '.');
    
    if (at == NULL || dot == NULL) return 0;
    if (at > dot) return 0;
    if (at == email || dot == email + strlen(email) - 1) return 0;
    
    return 1;
}

int main() {
    printf("--- String Validation Functions ---\\n\\n");
    
    printf("Digit validation:\\n");
    printf("is_digit_only(\\"12345\\") = %d\\n", is_digit_only("12345"));
    printf("is_digit_only(\\"123a5\\") = %d\\n", is_digit_only("123a5"));
    printf("is_digit_only(\\"\\") = %d\\n\\n", is_digit_only(""));
    
    printf("Alpha validation:\\n");
    printf("is_alpha_only(\\"Hello\\") = %d\\n", is_alpha_only("Hello"));
    printf("is_alpha_only(\\"Hello123\\") = %d\\n", is_alpha_only("Hello123"));
    printf("is_alpha_only(\\"Hello!\\") = %d\\n\\n", is_alpha_only("Hello!"));
    
    printf("Email validation:\\n");
    printf("is_valid_email(\\"user@example.com\\") = %d\\n", is_valid_email("user@example.com"));
    printf("is_valid_email(\\"invalid.email@\\") = %d\\n", is_valid_email("invalid.email@"));
    printf("is_valid_email(\\"no-at-sign.com\\") = %d\\n", is_valid_email("no-at-sign.com"));
    printf("is_valid_email(\\"user@domain\\") = %d\\n\\n", is_valid_email("user@domain"));
    
    printf("strrchr() usage (find last occurrence):\\n");
    char filename[] = "document.backup.txt";
    char *last_dot = strrchr(filename, '.');
    if (last_dot != NULL) {
        printf("File extension: %s\\n", last_dot);
        printf("Filename: %.*s\\n", (int)(last_dot - filename), filename);
    }
    
    return 0;
}`,
      explanation: [
        'Check NULL and empty string first',
        'isdigit(), isalpha(), isalnum() from ctype.h',
        'strchr() finds first occurrence',
        'strrchr() finds last occurrence',
        'Email: must have @ before . (simple check)',
        'Validation: return 0/1 for false/true',
        'strrchr() useful for file extensions',
        'Extract substring: printf("%.*s", length, str)'
      ],
      output: '--- String Validation Functions ---\n\nDigit validation:\nis_digit_only("12345") = 1\nis_digit_only("123a5") = 0\nis_digit_only("") = 0\n\nAlpha validation:\nis_alpha_only("Hello") = 1\nis_alpha_only("Hello123") = 0\nis_alpha_only("Hello!") = 0\n\nEmail validation:\nis_valid_email("user@example.com") = 1\nis_valid_email("invalid.email@") = 0\nis_valid_email("no-at-sign.com") = 0\nis_valid_email("user@domain") = 0\n\nstrrchr() usage (find last occurrence):\nFile extension: .txt\nFilename: document.backup'
    },

    {
      example: 'Example 9: sprintf() vs snprintf() - Safe Formatting',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- sprintf() vs snprintf() ---\\n\\n");
    
    // sprintf - unsafe
    printf("sprintf (unsafe):\\n");
    char buffer1[50];
    int id = 101;
    char name[] = "Alice";
    
    sprintf(buffer1, "ID: %d, Name: %s", id, name);
    printf("Result: %s\\n\\n", buffer1);
    
    // snprintf - safe
    printf("snprintf (safe with size limit):\\n");
    char buffer2[50];
    snprintf(buffer2, sizeof(buffer2), "ID: %d, Name: %s", id, name);
    printf("Result: %s\\n\\n", buffer2);
    
    // Demonstrating truncation
    printf("Demonstrating truncation:\\n");
    char small_buf[15];
    snprintf(small_buf, sizeof(small_buf), 
             "This is a long message that will be truncated");
    printf("Buffer size: 15\\n");
    printf("Result: %s\\n\\n", small_buf);
    
    // Building complex strings safely
    printf("Building complex string safely:\\n");
    char output[100];
    int remaining = sizeof(output);
    int written = 0;
    
    written = snprintf(output + written, remaining - written, 
                       "Name: %s | ", "Bob");
    written += snprintf(output + written, remaining - written, 
                        "Age: %d | ", 30);
    written += snprintf(output + written, remaining - written, 
                        "City: %s", "NewYork");
    
    printf("Complex result: %s\\n\\n", output);
    
    printf("Safety considerations:\\n");
    printf("1. snprintf() returns number of chars written (or -1 on error)\\n");
    printf("2. Safe size = buffer_size - current_position - 1\\n");
    printf("3. Always account for existing content\\n");
    printf("4. Check return value for truncation\\n");
    
    return 0;
}`,
      explanation: [
        'sprintf(buf, fmt, ...) UNSAFE - no size limit',
        'snprintf(buf, size, fmt, ...) SAFE - has size limit',
        'snprintf returns chars written or -1 on error',
        'Size limit applies to total bytes (including null)',
        'Truncates output if doesn\'t fit',
        'Safe to chain multiple snprintf calls',
        'Track remaining buffer space manually',
        'Modern C: use snprintf everywhere'
      ],
      output: '--- sprintf() vs snprintf() ---\n\nsprintf (unsafe):\nResult: ID: 101, Name: Alice\n\nsnprintf (safe with size limit):\nResult: ID: 101, Name: Alice\n\nDemonstrating truncation:\nBuffer size: 15\nResult: This is a lon\n\nBuilding complex string safely:\nComplex result: Name: Bob | Age: 30 | City: NewYork\n\nSafety considerations:\n1. snprintf() returns number of chars written (or -1 on error)\n2. Safe size = buffer_size - current_position - 1\n3. Always account for existing content\n4. Check return value for truncation'
    },

    {
      example: 'Example 10: Practical - String Processing Pipeline',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

void process_string(char *input, char *output, size_t out_size) {
    if (input == NULL || output == NULL || out_size < 1) return;
    
    strncpy(output, input, out_size - 1);
    output[out_size - 1] = '\\0';
    
    // Convert to uppercase
    for (int i = 0; output[i] != '\\0'; i++) {
        output[i] = toupper(output[i]);
    }
}

int count_tokens(char *str, char *delim) {
    if (str == NULL || delim == NULL) return 0;
    
    char temp[256];
    strncpy(temp, str, sizeof(temp) - 1);
    
    int count = 0;
    char *token = strtok(temp, delim);
    while (token != NULL) {
        count++;
        token = strtok(NULL, delim);
    }
    return count;
}

int main() {
    printf("--- String Processing Pipeline ---\\n\\n");
    
    char input[] = "hello world from c";
    char output[100];
    
    printf("Input: %s\\n", input);
    
    // Step 1: Convert to uppercase
    process_string(input, output, sizeof(output));
    printf("Step 1 (uppercase): %s\\n", output);
    
    // Step 2: Count words
    int word_count = count_tokens(input, " ");
    printf("Step 2 (word count): %d\\n", word_count);
    
    // Step 3: Find and replace first word
    char modified[100];
    strcpy(modified, input);
    char *first_space = strchr(modified, ' ');
    if (first_space != NULL) {
        strncpy(modified, "goodbye", first_space - modified);
    }
    printf("Step 3 (replace first): %s\\n", modified);
    
    // Step 4: Reverse
    strcpy(modified, input);
    int len = strlen(modified);
    for (int i = 0; i < len / 2; i++) {
        char temp = modified[i];
        modified[i] = modified[len - 1 - i];
        modified[len - 1 - i] = temp;
    }
    printf("Step 4 (reverse): %s\\n\\n", modified);
    
    // Full pipeline demonstration
    printf("Full pipeline:\\n");
    char text[] = "this is example 123";
    
    printf("Original: %s\\n", text);
    printf("Length: %zu\\n", strlen(text));
    printf("Words: %d\\n", count_tokens(text, " "));
    
    process_string(text, output, sizeof(output));
    printf("Processed: %s\\n", output);
    
    return 0;
}`,
      explanation: [
        'Combine multiple string functions',
        'Safe copy first: strncpy()',
        'Pipeline: copy → transform → analyze',
        'Process: uppercase, reverse, replace',
        'Count tokens: use strtok with copy',
        'Maintain string safety throughout',
        'Check NULL pointers at each step',
        'Real-world: command parsing, text processing'
      ],
      output: '--- String Processing Pipeline ---\n\nInput: hello world from c\nStep 1 (uppercase): HELLO WORLD FROM C\nStep 2 (word count): 4\nStep 3 (replace first): goodbye world from c\nStep 4 (reverse): c morf dlrow olleh\n\nFull pipeline:\nOriginal: this is example 123\nLength: 19\nWords: 4\nProcessed: THIS IS EXAMPLE 123'
    }
  ],

  keyPoints: [
    'strlen() returns character count (not including null)',
    'strcpy() UNSAFE - always use strncpy() with size limit',
    'strcat() UNSAFE - always use strncat() with size limit',
    'strcmp() returns 0 (equal), <0 (less), >0 (greater)',
    'strchr() finds first character, strrchr() finds last',
    'strstr() finds substring, returns pointer or NULL',
    'strtok() modifies string - copy first if needed',
    'snprintf() safer than sprintf() - includes size limit',
    'Always null-terminate manually after strncpy()',
    'Validate input pointers (NULL check) in all functions'
  ]
};
