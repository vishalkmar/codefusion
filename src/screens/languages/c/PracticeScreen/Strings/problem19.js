export const stringProblem19 = {
  id: 'check_anagram',
  title: 'Problem 19: Check if Two Strings are Anagram',
  description: 'Check if two strings are anagrams of each other',
  cProgram: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char str1[100], str2[100];
    int freq1[26] = {0}, freq2[26] = {0};
    int i = 0;
    
    printf("Enter first string: ");
    scanf("%99s", str1);
    printf("Enter second string: ");
    scanf("%99s", str2);
    
    if(strlen(str1) != strlen(str2)) {
        printf("Not anagrams\\n");
        return 0;
    }
    
    for(i = 0; str1[i] != '\\0'; i++) {
        freq1[tolower(str1[i]) - 'a']++;
    }
    
    for(i = 0; str2[i] != '\\0'; i++) {
        freq2[tolower(str2[i]) - 'a']++;
    }
    
    for(i = 0; i < 26; i++) {
        if(freq1[i] != freq2[i]) {
            printf("Not anagrams\\n");
            return 0;
        }
    }
    
    printf("Strings are anagrams\\n");
    return 0;
}`,
  stepByStep: [
    'Take two string inputs',
    'Check if lengths are equal',
    'Create frequency arrays for both',
    'Count character frequencies',
    'Compare frequency arrays',
    'If all frequencies match, they are anagrams'
  ],
  dryRun: [
    {
      input: 'str1="listen" str2="silent"',
      execution: [
        'Length: 6 = 6 ✓',
        'listen frequencies: l=1, i=1, s=1, t=1, e=1, n=1',
        'silent frequencies: s=1, i=1, l=1, e=1, n=1, t=1',
        'All match ✓'
      ],
      output: 'Strings are anagrams'
    }
  ],
  output: 'Anagram verification result'
};
