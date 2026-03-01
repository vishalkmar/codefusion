export const functionProblem18 = {
  id: 'sum_of_digits_func',
  title: 'Problem 18: Sum of Digits',
  description: 'Function to find sum of all digits of a number',
  cProgram: `#include <stdio.h>
int sumOfDigits(int num) {
    int sum = 0;
    while(num != 0) {
        sum += num % 10;
        num /= 10;
    }
    return sum;
}
int main() {
    int n;
    scanf("%d", &n);
    printf("Sum: %d\\n", sumOfDigits(n));
    return 0;
}`,
  stepByStep: ['Initialize sum = 0', 'Extract last digit using modulo', 'Add digit to sum', 'Remove last digit by dividing by 10', 'Return sum'],
  dryRun: [{input: '12345', execution: ['sum = 1+2+3+4+5 = 15'], output: 'Sum: 15'}],
  output: 'Sum of all digits'
};
