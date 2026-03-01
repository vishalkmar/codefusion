export const stringProblem10 = {
  id: 'string_concatenate',
  title: 'Problem 10: Concatenate Strings',
  description: 'Concatenate two strings without using strcat()',
  cProgram: `#include <stdio.h>

int main() {
    char str1[100], str2[100], result[200];
    int i = 0, j = 0;
    
    printf("Enter first string: ");
    scanf("%99s", str1);
    printf("Enter second string: ");
    scanf("%99s", str2);
    
    while(str1[i] != '\\0') {
        result[i] = str1[i];
        i++;
    }
    
    while(str2[j] != '\\0') {
        result[i] = str2[j];
        i++;
        j++;
    }
    result[i] = '\\0';
    
    printf("Concatenated string: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take two string inputs',
    'Copy first string to result',
    'Append second string to result',
    'Add null terminator',
    'Print concatenated string'
  ],
  dryRun: [
    {
      input: 'str1="Hello" str2="World"',
      execution: [
        'Copy str1: result="Hello"',
        'Append str2: result="HelloWorld"',
        'Add null terminator'
      ],
      output: 'Concatenated string: HelloWorld'
    }
  ],
  output: 'Two strings joined together'
};
