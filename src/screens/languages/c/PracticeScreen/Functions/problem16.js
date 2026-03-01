export const functionProblem16 = {
  id: 'palindrome_func',
  title: 'Problem 16: Check Palindrome Number',
  description: 'Function to check if a number is palindrome',
  cProgram: `#include <stdio.h>
int isPalindrome(int num) {
    int original = num, rev = 0;
    while(num != 0) {
        rev = rev * 10 + num % 10;
        num /= 10;
    }
    return original == rev;
}
int main() {
    int n;
    scanf("%d", &n);
    printf(isPalindrome(n) ? "Palindrome\\n" : "Not Palindrome\\n");
    return 0;
}`,
  stepByStep: ['Store original number', 'Reverse the number using digit extraction', 'Compare original with reversed', 'If equal, it is palindrome'],
  dryRun: [{input: '121', execution: ['original = 121', 'reversed = 121', '121 == 121 is true'], output: 'Palindrome'}],
  output: 'Palindrome status'
};
