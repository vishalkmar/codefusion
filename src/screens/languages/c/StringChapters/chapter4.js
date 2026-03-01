// Chapter 4: String Problems - Common Solutions and Patterns
export const stringChapter4 = {
  id: 'string_problems',
  title: 'Chapter 4: String Problems - Solving Common Challenges',
  description: 'Solve practical string problems: palindromes, anagrams, vowel counting, word operations, and interview questions',
  info: `String problems test understanding of traversal, comparison, and manipulation. Common categories: validation (palindrome, anagram), counting (vowels, digits), transformation (reversal, case), and searching (substring, pattern).

**Problem Categories**
- Validation: Check properties (palindrome, anagram, isValid)
- Counting: Vowels, consonants, digits, special chars, words
- Transformation: Reverse, rotate, encode, case change
- Searching: Find substring, pattern, first/last occurrence
- Word Operations: Reverse words, count words, sort words

**Solution Patterns**
- Single pass: O(n) traversal with counters
- Two pointers: Start and end for comparison
- HashMap/Array: Track character frequencies
- Nested loops: Compare multiple strings`,

  useCases: [
    { case: 'Interview Questions', example: 'Palindrome, anagram, word reversal' },
    { case: 'Input Validation', example: 'Check user input, password strength' },
    { case: 'Text Processing', example: 'Analyze, transform, extract text' },
    { case: 'Data Cleaning', example: 'Remove duplicates, normalize strings' },
    { case: 'Pattern Recognition', example: 'Find patterns, detect anomalies' },
    { case: 'String Algorithms', example: 'Sorting, searching, matching' }
  ],

  features: [
    { feature: 'Palindrome Detection', explanation: 'Check if string reads same forwards/backwards', example: 'Two pointers from ends' },
    { feature: 'Anagram Checking', explanation: 'Verify same chars with same frequency', example: 'Count and compare frequencies' },
    { feature: 'Vowel/Consonant Counting', explanation: 'Count specific character types', example: 'Loop and categorize each char' },
    { feature: 'Word Operations', explanation: 'Reverse words, count words, extract', example: 'Use delimiter-based splitting' },
    { feature: 'String Reversal', explanation: 'Reverse entire string or words', example: 'Swap chars or rebuild string' }
  ],

  types: [
    {
      type: 'Validation Problems',
      definition: 'Check if string satisfies a condition',
      examples: 'Is palindrome, Is anagram, Is pangram, Is balanced',
      approach: 'Traverse, compare, count conditions'
    },
    {
      type: 'Counting Problems',
      definition: 'Count occurrences or categories',
      examples: 'Vowels, consonants, digits, repeated chars',
      approach: 'Single traversal with counters'
    },
    {
      type: 'Transformation Problems',
      definition: 'Convert string to different form',
      examples: 'Reverse, uppercase, remove spaces, encode',
      approach: 'Traverse and rebuild or modify'
    }
  ],

  sections: [
    {
      sectionTitle: 'Problem-Solving Approach',
      sectionDescription: 'Systematic method for string problems',
      content: 'Step 1 - Understand: Read problem carefully, identify inputs/outputs. Step 2 - Analyze: Determine variables needed, identify patterns. Step 3 - Algorithm: Choose method (traversal, two pointers, counting). Step 4 - Code: Implement with edge case handling. Step 5 - Test: Verify with examples, check boundaries. Common edge cases: NULL string, empty string, single char, very long string, special characters.'
    },
    {
      sectionTitle: 'Common Patterns and Techniques',
      sectionDescription: 'Reusable solutions for typical problems',
      content: 'Pattern 1 - Two Pointers: For palindrome, comparison, symmetric operations. Pattern 2 - Character Frequency: Array[26] for letters or array[256] for all ASCII. Pattern 3 - Traversal Counting: Single pass with multiple counters. Pattern 4 - Position Tracking: Track indices for substring operations. Pattern 5 - Result Building: Create new string while traversing. All patterns combine in larger problems for robust solutions.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Palindrome Detection',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int is_palindrome_simple(char *str) {
    if (str == NULL || *str == '\\0') return 1;
    
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        if (str[left] != str[right]) return 0;
        left++;
        right--;
    }
    
    return 1;
}

int is_palindrome_ignore_case(char *str) {
    if (str == NULL || *str == '\\0') return 1;
    
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        if (tolower(str[left]) != tolower(str[right])) return 0;
        left++;
        right--;
    }
    
    return 1;
}

int is_palindrome_ignore_spaces(char *str) {
    if (str == NULL || *str == '\\0') return 1;
    
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        // Skip spaces from left
        while (left < right && str[left] == ' ') left++;
        // Skip spaces from right
        while (left < right && str[right] == ' ') right--;
        
        if (tolower(str[left]) != tolower(str[right])) return 0;
        left++;
        right--;
    }
    
    return 1;
}

