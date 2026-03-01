export const functionProblem15 = {
  id: 'reverse_number_func',
  title: 'Problem 15: Reverse a Number',
  description: 'Function to reverse a number using digit extraction',
  cProgram: `#include <stdio.h>
int reverseNumber(int num) {
    int rev = 0;
    while(num != 0) {
        rev = rev * 10 + num % 10;
        num /= 10;
    }
    return rev;
}
int main() {
    int n, reversed;
    scanf("%d", &n);
    reversed = reverseNumber(n);
    printf("Reversed: %d\\n", reversed);
    return 0;
}`,
  stepByStep: ['Extract last digit using modulo', 'Add digit to reversed (rev*10 + digit)', 'Remove last digit by dividing by 10', 'Repeat until number becomes 0'],
  dryRun: [{input: '12345', execution: ['rev = 0+5 = 5', 'rev = 50+4 = 54', 'rev = 540+3 = 543', 'rev = 5430+2 = 5432', 'rev = 54320+1 = 54321'], output: 'Reversed: 54321'}],
  output: 'Reversed number'
};
