export const functionProblem24 = {
  id: 'recursive_power',
  title: 'Problem 24: Power using Recursion',
  description: 'Calculate x^y using recursive function',
  cProgram: `#include <stdio.h>
int recPower(int base, int exp) {
    if(exp == 0) return 1;
    return base * recPower(base, exp - 1);
}
int main() {
    int base, exp;
    scanf("%d %d", &base, &exp);
    printf("Power: %d\\n", recPower(base, exp));
    return 0;
}`,
  stepByStep: ['Define recPower(base, exp)', 'Base case: if exp == 0, return 1', 'Recursive case: return base * recPower(base, exp-1)', 'Multiply base, exp times'],
  dryRun: [{input: '2 5', execution: ['recPower(2,5) = 2 * recPower(2,4)', '= 2 * 2 * recPower(2,3)', '= 2 * 2 * 2 * recPower(2,2)', '= 2 * 2 * 2 * 2 * recPower(2,1)', '= 2 * 2 * 2 * 2 * 2 * 1 = 32'], output: 'Power: 32'}],
  output: 'Value of x^y'
};