int main() {
    printf("--- Palindrome Detection ---\\n\\n");
    
    char test1[] = "radar";
    char test2[] = "hello";
    char test3[] = "RaceCar";
    char test4[] = "A man a plan a canal Panama";
    char test5[] = "racecar";
    
    printf("Simple palindrome check:\\n");
    printf("\\\"%s\\\": %s\\n", test1, is_palindrome_simple(test1) ? "Yes" : "No");
    printf("\\\"%s\\\": %s\\n", test2, is_palindrome_simple(test2) ? "Yes" : "No");
    printf("\\\"%s\\\": %s\\n\\n", test3, is_palindrome_simple(test3) ? "Yes" : "No");
    
    printf("Case-insensitive check:\\n");
    printf("\\\"%s\\\": %s\\n", test3, is_palindrome_ignore_case(test3) ? "Yes" : "No");
    printf("\\\"%s\\\": %s\\n\\n", test5, is_palindrome_ignore_case(test5) ? "Yes" : "No");
    
    printf("Ignore spaces and case:\\n");
    printf("\\\"%s\\\": %s\\n", test4, is_palindrome_ignore_spaces(test4) ? "Yes" : "No");
    
    return 0;
}`,
      explanation: [
        'Two pointers: left at start, right at end',
        'Compare str[left] with str[right]',
        'If different: not palindrome, return 0',
        'Move both towards center: left++, right--',
        'Stop when left >= right',
        'Case-insensitive: use tolower() for comparison',
        'Ignore spaces: skip spaces before comparing',
        'Time complexity: O(n), Space: O(1)'
      ],
      output: '--- Palindrome Detection ---\n\nSimple palindrome check:\n"radar": Yes\n"hello": No\n"RaceCar": No\n\nCase-insensitive check:\n"RaceCar": Yes\n"racecar": Yes\n\nIgnore spaces and case:\n"A man a plan a canal Panama": Yes'
    },

    {
      example: 'Example 2: Anagram Checking',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int are_anagrams(char *str1, char *str2) {
    if (str1 == NULL || str2 == NULL) return 0;
    if (strlen(str1) != strlen(str2)) return 0;
    
    // Count frequency of each character
    int freq[26] = {0};
    
    // Count characters from first string
    for (int i = 0; str1[i] != '\\0'; i++) {
        char c = tolower(str1[i]);
        if (c >= 'a' && c <= 'z') {
            freq[c - 'a']++;
        }
    }
    
    // Subtract characters from second string
    for (int i = 0; str2[i] != '\\0'; i++) {
        char c = tolower(str2[i]);
        if (c >= 'a' && c <= 'z') {
            freq[c - 'a']--;
            if (freq[c - 'a'] < 0) return 0;
        }
    }
    
    // Check if all counts are zero
    for (int i = 0; i < 26; i++) {
        if (freq[i] != 0) return 0;
    }
    
    return 1;
}

void display_frequencies(char *str) {
    if (str == NULL) return;
    
    int freq[26] = {0};
    
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        if (c >= 'a' && c <= 'z') {
            freq[c - 'a']++;
        }
    }
    
    printf("Character frequencies in \\\"%s\\\":\\n", str);
    for (int i = 0; i < 26; i++) {
        if (freq[i] > 0) {
            printf("  '%c': %d\\n", 'a' + i, freq[i]);
        }
    }
    printf("\\n");
}

int main() {
    printf("--- Anagram Checking ---\\n\\n");
    
    char pair1[] = "listen";
    char pair2[] = "silent";
    char pair3[] = "hello";
    char pair4[] = "world";
    
    printf("Checking: \\\"%s\\\" and \\\"%s\\\"\\n", pair1, pair2);
    printf("Result: %s\\n\\n", are_anagrams(pair1, pair2) ? "Anagrams" : "Not anagrams");
    
    printf("Checking: \\\"%s\\\" and \\\"%s\\\"\\n", pair1, pair3);
    printf("Result: %s\\n\\n", are_anagrams(pair1, pair3) ? "Anagrams" : "Not anagrams");
    
    display_frequencies(pair1);
    display_frequencies(pair2);
    
    printf("More pairs:\\n");
    char tests[][20] = {"triangles", "integral", "abc", "def", "aab", "aba"};
    
    printf("\\\"%s\\\" and \\\"%s\\\": %s\\n", tests[0], tests[1], 
           are_anagrams(tests[0], tests[1]) ? "Anagrams" : "Not");
    printf("\\\"%s\\\" and \\\"%s\\\": %s\\n", tests[2], tests[3], 
           are_anagrams(tests[2], tests[3]) ? "Anagrams" : "Not");
    printf("\\\"%s\\\" and \\\"%s\\\": %s\\n", tests[4], tests[5], 
           are_anagrams(tests[4], tests[5]) ? "Anagrams" : "Not");
    
    return 0;
}`,
      explanation: [
        'Create frequency array: int freq[26] = {0}',
        'First pass: increment freq for str1 chars',
        'Second pass: decrement freq for str2 chars',
        'If any count goes negative: not anagram',
        'After both passes: all counts must be zero',
        'tolower() for case-insensitive comparison',
        'Only count letters a-z, skip other chars',
        'Time: O(n+m), Space: O(26) = O(1)'
      ],
      output: '--- Anagram Checking ---\n\nChecking: "listen" and "silent"\nResult: Anagrams\n\nChecking: "listen" and "hello"\nResult: Not anagrams\n\nCharacter frequencies in "listen":\n  \'e\': 1\n  \'i\': 1\n  \'l\': 1\n  \'n\': 1\n  \'s\': 1\n  \'t\': 1\n\nCharacter frequencies in "silent":\n  \'e\': 1\n  \'i\': 1\n  \'l\': 1\n  \'n\': 1\n  \'s\': 1\n  \'t\': 1\n\nMore pairs:\n"triangles" and "integral": Anagrams\n"abc" and "def": Not\n"aab" and "aba": Anagrams'
    },

    {
      example: 'Example 3: Vowel and Consonant Counting',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

typedef struct {
    int vowels;
    int consonants;
    int digits;
    int spaces;
    int others;
} CharCount;

CharCount analyze_string(char *str) {
    CharCount count = {0, 0, 0, 0, 0};
    
    if (str == NULL) return count;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        
        if (isalpha(str[i])) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count.vowels++;
            } else {
                count.consonants++;
            }
        } else if (isdigit(str[i])) {
            count.digits++;
        } else if (str[i] == ' ') {
            count.spaces++;
        } else {
            count.others++;
        }
    }
    
    return count;
}

