export const functionProblem23 = {
  id: 'recursive_sum_n',
  title: 'Problem 23: Sum of N Natural Numbers (Recursive)',
  description: 'Use recursion to find sum of first n natural numbers',
  cProgram: `#include <stdio.h>
int recSum(int n) {
    if(n == 0) return 0;
    return n + recSum(n - 1);
}
int main() {
    int n;
    scanf("%d", &n);
    printf("Sum: %d\\n", recSum(n));
    return 0;
}`,
  stepByStep: ['Define recSum(int n)', 'Base case: if n == 0, return 0', 'Recursive case: return n + recSum(n-1)', 'Calculate 1+2+3+...+n recursively'],
  dryRun: [{input: '5', execution: ['recSum(5) = 5 + recSum(4)', '= 5 + 4 + recSum(3)', '= 5 + 4 + 3 + recSum(2)', '= 5 + 4 + 3 + 2 + recSum(1)', '= 5 + 4 + 3 + 2 + 1 = 15'], output: 'Sum: 15'}],
  output: 'Sum of first n natural numbers'
};
