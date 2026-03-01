// Problem 4: Cube of a Number

export const functionProblem4 = {
  id: 'cube_of_number',
  title: 'Problem 4: Cube of a Number',
  description: 'Create a function to calculate cube of a number',
  
  cProgram: `#include <stdio.h>

void cube(int num) {
    int result = num * num * num;
    printf("Cube of %d = %d\\n", num, result);
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    cube(n);
    return 0;
}`,
  
  stepByStep: [
    'Define function cube(int num)',
    'Calculate result = num * num * num',
    'Print result with message',
    'Read number from user in main()',
    'Call cube() function'
  ],
  
  dryRun: [
    {
      input: '3',
      execution: [
        'n = 3',
        'Call cube(3)',
        'result = 3 * 3 * 3 = 27',
        'Print: Cube of 3 = 27'
      ],
      output: 'Cube of 3 = 27'
    }
  ],
  
  output: 'Cube of the entered number'
};