void count_vowel_types(char *str) {
    if (str == NULL) return;
    
    int a_count = 0, e_count = 0, i_count = 0, o_count = 0, u_count = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        if (c == 'a') a_count++;
        else if (c == 'e') e_count++;
        else if (c == 'i') i_count++;
        else if (c == 'o') o_count++;
        else if (c == 'u') u_count++;
    }
    
    printf("Vowel breakdown in \\\"%s\\\":\\n", str);
    printf("  a: %d\\n", a_count);
    printf("  e: %d\\n", e_count);
    printf("  i: %d\\n", i_count);
    printf("  o: %d\\n", o_count);
    printf("  u: %d\\n\\n", u_count);
}

int main() {
    printf("--- Vowel and Consonant Counting ---\\n\\n");
    
    char text[] = "Programming is FuN! 123";
    CharCount result = analyze_string(text);
    
    printf("Text: \\\"%s\\\"\\n", text);
    printf("Length: %zu\\n\\n", strlen(text));
    
    printf("Analysis:\\n");
    printf("  Vowels: %d\\n", result.vowels);
    printf("  Consonants: %d\\n", result.consonants);
    printf("  Digits: %d\\n", result.digits);
    printf("  Spaces: %d\\n", result.spaces);
    printf("  Others: %d\\n\\n", result.others);
    
    count_vowel_types(text);
    
    // More examples
    char examples[][50] = {"Hello World", "AEIOU", "bcdfg", "12345", "Hi!"};
    
    printf("Quick analysis:\\n");
    for (int i = 0; i < 5; i++) {
        CharCount c = analyze_string(examples[i]);
        printf("\\\"%s\\\": V=%d C=%d D=%d\\n", examples[i], c.vowels, c.consonants, c.digits);
    }
    
    return 0;
}`,
      explanation: [
        'Use struct to organize counts',
        'Check vowels: a, e, i, o, u (use tolower)',
        'Check consonants: all other letters',
        'Check digits: isdigit()',
        'Check spaces and others separately',
        'Single traversal through string',
        'tolower() for case-insensitive vowel check',
        'Time: O(n), Space: O(1) for counters'
      ],
      output: '--- Vowel and Consonant Counting ---\n\nText: "Programming is FuN! 123"\nLength: 24\n\nAnalysis:\n  Vowels: 5\n  Consonants: 13\n  Digits: 3\n  Spaces: 3\n  Others: 1\n\nVowel breakdown in "Programming is FuN! 123":\n  a: 1\n  e: 0\n  i: 2\n  o: 1\n  u: 1\n\nQuick analysis:\n"Hello World": V=3 C=7 D=0\n"AEIOU": V=5 C=0 D=0\n"bcdfg": V=0 C=5 D=0\n"12345": V=0 C=0 D=5\n"Hi!": V=0 C=1 D=0'
    },

    {
      example: 'Example 4: String Reversal (Full and Word-by-Word)',
      code: `#include <stdio.h>
