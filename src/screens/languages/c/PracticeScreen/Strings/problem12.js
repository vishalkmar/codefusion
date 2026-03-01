export const stringProblem12 = {
  id: 'string_remove_spaces',
  title: 'Problem 12: Remove All Spaces',
  description: 'Remove all whitespace characters from a string',
  cProgram: `#include <stdio.h>

int main() {
    char str[100], result[100];
    int i = 0, j = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(str[i] != ' ') {
            result[j] = str[i];
            j++;
        }
        i++;
    }
    result[j] = '\\0';
    
    printf("String without spaces: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take string input with spaces',
    'Iterate through each character',
    'Copy only non-space characters',
    'Skip space characters',
    'Add null terminator',
    'Print result'
  ],
  dryRun: [
    {
      input: '"Hello World Test"',
      execution: [
        'H (not space) -> result[0]',
        'e (not space) -> result[1]',
        '  (space) -> skip',
        'W (not space) -> result[2]',
        '... continue'
      ],
      output: 'String without spaces: HelloWorldTest'
    }
  ],
  output: 'All spaces removed from string'
};
