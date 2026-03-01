export const functionProblem13 = {
  id: 'gcd_func',
  title: 'Problem 13: GCD of Two Numbers',
  description: 'Function to find GCD using Euclidean algorithm',
  cProgram: `#include <stdio.h>
int findGCD(int a, int b) {
    while(b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}
int main() {
    int x, y;
    printf("Enter two numbers: ");
    scanf("%d %d", &x, &y);
    printf("GCD: %d\\n", findGCD(x, y));
    return 0;
}`,
  stepByStep: ['Define findGCD(a, b)', 'Use Euclidean algorithm: while b != 0', 'Replace a with b and b with a%b', 'Return a when b becomes 0'],
  dryRun: [{input: '48 18', execution: ['48, 18 -> 18, 12 -> 12, 6 -> 6, 0', 'GCD: 6'], output: 'GCD: 6'}],
  output: 'GCD of two numbers'
};
