export const functionProblem12 = {
  id: 'factorial_func',
  title: 'Problem 12: Factorial using Function',
  description: 'Function to calculate factorial of a number',
  cProgram: `#include <stdio.h>
int factorial(int n) {
    int fact = 1;
    for(int i = 2; i <= n; i++)
        fact *= i;
    return fact;
}
int main() {
    int n, result;
    printf("Enter number: ");
    scanf("%d", &n);
    result = factorial(n);
    printf("Factorial: %d\\n", result);
    return 0;
}`,
  stepByStep: ['Define factorial(int n)', 'Initialize fact = 1', 'Multiply from 2 to n', 'Return calculated factorial'],
  dryRun: [{input: '5', execution: ['fact = 1*2*3*4*5 = 120'], output: 'Factorial: 120'}],
  output: 'Factorial value'
};
