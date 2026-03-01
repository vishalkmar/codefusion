export const stringProblem24 = {
  id: 'first_non_repeating_char',
  title: 'Problem 24: First Non-Repeating Character',
  description: 'Find the first character that appears only once',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int freq[256] = {0};
    int i = 0;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    
    for(i = 0; str[i] != '\\0'; i++) {
        freq[(unsigned char)str[i]]++;
    }
    
    for(i = 0; str[i] != '\\0'; i++) {
        if(freq[(unsigned char)str[i]] == 1) {
            printf("First non-repeating character: '%c'\\n", str[i]);
            return 0;
        }
    }
    
    printf("No non-repeating character found\\n");
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Count frequency of each character',
    'Iterate through string again',
    'Find first character with frequency 1',
    'Print that character',
    'If none found, print message'
  ],
  dryRun: [
    {
      input: '"abracadabra"',
      execution: [
        'Frequencies: a=5, b=2, r=2, c=1, d=1',
        'First char with freq 1: c'
      ],
      output: 'First non-repeating character: c'
    }
  ],
  output: 'First unique character'
};
