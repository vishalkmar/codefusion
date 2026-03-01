export const functionProblem21 = {
  id: 'recursive_factorial',
  title: 'Problem 21: Recursive Factorial (Hard)',
  description: 'Use recursion to calculate factorial of a number',
  cProgram: `#include <stdio.h>
int recFactorial(int n) {
    if(n <= 1) return 1;
    return n * recFactorial(n - 1);
}
int main() {
    int n;
    scanf("%d", &n);
    printf("Factorial: %d\\n", recFactorial(n));
    return 0;
}`,
  stepByStep: ['Define recFactorial(int n)', 'Base case: if n <= 1, return 1', 'Recursive case: return n * recFactorial(n-1)', 'Function calls itself until base case'],
  dryRun: [{input: '5', execution: ['recFactorial(5) = 5 * recFactorial(4)', '= 5 * 4 * recFactorial(3)', '= 5 * 4 * 3 * recFactorial(2)', '= 5 * 4 * 3 * 2 * recFactorial(1)', '= 5 * 4 * 3 * 2 * 1 = 120'], output: 'Factorial: 120'}],
  output: 'Factorial using recursion'
};
