export const stringProblem11 = {
  id: 'string_copy',
  title: 'Problem 11: Copy String',
  description: 'Copy one string to another without using strcpy()',
  cProgram: `#include <stdio.h>

int main() {
    char source[100], destination[100];
    int i = 0;
    
    printf("Enter source string: ");
    scanf("%99s", source);
    
    while(source[i] != '\\0') {
        destination[i] = source[i];
        i++;
    }
    destination[i] = '\\0';
    
    printf("Destination string: %s\\n", destination);
    return 0;
}`,
  stepByStep: [
    'Take source string input',
    'Iterate through source string',
    'Copy each character to destination',
    'Add null terminator',
    'Print destination string'
  ],
  dryRun: [
    {
      input: '"Programming"',
      execution: [
        'Copy P -> destination[0]',
        'Copy r -> destination[1]',
        'Copy o -> destination[2]',
        '... continue until end',
        'Add null terminator'
      ],
      output: 'Destination string: Programming'
    }
  ],
  output: 'String successfully copied'
};
