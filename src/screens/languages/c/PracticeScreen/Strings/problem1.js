// Problem 1: Find String Length without strlen()

export const stringProblem1 = {
  id: 'string_length',
  title: 'Problem 1: Find String Length',
  description: 'Find length of string without using strlen()',
  
  cProgram: `#include <stdio.h>

int main() {
    char str[100];
    int length = 0;
    
    printf("Enter a string: ");
    gets(str);
    
    for(int i = 0; str[i] != '\\0'; i++) {
        length++;
    }
    
    printf("Length of string: %d\\n", length);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h',
    'Step 2: Input string from user',
    'Step 3: Initialize length counter to 0',
    'Step 4: Loop until null terminator (\\0) found',
    'Step 5: Increment length for each character',
    'Step 6: Print total length',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'str = "Hello"',
      execution: [
        'i=0: H != \\0, length=1',
        'i=1: e != \\0, length=2',
        'i=2: l != \\0, length=3',
        'i=3: l != \\0, length=4',
        'i=4: o != \\0, length=5',
        'i=5: \\0 found, exit loop'
      ],
      output: 'Length of string: 5'
    }
  ],

  output: `Enter a string: Hello
Length of string: 5`
};
