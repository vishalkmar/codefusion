// Problem 2: Print Numbers 1 to 10

export const functionProblem2 = {
  id: 'print_numbers_1_to_10',
  title: 'Problem 2: Print Numbers 1 to 10',
  description: 'Create a function that prints numbers from 1 to 10',
  
  cProgram: `#include <stdio.h>

void printNumbers() {
    for(int i = 1; i <= 10; i++)
        printf("%d ", i);
    printf("\\n");
}

int main() {
    printf("Numbers 1 to 10:\\n");
    printNumbers();
    return 0;
}`,
  
  stepByStep: [
    'Define a void function printNumbers() with no parameters',
    'Inside function, create a for loop from i=1 to 10',
    'Print each number with a space',
    'In main(), call printNumbers()',
    'Function executes and prints output'
  ],
  
  dryRun: [
    {
      input: 'No input',
      execution: [
        'Call printNumbers()',
        'Loop: i=1, print 1',
        'Loop: i=2, print 2',
        '... continue till i=10',
        'Print newline after loop'
      ],
      output: 'Numbers 1 to 10:\n1 2 3 4 5 6 7 8 9 10'
    }
  ],
  
  output: '1 2 3 4 5 6 7 8 9 10'
};
