export const functionProblem30 = {
  id: 'perfect_number',
  title: 'Problem 30: Check Perfect Number',
  description: 'Function to check if number is perfect (sum of divisors = number)',
  cProgram: `#include <stdio.h>
int isPerfect(int n) {
    int sum = 0;
    for(int i = 1; i < n; i++)
        if(n % i == 0) sum += i;
    return sum == n;
}
int main() {
    int num;
    scanf("%d", &num);
    printf(isPerfect(num) ? "Perfect\\n" : "Not Perfect\\n");
    return 0;
}`,
  stepByStep: ['Define isPerfect(int n)', 'Initialize sum = 0', 'Loop from 1 to n-1', 'If i divides n, add i to sum', 'Check if sum equals original number', 'Return true if perfect, false otherwise'],
  dryRun: [{input: '6', execution: ['Divisors of 6: 1, 2, 3', 'sum = 1+2+3 = 6', 'sum == 6, so Perfect'], output: 'Perfect'}],
  output: 'Perfect number status'
};
