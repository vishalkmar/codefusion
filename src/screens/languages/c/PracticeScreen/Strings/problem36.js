export const stringProblem36 = {
  id: 'count_upper_lower',
  title: 'Problem 36: Count Uppercase and Lowercase',
  description: 'Count uppercase and lowercase letters separately',
  cProgram: `#include <stdio.h>

int main() {
    char str[100];
    int upper = 0, lower = 0, i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(str[i] >= 'A' && str[i] <= 'Z') {
            upper++;
        }
        else if(str[i] >= 'a' && str[i] <= 'z') {
            lower++;
        }
        i++;
    }
    
    printf("Uppercase letters: %d\\n", upper);
    printf("Lowercase letters: %d\\n", lower);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Initialize counters for upper and lower',
    'Iterate through each character',
    'Check ASCII ranges for case',
    'Increment appropriate counter',
    'Print both counts'
  ],
  dryRun: [
    {
      input: '"HeLLo WoRLd"',
      execution: [
        'H: upper, upper=1',
        'e: lower, lower=1',
        'L: upper, upper=2',
        'L: upper, upper=3',
        'o: lower, lower=2',
        '  : space, skip',
        'W: upper, upper=4',
        '... continue'
      ],
      output: 'Uppercase: 5, Lowercase: 6'
    }
  ],
  output: 'Uppercase and lowercase counts'
};
