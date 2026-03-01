// Problem 7: Sum of Two Numbers

export const functionProblem7 = {
  id: 'sum_two_numbers',
  title: 'Problem 7: Sum of Two Numbers',
  description: 'Create a function that returns sum of two numbers',
  
  cProgram: `#include <stdio.h>

int sum(int a, int b) {
    return a + b;
}

int main() {
    int x, y, result;
    printf("Enter two numbers: ");
    scanf("%d %d", &x, &y);
    result = sum(x, y);
    printf("Sum: %d\\n", result);
    return 0;
}`,
  
  stepByStep: [
    'Define function sum(int a, int b) with int return type',
    'Return a + b',
    'Read two numbers in main()',
    'Call function and store result',
    'Print the result'
  ],
  
  dryRun: [
    {
      input: '12 8',
      execution: [
        'x = 12, y = 8',
        'Call sum(12, 8)',
        'Return 12 + 8 = 20',
        'result = 20',
        'Print: Sum: 20'
      ],
      output: 'Sum: 20'
    }
  ],
  
  output: 'Sum of two numbers'
};
