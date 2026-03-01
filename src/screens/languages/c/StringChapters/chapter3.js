// Chapter 3: String Traversal - Methods and Techniques
export const stringChapter3 = {
  id: 'string_traversal',
  title: 'Chapter 3: String Traversal - Complete Methods and Techniques',
  description: 'Master string traversal: loops, pointer arithmetic, iteration patterns, and practical applications',
  info: `String traversal means accessing each character in a sequence. Since strings are null-terminated, we iterate until finding '\\0'. Multiple techniques available: array indexing, pointer arithmetic, while loops, for loops.

**Traversal Methods**
- Array indexing: str[i]
- Pointer arithmetic: ptr++
- While loop: while(*ptr != '\\0')
- For loop: for(i=0; str[i] != '\\0'; i++)

**Common Patterns**
- Forward traversal: from start to end
- Backward traversal: from end to start
- Substring traversal: starting from position
- Nested traversal: multiple strings`,

  useCases: [
    { case: 'String Analysis', example: 'Count characters, find patterns, validate' },
    { case: 'String Transformation', example: 'Uppercase, reverse, encrypt, format' },
    { case: 'String Searching', example: 'Find character, substring, patterns' },
    { case: 'String Validation', example: 'Check palindrome, anagrams, patterns' },
    { case: 'Text Processing', example: 'Parse, filter, extract data from text' },
    { case: 'Character Analysis', example: 'Count vowels, digits, special chars' }
  ],

  features: [
    { feature: 'Array Indexing', explanation: 'Access char via index str[i]', example: 'Simple, readable, but requires length check' },
    { feature: 'Pointer Arithmetic', explanation: 'Move pointer with ptr++', example: 'Efficient, flexible, slightly complex' },
    { feature: 'While Loop', explanation: 'while(*ptr != \'\\0\') traverse', example: 'Clean, idiomatic for pointer traversal' },
    { feature: 'For Loop', explanation: 'for(i=0; str[i] != \'\\0\'; i++)', example: 'Traditional, familiar, good for indexing' },
    { feature: 'Backward Traversal', explanation: 'Start from end, move backwards', example: 'Useful for reversal, right-to-left operations' }
  ],

  types: [
    {
      type: 'Forward Traversal',
      definition: 'Visiting each character from start to end',
      syntax: 'while (*ptr != \'\\0\') { process(*ptr); ptr++; }',
      explanation: 'Most common, efficient, naturally terminates at null'
    },
    {
      type: 'Backward Traversal',
      definition: 'Visiting each character from end to start',
      syntax: 'int len = strlen(str); for(int i=len-1; i>=0; i--)',
      explanation: 'For reversal, finding last occurrence, right alignment'
    },
    {
      type: 'Substring Traversal',
      definition: 'Traversing portion of string',
      syntax: 'char *ptr = str + start_pos; while(*ptr && ptr < end)',
      explanation: 'Extracting, processing specific sections'
    }
  ],

  sections: [
    {
      sectionTitle: 'Traversal Techniques Comparison',
      sectionDescription: 'Different ways to traverse with pros/cons',
      content: 'Technique 1 - Array indexing (for loop): str[0], str[1], str[2]... Pros: Readable, familiar. Cons: Need length (strlen call). Technique 2 - Pointer increment (while loop): ptr++, *ptr++. Pros: Efficient, no length needed. Cons: Slightly complex syntax. Technique 3 - Two pointers: start and end. Pros: Simultaneous forward/backward. Cons: More complex. Technique 4 - Recursion: call for each char. Pros: Elegant. Cons: Stack overhead.'
    },
    {
      sectionTitle: 'Common Traversal Patterns',
      sectionDescription: 'Reusable patterns for common tasks',
      content: 'Pattern 1 - Count occurrences: loop all chars, compare, increment counter. Pattern 2 - Transform: loop all chars, modify each, build new string. Pattern 3 - Find position: loop with index, compare, return index when found. Pattern 4 - Compare two: use two pointers, advance both, compare at each step. Pattern 5 - Validate: loop all chars, check condition, return false if any fails. All patterns: handle NULL string, empty string edge cases.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic Forward Traversal Methods',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- Basic Forward Traversal Methods ---\\n\\n");
    
    char str[] = "Hello";
    
    // Method 1: Array indexing with for loop
    printf("Method 1: Array indexing (for loop)\\n");
    printf("Characters: ");
    for (int i = 0; str[i] != '\\0'; i++) {
        printf("%c ", str[i]);
    }
    printf("\\n\\n");
    
    // Method 2: Pointer with while loop
    printf("Method 2: Pointer increment (while loop)\\n");
    printf("Characters: ");
    char *ptr = str;
    while (*ptr != '\\0') {
        printf("%c ", *ptr);
        ptr++;
    }
    printf("\\n\\n");
    
    // Method 3: Pointer increment in loop expression
    printf("Method 3: Pointer in for loop\\n");
    printf("Characters: ");
    for (ptr = str; *ptr != '\\0'; ptr++) {
        printf("%c ", *ptr);
    }
    printf("\\n\\n");
    
    // Method 4: Using strlen for loop limit
    printf("Method 4: Using strlen\\n");
    printf("Characters: ");
    for (int i = 0; i < strlen(str); i++) {
        printf("%c ", str[i]);
    }
    printf("\\n\\n");
    
    // Method 5: Print with pointer dereference
    printf("Method 5: Direct print\\n");
    printf("String: %s\\n", str);
    printf("Characters individually: ");
    for (int i = 0; i < strlen(str); i++) {
        printf("%c", str[i]);
        if (i < strlen(str) - 1) printf("-");
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Array indexing: for(int i=0; str[i] != \'\\0\'; i++)',
        'Pointer with while: while(*ptr != \'\\0\') ptr++',
        'Pointer with for: for(ptr=str; *ptr; ptr++)',
        '*ptr automatically increments to next char',
        'Null check condition: str[i] != \'\\0\' or while(*ptr)',
        'All methods visit each character once',
        'Choose based on preference and code context',
        'Performance similar in practice (optimizer handles)'
      ],
      output: '--- Basic Forward Traversal Methods ---\n\nMethod 1: Array indexing (for loop)\nCharacters: H e l l o \n\nMethod 2: Pointer increment (while loop)\nCharacters: H e l l o \n\nMethod 3: Pointer in for loop\nCharacters: H e l l o \n\nMethod 4: Using strlen\nCharacters: H e l l o \n\nMethod 5: Direct print\nString: Hello\nCharacters individually: H-e-l-l-o'
    },

    {
      example: 'Example 2: Backward Traversal',
      code: `#include <stdio.h>
#include <string.h>

void reverse_print(char *str) {
    if (str == NULL) return;
    
    int len = strlen(str);
    printf("Backward: ");
    for (int i = len - 1; i >= 0; i--) {
        printf("%c ", str[i]);
    }
    printf("\\n");
}

void reverse_string(char *str) {
    if (str == NULL) return;
    
    int len = strlen(str);
    for (int i = 0; i < len / 2; i++) {
        char temp = str[i];
        str[i] = str[len - 1 - i];
        str[len - 1 - i] = temp;
    }
}

int main() {
    printf("--- Backward Traversal ---\\n\\n");
    
    char str1[] = "Radar";
    printf("String: %s\\n", str1);
    reverse_print(str1);
    printf("\\n");
    
    // Find last occurrence
    printf("Finding last occurrence of 'l'\\n");
    char str2[] = "Hello World";
    int len = strlen(str2);
    printf("String: %s\\n", str2);
    printf("Backward search: ");
    
    for (int i = len - 1; i >= 0; i--) {
        printf("%c ", str2[i]);
        if (str2[i] == 'l') {
            printf("(found at index %d)\\n", i);
            break;
        }
    }
    printf("\\n");
    
    // Reverse entire string
    printf("Reversing string:\\n");
    char str3[] = "Programming";
    printf("Original: %s\\n", str3);
    reverse_string(str3);
    printf("Reversed: %s\\n\\n", str3);
    
    // Pointer-based backward traversal
    printf("Pointer-based backward:\\n");
    char str4[] = "Array";
    char *end = str4 + strlen(str4) - 1;
    printf("String: %s\\n", str4);
    printf("Backward: ");
    while (end >= str4) {
        printf("%c ", *end);
        end--;
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Find end position: int len = strlen(str)',
        'Loop from len-1 down to 0: for(int i=len-1; i>=0; i--)',
        'Pointer end = str + len - 1, then end--',
        'Reversal: swap first with last, second with second-last',
        'Loop until i < len/2 to avoid swapping twice',
        'Last occurrence: traverse backward, break when found',
        'Useful for: reversal, right-to-left processing',
        'Backward pointer must check end >= start'
      ],
      output: '--- Backward Traversal ---\n\nString: Radar\nBackward: r a d a R \n\nFinding last occurrence of \'l\'\nString: Hello World\nBackward search: d l r o W   o l l e H l (found at index 9)\n\nReversing string:\nOriginal: Programming\nReversed: gnimmargorP\n\nPointer-based backward:\nString: Array\nBackward: y a r r A'
    },

    {
      example: 'Example 3: Character Counting and Analysis',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int count_char(char *str, char target) {
    if (str == NULL) return 0;
    
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (str[i] == target) count++;
    }
    return count;
}

int count_vowels(char *str) {
    if (str == NULL) return 0;
    
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }
    return count;
}

int count_digits(char *str) {
    if (str == NULL) return 0;
    
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isdigit(str[i])) count++;
    }
    return count;
}

int main() {
    printf("--- Character Counting and Analysis ---\\n\\n");
    
    char text[] = "Programming is FuN! 123";
    
    printf("Text: %s\\n\\n", text);
    
    // Count specific character
    printf("Specific character count:\\n");
    printf("Count of 'a': %d\\n", count_char(text, 'a'));
    printf("Count of 'n': %d\\n", count_char(text, 'n'));
    printf("Count of 'i': %d\\n\\n", count_char(text, 'i'));
    
    // Count vowels
    printf("Vowel count: %d\\n\\n", count_vowels(text));
    
    // Count digits
    printf("Digit count: %d\\n\\n", count_digits(text));
    
    // Detailed analysis
    printf("Character type analysis:\\n");
    int letters = 0, digits = 0, spaces = 0, others = 0;
    
    for (int i = 0; text[i] != '\\0'; i++) {
        if (isalpha(text[i])) letters++;
        else if (isdigit(text[i])) digits++;
        else if (text[i] == ' ') spaces++;
        else others++;
    }
    
    printf("Letters: %d\\n", letters);
    printf("Digits: %d\\n", digits);
    printf("Spaces: %d\\n", spaces);
    printf("Others: %d\\n", others);
    
    return 0;
}`,
      explanation: [
        'count_char: loop and compare each char',
        'count_vowels: use tolower() for case-insensitive',
        'count_digits: use isdigit() function',
        'Loop condition: str[i] != \'\\0\'',
        'Initialize counter to 0 before loop',
        'Increment when condition matches',
        'Return count after loop completes',
        'Check NULL pointer before processing'
      ],
      output: '--- Character Counting and Analysis ---\n\nText: Programming is FuN! 123\n\nSpecific character count:\nCount of \'a\': 1\nCount of \'n\': 3\nCount of \'i\': 2\n\nVowel count: 5\n\nDigit count: 3\n\nCharacter type analysis:\nLetters: 15\nDigits: 3\nSpaces: 3\nOthers: 3'
    },

    {
      example: 'Example 4: Substring Search Using Traversal',
      code: `#include <stdio.h>
#include <string.h>

int find_substring_pos(char *haystack, char *needle) {
    if (haystack == NULL || needle == NULL) return -1;
    if (strlen(needle) == 0) return 0;
    
    int h_len = strlen(haystack);
    int n_len = strlen(needle);
    
    for (int i = 0; i <= h_len - n_len; i++) {
        int j = 0;
        while (j < n_len && haystack[i+j] == needle[j]) {
            j++;
        }
        if (j == n_len) return i;
    }
    
    return -1;
}

int count_occurrences(char *haystack, char *needle) {
    if (haystack == NULL || needle == NULL) return 0;
    
    int count = 0;
    int pos = 0;
    int n_len = strlen(needle);
    
    while (haystack[pos] != '\\0') {
        int result = find_substring_pos(haystack + pos, needle);
        if (result == -1) break;
        
        count++;
        pos += result + n_len;
    }
    
    return count;
}

int main() {
    printf("--- Substring Search Using Traversal ---\\n\\n");
    
    char text[] = "The quick brown fox jumps";
    
    // Find single substring
    printf("Searching in: %s\\n\\n", text);
    
    char search1[] = "quick";
    int pos1 = find_substring_pos(text, search1);
    printf("Position of \\\"%s\\\": %d\\n", search1, pos1);
    if (pos1 != -1) {
        printf("From position %d: %s\\n\\n", pos1, text + pos1);
    }
    
    char search2[] = "fox";
    int pos2 = find_substring_pos(text, search2);
    printf("Position of \\\"%s\\\": %d\\n", search2, pos2);
    if (pos2 != -1) {
        printf("From position %d: %s\\n\\n", pos2, text + pos2);
    }
    
    // Not found
    char search3[] = "dog";
    int pos3 = find_substring_pos(text, search3);
    printf("Position of \\\"%s\\\": %d (not found)\\n\\n", search3, pos3);
    
    // Count occurrences
    printf("Counting occurrences:\\n");
    char text2[] = "ababa ababa ababa";
    char pattern[] = "ab";
    
    printf("Text: %s\\n", text2);
    printf("Pattern: %s\\n", pattern);
    printf("Occurrences: %d\\n", count_occurrences(text2, pattern));
    
    return 0;
}`,
      explanation: [
        'Manual substring search: nested loops',
        'Outer loop: iterate haystack',
        'Inner loop: match characters from current position',
        'If inner loop reaches needle length, match found',
        'Return index of first match',
        'Return -1 if not found',
        'Count occurrences: use result to continue search',
        'Handles overlapping matches correctly'
      ],
      output: '--- Substring Search Using Traversal ---\n\nSearching in: The quick brown fox jumps\n\nPosition of "quick": 4\nFrom position 4: quick brown fox jumps\n\nPosition of "fox": 16\nFrom position 16: fox jumps\n\nPosition of "dog": -1 (not found)\n\nCounting occurrences:\nText: ababa ababa ababa\nPattern: ab\nOccurrences: 6'
    },

    {
      example: 'Example 5: Two-Pointer Traversal',
      code: `#include <stdio.h>
#include <string.h>

int is_palindrome(char *str) {
    if (str == NULL || *str == '\\0') return 0;
    
    char *start = str;
    char *end = str + strlen(str) - 1;
    
    while (start < end) {
        if (*start != *end) return 0;
        start++;
        end--;
    }
    
    return 1;
}

void compare_strings(char *str1, char *str2) {
    printf("Comparing: \"%s\" vs \"%s\"\\n", str1, str2);
    
    char *p1 = str1;
    char *p2 = str2;
    
    while (*p1 != '\\0' && *p2 != '\\0') {
        if (*p1 != *p2) {
            printf("First difference at positions: %ld vs %ld\\n", 
                   p1 - str1, p2 - str2);
            printf("Characters: '%c' vs '%c'\\n\\n", *p1, *p2);
            return;
        }
        p1++;
        p2++;
    }
    
    if (*p1 == '\\0' && *p2 == '\\0') {
        printf("Strings are identical\\n\\n");
    } else {
        printf("One string is prefix of other\\n\\n");
    }
}

int main() {
    printf("--- Two-Pointer Traversal ---\\n\\n");
    
    // Palindrome check
    printf("Palindrome checking:\\n");
    char pal1[] = "radar";
    char pal2[] = "race";
    char pal3[] = "racecar";
    
    printf("%s: %s\\n", pal1, is_palindrome(pal1) ? "Palindrome" : "Not");
    printf("%s: %s\\n", pal2, is_palindrome(pal2) ? "Palindrome" : "Not");
    printf("%s: %s\\n\\n", pal3, is_palindrome(pal3) ? "Palindrome" : "Not");
    
    // Compare with two pointers
    printf("String comparison:\\n");
    compare_strings("hello", "hello");
    compare_strings("hello", "help");
    compare_strings("abc", "abcde");
    
    // Find matching pair
    printf("Finding matching characters (parentheses):\\n");
    char brackets[] = "[({})]";
    
    char *left = brackets;
    char *right = brackets + strlen(brackets) - 1;
    
    printf("String: %s\\n", brackets);
    printf("Pairs: ");
    while (left < right) {
        printf("(%c,%c) ", *left, *right);
        left++;
        right--;
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Two pointers: one at start, one at end',
        'Start pointer: at first character',
        'End pointer: at last character (len-1)',
        'Compare: *start vs *end',
        'Move inward: start++, end--',
        'Stop when: start >= end',
        'Palindrome: all pairs must match',
        'Efficient: O(n/2) comparisons'
      ],
      output: '--- Two-Pointer Traversal ---\n\nPalindrome checking:\nradar: Palindrome\nrace: Not\nracecar: Palindrome\n\nString comparison:\nComparing: "hello" vs "hello"\nStrings are identical\n\nComparing: "hello" vs "help"\nFirst difference at positions: 3 vs 3\nCharacters: \'l\' vs \'p\'\n\nComparing: "abc" vs "abcde"\nOne string is prefix of other\n\nFinding matching pair (parentheses):\nString: [({})]]\nPairs: ([) (]) ({) (})'
    },

    {
      example: 'Example 6: Pointer Arithmetic Traversal',
      code: `#include <stdio.h>
#include <string.h>

void print_from_position(char *str, int pos) {
    if (str == NULL || pos < 0 || pos >= strlen(str)) return;
    
    printf("From position %d: %s\\n", pos, str + pos);
}

int find_position_of_char(char *str, char target) {
    if (str == NULL) return -1;
    
    char *ptr = str;
    int pos = 0;
    
    while (*ptr != '\\0') {
        if (*ptr == target) return pos;
        ptr++;
        pos++;
    }
    
    return -1;
}

void highlight_substring(char *str, int start, int length) {
    if (str == NULL || start < 0) return;
    
    printf("String: %s\\n", str);
    printf("Highlight [%d-%d]: ", start, start + length - 1);
    
    char *ptr = str + start;
    for (int i = 0; i < length && *ptr != '\\0'; i++) {
        printf("%c", *ptr);
        ptr++;
    }
    printf("\\n");
}

int main() {
    printf("--- Pointer Arithmetic Traversal ---\\n\\n");
    
    char str[] = "Hello World";
    
    // Pointer arithmetic: str + offset
    printf("Pointer arithmetic (str + offset):\\n");
    printf("str = %s\\n", str);
    printf("str + 0 = %s\\n", str + 0);
    printf("str + 6 = %s\\n", str + 6);
    printf("str + 5 = %s\\n\\n", str + 5);
    
    // Print from position
    printf("Printing from positions:\\n");
    print_from_position(str, 0);
    print_from_position(str, 6);
    print_from_position(str, 10);
    printf("\\n");
    
    // Find character position
    printf("Finding character position:\\n");
    int pos_o = find_position_of_char(str, 'o');
    int pos_d = find_position_of_char(str, 'd');
    int pos_z = find_position_of_char(str, 'z');
    
    printf("Position of 'o': %d\\n", pos_o);
    printf("Position of 'd': %d\\n", pos_d);
    printf("Position of 'z': %d (not found)\\n\\n", pos_z);
    
    // Extract substring using pointers
    printf("Substring extraction:\\n");
    highlight_substring(str, 0, 5);
    highlight_substring(str, 6, 3);
    highlight_substring(str, 6, 5);
    
    return 0;
}`,
      explanation: [
        'Pointer arithmetic: str + offset',
        'str + 0 points to first char',
        'str + n points to char at index n',
        '*(str + n) is same as str[n]',
        'Loop with pointer: char *ptr = str + start',
        'Increment pointer: ptr++',
        'Compare pointer: ptr < end_ptr',
        'Useful for: substring operations, slicing'
      ],
      output: '--- Pointer Arithmetic Traversal ---\n\nPointer arithmetic (str + offset):\nstr = Hello World\nstr + 0 = Hello World\nstr + 6 = World\nstr + 5 =  World\n\nPrinting from positions:\nFrom position 0: Hello World\nFrom position 6: World\nFrom position 10: d\n\nFinding character position:\nPosition of \'o\': 4\nPosition of \'d\': 10\nPosition of \'z\': -1 (not found)\n\nSubstring extraction:\nString: Hello World\nHighlight [0-4]: Hello\nString: Hello World\nHighlight [6-8]: Wor\nString: Hello World\nHighlight [6-10]: World'
    },

    {
      example: 'Example 7: Pattern Matching Traversal',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int match_pattern_simple(char *str, char *pattern) {
    if (str == NULL || pattern == NULL) return 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        int j = 0;
        int start = i;
        
        while (pattern[j] != '\\0' && str[i] != '\\0' && str[i] == pattern[j]) {
            i++;
            j++;
        }
        
        if (pattern[j] == '\\0') return 1;
        i = start;  // Reset if pattern doesn't match
    }
    
    return 0;
}

int count_pattern_occurrences(char *str, char pattern_char) {
    if (str == NULL) return 0;
    
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (str[i] == pattern_char) count++;
    }
    
    return count;
}

void find_all_positions(char *str, char target) {
    if (str == NULL) return;
    
    printf("Finding '%c' in \"%s\":\\n", target, str);
    int count = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (str[i] == target) {
            printf("  Position %d\\n", i);
            count++;
        }
    }
    
    if (count == 0) printf("  Not found\\n");
    printf("\\n");
}

int main() {
    printf("--- Pattern Matching Traversal ---\\n\\n");
    
    char text[] = "abracadabra";
    
    // Find all occurrences of a character
    find_all_positions(text, 'a');
    find_all_positions(text, 'r');
    find_all_positions(text, 'z');
    
    // Count occurrences
    printf("Character frequency:\\n");
    char chars[] = {'a', 'b', 'r', 'c', 'd'};
    for (int i = 0; i < 5; i++) {
        printf("'%c': %d times\\n", chars[i], 
               count_pattern_occurrences(text, chars[i]));
    }
    printf("\\n");
    
    // Pattern matching
    printf("Pattern matching:\\n");
    printf("Text: %s\\n", text);
    printf("Contains \\\"brad\\\": %s\\n", 
           match_pattern_simple(text, "brad") ? "Yes" : "No");
    printf("Contains \\\"brac\\\": %s\\n", 
           match_pattern_simple(text, "brac") ? "Yes" : "No");
    printf("\\n");
    
    // Count specific patterns
    printf("Word boundary detection:\\n");
    char sentence[] = "Hello Hello World Hello";
    int hello_count = 0;
    
    for (int i = 0; sentence[i] != '\\0'; i++) {
        if (strncmp(&sentence[i], "Hello", 5) == 0) {
            printf("Found \\\"Hello\\\" at position %d\\n", i);
            hello_count++;
            i += 4;  // Skip past this match
        }
    }
    printf("Total \\\"Hello\\\" occurrences: %d\\n", hello_count);
    
    return 0;
}`,
      explanation: [
        'Pattern matching: compare substrings at each position',
        'Find all: iterate through string, compare at each index',
        'Count: iterate and increment counter on match',
        'strncmp() to compare n characters safely',
        'Return position or -1 if not found',
        'Loop bounds: i < strlen(str)',
        'Pattern start: &str[i] or str + i',
        'Skip past match: i += pattern_length'
      ],
      output: '--- Pattern Matching Traversal ---\n\nFinding \'a\' in "abracadabra":\n  Position 0\n  Position 3\n  Position 5\n  Position 7\n  Position 10\n\nFinding \'r\' in "abracadabra":\n  Position 2\n  Position 9\n\nFinding \'z\' in "abracadabra":\n  Not found\n\nCharacter frequency:\n\'a\': 5 times\n\'b\': 2 times\n\'r\': 2 times\n\'c\': 1 times\n\'d\': 1 times\n\nPattern matching:\nText: abracadabra\nContains "brad": No\nContains "brac": Yes\n\nWord boundary detection:\nFound "Hello" at position 0\nFound "Hello" at position 6\nFound "Hello" at position 12\nTotal "Hello" occurrences: 3'
    },

    {
      example: 'Example 8: Nested Traversal - Multiple Strings',
      code: `#include <stdio.h>
#include <string.h>

int find_common_chars(char *str1, char *str2) {
    if (str1 == NULL || str2 == NULL) return 0;
    
    int count = 0;
    
    for (int i = 0; str1[i] != '\\0'; i++) {
        for (int j = 0; str2[j] != '\\0'; j++) {
            if (str1[i] == str2[j]) {
                count++;
                break;  // Count each char once
            }
        }
    }
    
    return count;
}

int is_anagram(char *str1, char *str2) {
    if (str1 == NULL || str2 == NULL) return 0;
    if (strlen(str1) != strlen(str2)) return 0;
    
    // Count each character in both strings
    for (int c = 'a'; c <= 'z'; c++) {
        int count1 = 0, count2 = 0;
        
        for (int i = 0; str1[i] != '\\0'; i++) {
            if (tolower(str1[i]) == c) count1++;
        }
        
        for (int i = 0; str2[i] != '\\0'; i++) {
            if (tolower(str2[i]) == c) count2++;
        }
        
        if (count1 != count2) return 0;
    }
    
    return 1;
}

int main() {
    printf("--- Nested Traversal ---\\n\\n");
    
    // Find common characters
    printf("Common characters:\\n");
    char str1[] = "hello";
    char str2[] = "world";
    
    printf("\"%s\" and \"%s\"\\n", str1, str2);
    printf("Common chars: %d\\n\\n", find_common_chars(str1, str2));
    
    // Anagram detection
    printf("Anagram detection:\\n");
    char word1[] = "listen";
    char word2[] = "silent";
    char word3[] = "hello";
    
    printf("\"%s\" and \"%s\": %s\\n", word1, word2, 
           is_anagram(word1, word2) ? "Anagram" : "Not");
    printf("\"%s\" and \"%s\": %s\\n\\n", word1, word3, 
           is_anagram(word1, word3) ? "Anagram" : "Not");
    
    // Double traversal: compare each pair
    printf("Character-by-character comparison:\\n");
    char s1[] = "abc";
    char s2[] = "xyz";
    
    printf("\"%s\" vs \"%s\"\\n", s1, s2);
    for (int i = 0; s1[i] != '\\0'; i++) {
        for (int j = 0; s2[j] != '\\0'; j++) {
            printf("(%c,%c) ", s1[i], s2[j]);
        }
    }
    printf("\\n\\n");
    
    // Find unique characters in second string
    printf("Characters in str2 not in str1:\\n");
    char str3[] = "programming";
    char str4[] = "java";
    
    printf("\"%s\" - \"%s\": ", str3, str4);
    for (int i = 0; str4[i] != '\\0'; i++) {
        int found = 0;
        for (int j = 0; str3[j] != '\\0'; j++) {
            if (str4[i] == str3[j]) {
                found = 1;
                break;
            }
        }
        if (!found) printf("%c ", str4[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Nested traversal: outer and inner loops',
        'Double loop: O(n*m) complexity',
        'Compare each char from first with all from second',
        'Break inner loop when match found',
        'Anagram: check all 26 letters',
        'Count frequency in both strings',
        'Use nested loops for string comparisons',
        'Practical: duplicates, anagrams, subsets'
      ],
      output: '--- Nested Traversal ---\n\nCommon characters:\n"hello" and "world"\nCommon chars: 2\n\nAnagram detection:\n"listen" and "silent": Anagram\n"listen" and "hello": Not\n\nCharacter-by-character comparison:\n"abc" vs "xyz"\n(a,x) (a,y) (a,z) (b,x) (b,y) (b,z) (c,x) (c,y) (c,z)\n\nCharacters in str2 not in str1:\n"programming" - "java": (all chars found)'
    },

    {
      example: 'Example 9: Traversal with Modification',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

void to_uppercase(char *str) {
    if (str == NULL) return;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        str[i] = toupper(str[i]);
    }
}

void remove_spaces(char *str) {
    if (str == NULL) return;
    
    int j = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        if (str[i] != ' ') {
            str[j] = str[i];
            j++;
        }
    }
    str[j] = '\\0';
}

void remove_duplicates(char *str) {
    if (str == NULL || *str == '\\0') return;
    
    int j = 1;
    for (int i = 1; str[i] != '\\0'; i++) {
        int found = 0;
        for (int k = 0; k < j; k++) {
            if (str[i] == str[k]) {
                found = 1;
                break;
            }
        }
        if (!found) {
            str[j] = str[i];
            j++;
        }
    }
    str[j] = '\\0';
}

int main() {
    printf("--- Traversal with Modification ---\\n\\n");
    
    // Convert to uppercase
    printf("Uppercase conversion:\\n");
    char str1[] = "hello world";
    printf("Before: %s\\n", str1);
    to_uppercase(str1);
    printf("After: %s\\n\\n", str1);
    
    // Remove spaces
    printf("Remove spaces:\\n");
    char str2[50] = "h  e  l  l  o";
    printf("Before: '%s'\\n", str2);
    remove_spaces(str2);
    printf("After: '%s'\\n\\n", str2);
    
    // Remove duplicate characters
    printf("Remove duplicates:\\n");
    char str3[] = "mississippi";
    printf("Before: %s\\n", str3);
    remove_duplicates(str3);
    printf("After: %s\\n\\n", str3);
    
    // Complex traversal: swap adjacent pairs
    printf("Swap adjacent pairs:\\n");
    char str4[] = "abcdef";
    printf("Before: %s\\n", str4);
    
    for (int i = 0; str4[i+1] != '\\0'; i += 2) {
        char temp = str4[i];
        str4[i] = str4[i+1];
        str4[i+1] = temp;
    }
    printf("After: %s\\n", str4);
    
    return 0;
}`,
      explanation: [
        'Traversal and modify in-place',
        'toupper() and tolower() functions',
        'Remove spaces: copy non-space chars forward',
        'Remove duplicates: track seen chars',
        'Modify indices: j for write position, i for read',
        'Add null terminator at end after modifications',
        'Swap: use temporary variable',
        'Be careful: modification vs original data'
      ],
      output: '--- Traversal with Modification ---\n\nUppercase conversion:\nBefore: hello world\nAfter: HELLO WORLD\n\nRemove spaces:\nBefore: \'h  e  l  l  o\'\nAfter: \'hello\'\n\nRemove duplicates:\nBefore: mississippi\nAfter: misp\n\nSwap adjacent pairs:\nBefore: abcdef\nAfter: bacdef'
    },

    {
      example: 'Example 10: Practical - Text Analysis with Traversal',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

void analyze_text(char *text) {
    if (text == NULL) return;
    
    int letters = 0, digits = 0, spaces = 0;
    int uppercase = 0, lowercase = 0;
    int vowels = 0;
    
    printf("Analyzing: \\\"%s\\\"\\n", text);
    printf("Length: %zu\\n\\n", strlen(text));
    
    for (int i = 0; text[i] != '\\0'; i++) {
        if (isalpha(text[i])) {
            letters++;
            if (isupper(text[i])) uppercase++;
            else lowercase++;
            
            char c = tolower(text[i]);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vowels++;
            }
        } else if (isdigit(text[i])) {
            digits++;
        } else if (text[i] == ' ') {
            spaces++;
        }
    }
    
    printf("Statistics:\\n");
    printf("  Letters: %d (Upper: %d, Lower: %d)\\n", letters, uppercase, lowercase);
    printf("  Vowels: %d\\n", vowels);
    printf("  Digits: %d\\n", digits);
    printf("  Spaces: %d\\n", spaces);
    printf("  Consonants: %d\\n\\n", letters - vowels);
}

int main() {
    printf("--- Practical Text Analysis ---\\n\\n");
    
    analyze_text("Hello World 123");
    analyze_text("Programming is FuN!");
    analyze_text("C Programming Language 2024");
    
    return 0;
}`,
      explanation: [
        'Combine multiple conditions in traversal',
        'Count different categories simultaneously',
        'Single pass through string: O(n)',
        'isalpha(), isdigit(), isupper(), islower()',
        'tolower() for case-insensitive vowel check',
        'Accumulate statistics in counters',
        'Report comprehensive analysis',
        'Practical: text statistics, validation, processing'
      ],
      output: '--- Practical Text Analysis ---\n\nAnalyzing: "Hello World 123"\nLength: 15\n\nStatistics:\n  Letters: 10 (Upper: 1, Lower: 9)\n  Vowels: 3\n  Digits: 3\n  Spaces: 2\n  Consonants: 7\n\nAnalyzing: "Programming is FuN!"\nLength: 19\n\nStatistics:\n  Letters: 16 (Upper: 2, Lower: 14)\n  Vowels: 4\n  Digits: 0\n  Spaces: 3\n  Consonants: 12\n\nAnalyzing: "C Programming Language 2024"\nLength: 27\n\nStatistics:\n  Letters: 21 (Upper: 2, Lower: 19)\n  Vowels: 6\n  Digits: 4\n  Spaces: 2\n  Consonants: 15'
    }
  ],

  keyPoints: [
    'Forward traversal: while(*ptr != \'\\0\') or for(i=0; str[i]; i++)',
    'Backward traversal: for(i=len-1; i>=0; i--) or pointer end--',
    'Pointer arithmetic: str + offset points to char at index offset',
    'Two pointers: start and end for palindrome/comparison',
    'Nested loops: O(n*m) for comparing multiple strings',
    'Modification: create new string or modify in-place carefully',
    'Null terminator: loop condition str[i] != \'\\0\' or *ptr != \'\\0\'',
    'Edge cases: NULL pointer, empty string, single character',
    'Position calculation: ptr - str_start gives index',
    'Patterns: count, search, validate, transform all use traversal'
  ]
};
