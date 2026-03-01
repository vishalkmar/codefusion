export const functionProblem14 = {
  id: 'lcm_func',
  title: 'Problem 14: LCM of Two Numbers',
  description: 'Function to find LCM using GCD',
  cProgram: `#include <stdio.h>
int findGCD(int a, int b) {
    while(b) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}
int findLCM(int a, int b) {
    return (a * b) / findGCD(a, b);
}
int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("LCM: %d\\n", findLCM(x, y));
    return 0;
}`,
  stepByStep: ['Define findLCM(a, b)', 'LCM = (a * b) / GCD(a, b)', 'Call findGCD inside function', 'Return calculated LCM'],
  dryRun: [{input: '12 18', execution: ['GCD(12,18) = 6', 'LCM = (12*18)/6 = 36'], output: 'LCM: 36'}],
  output: 'LCM of two numbers'
};
