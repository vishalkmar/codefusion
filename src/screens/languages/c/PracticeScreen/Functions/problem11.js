export const functionProblem11 = {
  id: 'check_prime_func',
  title: 'Problem 11: Check Prime Number (Medium)',
  description: 'Function with conditional logic to check if number is prime',
  cProgram: `#include <stdio.h>
int isPrime(int num) {
    if(num < 2) return 0;
    for(int i = 2; i * i <= num; i++)
        if(num % i == 0) return 0;
    return 1;
}
int main() {
    int n;
    printf("Enter number: ");
    scanf("%d", &n);
    printf(isPrime(n) ? "Prime\\n" : "Not Prime\\n");
    return 0;
}`,
  stepByStep: ['Check if number < 2 (not prime)', 'Loop from 2 to sqrt(n)', 'If any divisor found, return 0', 'If no divisor found, return 1 (prime)'],
  dryRun: [{input: '13', execution: ['Check divisors from 2 to 3', 'No divisor found', 'isPrime returns 1'], output: 'Prime'}],
  output: 'Prime or Not Prime'
};
