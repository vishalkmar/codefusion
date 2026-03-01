// Problem 3: Square of a Number

export const functionProblem3 = {
  id: 'square_of_number',
  title: 'Problem 3: Square of a Number',
  description: 'Create a function to calculate and print square of a number',
  
  cProgram: `#include <stdio.h>

void square(int num) {
    int result = num * num;
    printf("Square of %d = %d\\n", num, result);
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    square(n);
    return 0;
}`,
  
  stepByStep: [
    'Define function square(int num) to calculate square',
    'Calculate result = num * num',
    'Print the result',
    'In main(), read a number from user',
    'Call square() function with the number'
  ],
  
  dryRun: [
    {
      input: '5',
      execution: [
        'n = 5',
        'Call square(5)',
        'result = 5 * 5 = 25',
        'Print: Square of 5 = 25'
      ],
      output: 'Square of 5 = 25'
    }
  ],
  
  output: 'Square of the entered number'
};
