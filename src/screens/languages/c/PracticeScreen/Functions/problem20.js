export const functionProblem20 = {
  id: 'power_func',
  title: 'Problem 20: Power Function (x^y)',
  description: 'Function to calculate power without using pow() library',
  cProgram: `#include <stdio.h>
int power(int base, int exp) {
    int result = 1;
    for(int i = 0; i < exp; i++)
        result *= base;
    return result;
}
int main() {
    int base, exponent;
    scanf("%d %d", &base, &exponent);
    printf("Power: %d\\n", power(base, exponent));
    return 0;
}`,
  stepByStep: ['Define power(base, exp)', 'Initialize result = 1', 'Loop exp times', 'Multiply result by base each time', 'Return result'],
  dryRun: [{input: '2 5', execution: ['result = 1', 'result = 1*2=2, 2*2=4, 4*2=8, 8*2=16, 16*2=32'], output: 'Power: 32'}],
  output: 'Value of x^y'
};
