export const functionProblem17 = {
  id: 'count_digits_func',
  title: 'Problem 17: Count Digits in Number',
  description: 'Function to count the number of digits in a number',
  cProgram: `#include <stdio.h>
int countDigits(int num) {
    int count = 0;
    while(num != 0) {
        count++;
        num /= 10;
    }
    return count;
}
int main() {
    int n;
    scanf("%d", &n);
    printf("Digits: %d\\n", countDigits(n));
    return 0;
}`,
  stepByStep: ['Initialize count = 0', 'While number is not 0', 'Increment count', 'Divide number by 10', 'Return count'],
  dryRun: [{input: '12345', execution: ['count = 5 digits'], output: 'Digits: 5'}],
  output: 'Number of digits'
};