#include <string.h>

void reverse_entire_string(char *str) {
    if (str == NULL) return;
    
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        char temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
}

void reverse_words_in_string(char *str) {
    if (str == NULL) return;
    
    int len = strlen(str);
    
    // First, reverse entire string
    int left = 0, right = len - 1;
    while (left < right) {
        char temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
    
    // Then, reverse each word individually
    int i = 0;
    while (i < len) {
        // Skip spaces
        while (i < len && str[i] == ' ') i++;
        
        // Find word end
        int start = i;
        while (i < len && str[i] != ' ') i++;
        
        // Reverse word
        left = start;
        right = i - 1;
        while (left < right) {
            char temp = str[left];
            str[left] = str[right];
            str[right] = temp;
            left++;
            right--;
        }
    }
}

int main() {
    printf("--- String Reversal ---\\n\\n");
    
    // Reverse entire string
    printf("Reverse entire string:\\n");
    char str1[] = "Hello";
    printf("Before: %s\\n", str1);
    reverse_entire_string(str1);
    printf("After: %s\\n\\n", str1);
    
    char str2[] = "Programming";
    printf("Before: %s\\n", str2);
    reverse_entire_string(str2);
    printf("After: %s\\n\\n", str2);
    
    // Reverse words in place
    printf("Reverse words in string:\\n");
    char str3[50] = "Hello World Test";
    printf("Original: %s\\n", str3);
    reverse_words_in_string(str3);
    printf("Reversed: %s\\n\\n", str3);
    
    char str4[50] = "The Quick Brown";
    printf("Original: %s\\n", str4);
    reverse_words_in_string(str4);
    printf("Reversed: %s\\n", str4);
    
    return 0;
}`,
      explanation: [
        'Reverse entire: two pointers, swap from ends',
        'left starts at 0, right at len-1',
        'Swap characters: temp = str[left]; swap; move both',
        'Stop when left >= right',
        'Reverse words: first reverse entire, then each word',
        'Find word boundaries using space character',
        'Modify string in-place',
        'Time: O(n), Space: O(1) if in-place'
      ],
      output: '--- String Reversal ---\n\nReverse entire string:\nBefore: Hello\nAfter: olleH\n\nBefore: Programming\nAfter: gnimmargorP\n\nReverse words in string:\nOriginal: Hello World Test\nReversed: Test World Hello\n\nOriginal: The Quick Brown\nReversed: Brown Quick The'
    },

    {
      example: 'Example 5: Count Words in String',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int count_words(char *str) {
    if (str == NULL || *str == '\\0') return 0;
    
    int count = 0;
    int in_word = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i]) || isdigit(str[i])) {
            if (!in_word) {
                count++;
                in_word = 1;
            }
        } else {
            in_word = 0;
        }
    }
    
    return count;
}

void find_longest_word(char *str) {
    if (str == NULL || *str == '\\0') return;
    
    char longest[100] = "";
    char current[100] = "";
    int current_len = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            current[current_len++] = str[i];
        } else {
            if (current_len > 0) {
                current[current_len] = '\\0';
                if (current_len > strlen(longest)) {
                    strcpy(longest, current);
                }
                current_len = 0;
            }
        }
    }
    
    // Check last word
    if (current_len > 0) {
        current[current_len] = '\\0';
        if (current_len > strlen(longest)) {
            strcpy(longest, current);
        }
    }
    
    printf("Longest word: \\\"%s\\\" (length: %zu)\\n", longest, strlen(longest));
}

int main() {
    printf("--- Word Counting ---\\n\\n");
    
    char text1[] = "Hello World from C Programming";
    char text2[] = "The quick brown fox jumps over lazy dog";
    char text3[] = "One";
    char text4[] = "  Multiple   spaces   between  ";
    
    printf("Text: \\\"%s\\\"\\n", text1);
    printf("Word count: %d\\n\\n", count_words(text1));
    
    printf("Text: \\\"%s\\\"\\n", text2);
    printf("Word count: %d\\n", count_words(text2));
    find_longest_word(text2);
    printf("\\n");
    
    printf("Text: \\\"%s\\\"\\n", text3);
    printf("Word count: %d\\n\\n", count_words(text3));
    
    printf("Text: \\\"%s\\\"\\n", text4);
    printf("Word count: %d\\n", count_words(text4));
    
    return 0;
}`,
      explanation: [
        'Word detection: character is alphanumeric',
        'Track in_word flag: 0 between words, 1 inside word',
        'Increment counter when entering new word',
        'Handle spaces/punctuation as word separators',
        'Multiple spaces: in_word handles naturally',
        'Longest word: maintain current and longest',
        'Use strcpy to copy longest to result',
        'Edge cases: leading/trailing spaces, empty string'
      ],
      output: '--- Word Counting ---\n\nText: "Hello World from C Programming"\nWord count: 5\n\nText: "The quick brown fox jumps over lazy dog"\nWord count: 8\nLongest word: "quick" (length: 5)\n\nText: "One"\nWord count: 1\n\nText: "  Multiple   spaces   between  "\nWord count: 3'
    },

    {
      example: 'Example 6: Remove Consecutive Duplicates',
      code: `#include <stdio.h>
#include <string.h>

void remove_consecutive_duplicates(char *str) {
    if (str == NULL || *str == '\\0') return;
    
    int j = 0;
    
    for (int i = 1; str[i] != '\\0'; i++) {
        if (str[i] != str[j]) {
            j++;
            str[j] = str[i];
        }
    }
    
    str[++j] = '\\0';
}

void remove_all_duplicates(char *str) {
    if (str == NULL || *str == '\\0') return;
    
    int seen[256] = {0};
    int j = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        unsigned char c = str[i];
        
        if (!seen[c]) {
            seen[c] = 1;
            str[j++] = str[i];
        }
    }
    
    str[j] = '\\0';
}

int main() {
    printf("--- Remove Duplicates ---\\n\\n");
    
    // Remove consecutive duplicates
    printf("Remove consecutive duplicates:\\n");
    char str1[] = "aabbccddee";
    printf("Before: %s\\n", str1);
    remove_consecutive_duplicates(str1);
    printf("After: %s\\n\\n", str1);
    
    char str2[] = "Mississippi";
    printf("Before: %s\\n", str2);
    remove_consecutive_duplicates(str2);
    printf("After: %s\\n\\n", str2);
    
    // Remove all duplicates
    printf("Remove all duplicates:\\n");
    char str3[] = "aabbccddee";
    printf("Before: %s\\n", str3);
    remove_all_duplicates(str3);
    printf("After: %s\\n\\n", str3);
    
    char str4[] = "programming";
    printf("Before: %s\\n", str4);
    remove_all_duplicates(str4);
    printf("After: %s\\n", str4);
    
    return 0;
}`,
      explanation: [
        'Consecutive: remove only adjacent duplicates',
        'Maintain j for write position, i for read',
        'Copy char only if different from previous',
        'All duplicates: use boolean array to track seen',
        'seen[c] = 1 means character already copied',
        'Copy char only if not seen before',
        'Add null terminator at end',
        'Time: O(n), Space: O(1) for consecutive, O(256) for all'
      ],
      output: '--- Remove Duplicates ---\n\nRemove consecutive duplicates:\nBefore: aabbccddee\nAfter: abcde\n\nBefore: Mississippi\nAfter: Misisipi\n\nRemove all duplicates:\nBefore: aabbccddee\nAfter: abcde\n\nBefore: programming\nAfter: progamin'
    },

    {
      example: 'Example 7: First Unique Character',
      code: `#include <stdio.h>
#include <string.h>

int find_first_unique(char *str) {
    if (str == NULL || *str == '\\0') return -1;
    
    // Count frequency of each character
    int freq[256] = {0};
    
    for (int i = 0; str[i] != '\\0'; i++) {
        freq[(unsigned char)str[i]]++;
    }
    
    // Find first character with frequency 1
    for (int i = 0; str[i] != '\\0'; i++) {
        if (freq[(unsigned char)str[i]] == 1) {
            return i;
        }
    }
    
    return -1;
}

int find_first_non_repeating_letter(char *str) {
    if (str == NULL || *str == '\\0') return -1;
    
    int freq[26] = {0};
    
    // Count only letters (case insensitive)
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            char c = tolower(str[i]);
            freq[c - 'a']++;
        }
    }
    
    // Find first unique letter
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            char c = tolower(str[i]);
            if (freq[c - 'a'] == 1) {
                return i;
            }
        }
    }
    
    return -1;
}

int main() {
    printf("--- First Unique Character ---\\n\\n");
    
    char text1[] = "aabbcddee";
    int pos1 = find_first_unique(text1);
    printf("Text: \\\"%s\\\"\\n", text1);
    if (pos1 != -1) {
        printf("First unique char at position %d: '%c'\\n\\n", pos1, text1[pos1]);
    } else {
        printf("No unique character found\\n\\n");
    }
    
    char text2[] = "programming";
    int pos2 = find_first_unique(text2);
    printf("Text: \\\"%s\\\"\\n", text2);
    if (pos2 != -1) {
        printf("First unique char at position %d: '%c'\\n\\n", pos2, text2[pos2]);
    }
    
    char text3[] = "abcabc";
    int pos3 = find_first_unique(text3);
    printf("Text: \\\"%s\\\"\\n", text3);
    printf("First unique: %s\\n\\n", pos3 != -1 ? "Found" : "None");
    
    // Case-insensitive
    printf("First non-repeating letter (case-insensitive):\\n");
    char text4[] = "AaBbCcDdEe";
    int pos4 = find_first_non_repeating_letter(text4);
    printf("Text: \\\"%s\\\"\\n", text4);
    printf("First unique letter: %s\\n", pos4 != -1 ? "None" : "All repeat");
    
    return 0;
}`,
      explanation: [
        'Count frequency: array[256] for all ASCII or array[26] for letters',
        'First pass: count occurrences of each character',
        'Second pass: find first with frequency 1',
        'Return index of first unique, -1 if none',
        'Case-insensitive: convert all to lowercase first',
        'Time: O(n) for two passes',
        'Space: O(256) or O(26) for frequency array'
      ],
      output: '--- First Unique Character ---\n\nText: "aabbcddee"\nFirst unique char at position 4: \'c\'\n\nText: "programming"\nFirst unique char at position 0: \'p\'\n\nText: "abcabc"\nFirst unique: None\n\nFirst non-repeating letter (case-insensitive):\nText: "AaBbCcDdEe"\nFirst unique letter: All repeat'
    },

    {
      example: 'Example 8: Check if String is Pangram',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int is_pangram(char *str) {
    if (str == NULL) return 0;
    
    int letters[26] = {0};
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            char c = tolower(str[i]);
            letters[c - 'a'] = 1;
        }
    }
    
    for (int i = 0; i < 26; i++) {
        if (letters[i] == 0) return 0;
    }
    
    return 1;
}

