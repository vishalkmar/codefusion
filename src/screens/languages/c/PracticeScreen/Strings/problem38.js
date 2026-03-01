export const stringProblem38 = {
  id: 'longest_repeating_substring',
  title: 'Problem 38: Longest Repeating Substring',
  description: 'Find the longest substring that repeats',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int len = 0, maxLen = 0, i, j, k;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    len = strlen(str);
    
    for(i = 0; i < len; i++) {
        for(j = i + 1; j < len; j++) {
            for(k = 0; str[i+k] == str[j+k] && i+k < len; k++);
            if(k > maxLen) {
                maxLen = k;
            }
        }
    }
    
    printf("Max repeating substring length: %d\\n", maxLen);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Compare each substring with others',
    'Find matching substrings',
    'Track longest match length',
    'Update maximum when longer found',
    'Print maximum length'
  ],
  dryRun: [
    {
      input: '"abcabc"',
      execution: [
        'a vs a: match length 1',
        'ab vs ab: match length 2',
        'abc vs abc: match length 3'
      ],
      output: 'Max repeating substring length: 3'
    }
  ],
  output: 'Longest repeating substring length'
};
