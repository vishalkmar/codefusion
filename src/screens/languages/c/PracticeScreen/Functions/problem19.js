export const functionProblem19 = {
  id: 'armstrong_func',
  title: 'Problem 19: Check Armstrong Number',
  description: 'Function to check if number is Armstrong (sum of digit powers)',
  cProgram: `#include <stdio.h>
#include <math.h>
int isArmstrong(int num) {
    int original = num, sum = 0, digits = 0;
    while(original > 0) {
        digits++;
        original /= 10;
    }
    original = num;
    while(original > 0) {
        sum += pow(original % 10, digits);
        original /= 10;
    }
    return sum == num;
}
int main() {
    int n;
    scanf("%d", &n);
    printf(isArmstrong(n) ? "Armstrong\\n" : "Not Armstrong\\n");
    return 0;
}`,
  stepByStep: ['Count total digits in number', 'Extract each digit', 'Calculate digit^(total_digits)', 'Sum all powers', 'Check if sum equals original'],
  dryRun: [{input: '153', execution: ['Digits = 3', 'Sum = 1^3 + 5^3 + 3^3 = 1+125+27 = 153'], output: 'Armstrong'}],
  output: 'Armstrong number status'
};