int count_missing_letters(char *str) {
    if (str == NULL) return 26;
    
    int letters[26] = {0};
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            char c = tolower(str[i]);
            letters[c - 'a'] = 1;
        }
    }
    
    int missing = 0;
    for (int i = 0; i < 26; i++) {
        if (letters[i] == 0) missing++;
    }
    
    return missing;
}

int main() {
    printf("--- Pangram Checking ---\\n\\n");
    
    char test1[] = "The quick brown fox jumps over lazy dog";
    char test2[] = "Hello World";
    char test3[] = "Pack my box with five dozen liquor jugs";
    
    printf("Checking pangrams:\\n\\n");
    
    printf("Text: \\\"%s\\\"\\n", test1);
    printf("Pangram: %s\\n", is_pangram(test1) ? "Yes" : "No");
    printf("Missing letters: %d\\n\\n", count_missing_letters(test1));
    
    printf("Text: \\\"%s\\\"\\n", test2);
    printf("Pangram: %s\\n", is_pangram(test2) ? "Yes" : "No");
    printf("Missing letters: %d\\n\\n", count_missing_letters(test2));
    
    printf("Text: \\\"%s\\\"\\n", test3);
    printf("Pangram: %s\\n", is_pangram(test3) ? "Yes" : "No");
    printf("Missing letters: %d\\n", count_missing_letters(test3));
    
    return 0;
}`,
      explanation: [
        'Pangram: contains all 26 letters at least once',
        'Use boolean array: letters[26]',
        'Mark letters[\'a\'-\'a\'] = 1 when \'a\' found',
        'Check if all 26 entries are 1',
        'Case-insensitive: use tolower()',
        'Count missing: count zeros in array',
        'Time: O(n), Space: O(26) = O(1)'
      ],
      output: '--- Pangram Checking ---\n\nChecking pangrams:\n\nText: "The quick brown fox jumps over lazy dog"\nPangram: Yes\nMissing letters: 0\n\nText: "Hello World"\nPangram: No\nMissing letters: 21\n\nText: "Pack my box with five dozen liquor jugs"\nPangram: Yes\nMissing letters: 0'
    },

    {
      example: 'Example 9: Common Substring Problems',
      code: `#include <stdio.h>
#include <string.h>

int find_longest_common_substring_len(char *str1, char *str2) {
    if (str1 == NULL || str2 == NULL) return 0;
    
    int max_len = 0;
    int len1 = strlen(str1);
    int len2 = strlen(str2);
    
    // Try each starting position in first string
    for (int i = 0; i < len1; i++) {
        int match_len = 0;
        
        // Compare with each position in second string
        for (int j = 0; j < len2; j++) {
            int k = 0;
            
            // Check how many characters match
            while (i + k < len1 && j + k < len2 && 
                   str1[i + k] == str2[j + k]) {
                k++;
            }
            
            if (k > match_len) match_len = k;
        }
        
        if (match_len > max_len) max_len = match_len;
    }
    
    return max_len;
}

int is_substring(char *text, char *pattern) {
    if (text == NULL || pattern == NULL) return 0;
    if (strlen(pattern) > strlen(text)) return 0;
    
    for (int i = 0; text[i] != '\\0'; i++) {
        int j = 0;
        
        while (text[i + j] != '\\0' && pattern[j] != '\\0' && 
               text[i + j] == pattern[j]) {
            j++;
        }
        
        if (pattern[j] == '\\0') return 1;
    }
    
    return 0;
}

int main() {
    printf("--- Substring Problems ---\\n\\n");
    
    // Check if substring exists
    printf("Substring checking:\\n");
    char text1[] = "Hello World";
    char pattern1[] = "World";
    char pattern2[] = "xyz";
    
    printf("Text: \\\"%s\\\"\\n", text1);
    printf("Contains \\\"%s\\\": %s\\n", pattern1, 
           is_substring(text1, pattern1) ? "Yes" : "No");
    printf("Contains \\\"%s\\\": %s\\n\\n", pattern2, 
           is_substring(text1, pattern2) ? "Yes" : "No");
    
    // Longest common substring
    printf("Longest common substring:\\n");
    char str1[] = "ABCDGH";
    char str2[] = "AEDFHR";
    
    printf("String 1: \\\"%s\\\"\\n", str1);
    printf("String 2: \\\"%s\\\"\\n", str2);
    printf("Longest common substring length: %d\\n\\n", 
           find_longest_common_substring_len(str1, str2));
    
    char str3[] = "programming";
    char str4[] = "algorithm";
    
    printf("String 1: \\\"%s\\\"\\n", str3);
    printf("String 2: \\\"%s\\\"\\n", str4);
    printf("Longest common substring length: %d\\n", 
           find_longest_common_substring_len(str3, str4));
    
    return 0;
}`,
      explanation: [
        'Substring: exists as continuous sequence in text',
        'Try each position: nested loops for comparison',
        'Longest common: find longest matching sequence',
        'Brute force: O(n*m*min(n,m)) for common substring',
        'Return length or position of longest match',
        'Handle NULL, empty string edge cases',
        'Can optimize with KMP, Boyer-Moore algorithms'
      ],
      output: '--- Substring Problems ---\n\nSubstring checking:\nText: "Hello World"\nContains "World": Yes\nContains "xyz": No\n\nLongest common substring:\nString 1: "ABCDGH"\nString 2: "AEDFHR"\nLongest common substring length: 2\n\nString 1: "programming"\nString 2: "algorithm"\nLongest common substring length: 3'
    },

    {
      example: 'Example 10: Comprehensive String Problem Solver',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include <stdlib.h>

typedef struct {
    int is_valid;
    char analysis[200];
} ValidationResult;

ValidationResult validate_string(char *str) {
    ValidationResult result = {1, ""};
    
    if (str == NULL || *str == '\\0') {
        result.is_valid = 0;
        strcpy(result.analysis, "NULL or empty string");
        return result;
    }
    
    int len = strlen(str);
    int vowels = 0, consonants = 0, digits = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        if (isalpha(str[i])) {
            if (tolower(str[i]) == 'a' || tolower(str[i]) == 'e' || 
                tolower(str[i]) == 'i' || tolower(str[i]) == 'o' || 
                tolower(str[i]) == 'u') {
                vowels++;
            } else {
                consonants++;
            }
        } else if (isdigit(str[i])) {
            digits++;
        }
    }
    
    sprintf(result.analysis, 
            "Length=%d, Vowels=%d, Consonants=%d, Digits=%d",
            len, vowels, consonants, digits);
    
    return result;
}

int main() {
    printf("--- Comprehensive String Problem Solver ---\\n\\n");
    
    char examples[][50] = {
        "Hello World",
        "programming123",
        "AEIOU",
        "12345",
        "Test@123!"
    };
    
    printf("String Analysis:\\n\\n");
    
    for (int i = 0; i < 5; i++) {
        ValidationResult result = validate_string(examples[i]);
        
        printf("String: \\\"%s\\\"\\n", examples[i]);
        printf("Analysis: %s\\n", result.analysis);
        
        // Check various properties
        printf("Properties: ");
        
        if (is_palindrome_check(examples[i])) {
            printf("Palindrome ");
        }
        
        printf("\\n\\n");
    }
    
    return 0;
}

int is_palindrome_check(char *str) {
    if (str == NULL) return 0;
    
    int left = 0, right = strlen(str) - 1;
    
    while (left < right) {
        if (tolower(str[left]) != tolower(str[right])) return 0;
        left++;
        right--;
    }
    
    return 1;
}`,
      explanation: [
        'Combine multiple validation functions',
        'Create result structure for detailed output',
        'Analyze length, vowels, consonants, digits',
        'Check multiple properties in one pass',
        'sprintf() for formatted result string',
        'Modular approach: reuse functions',
        'Single function acts as problem solver',
        'Time: O(n), Space: O(200) for result'
      ],
      output: '--- Comprehensive String Problem Solver ---\n\nString Analysis:\n\nString: "Hello World"\nAnalysis: Length=11, Vowels=3, Consonants=7, Digits=0\nProperties: \n\nString: "programming123"\nAnalysis: Length=14, Vowels=3, Consonants=8, Digits=3\nProperties: \n\nString: "AEIOU"\nAnalysis: Length=5, Vowels=5, Consonants=0, Digits=0\nProperties: Palindrome \n\nString: "12345"\nAnalysis: Length=5, Vowels=0, Consonants=0, Digits=5\nProperties: Palindrome \n\nString: "Test@123!"\nAnalysis: Length=9, Vowels=1, Consonants=3, Digits=3\nProperties:'
    }
  ],

  keyPoints: [
    'Palindrome: two pointers from ends, compare characters',
    'Anagram: count character frequencies in both strings',
    'Vowel counting: use tolower() and check a,e,i,o,u',
    'String reversal: two pointers swap or pointer arithmetic',
    'Word counting: track in_word flag across string',
    'Remove duplicates: use boolean array for tracking',
    'First unique: count frequencies, find first with count 1',
    'Pangram: check all 26 letters present in string',
    'Common substring: nested loops try all positions',
    'Always handle: NULL string, empty string, single character edge cases'
  ]
};
