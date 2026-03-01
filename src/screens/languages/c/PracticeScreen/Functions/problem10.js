export const functionProblem10 = {
  id: 'multiplication_table_func',
  title: 'Problem 10: Multiplication Table using Function',
  description: 'Create a function to print multiplication table',
  cProgram: `#include <stdio.h>
void multiplicationTable(int num) {
    for(int i = 1; i <= 10; i++)
        printf("%d * %d = %d\\n", num, i, num * i);
}
int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    multiplicationTable(n);
    return 0;
}`,
  stepByStep: ['Define function multiplicationTable(int num)', 'Loop from 1 to 10', 'In each iteration, print num * i and result', 'Call function from main with user input'],
  dryRun: [{input: '5', execution: ['5 * 1 = 5', '5 * 2 = 10', '...', '5 * 10 = 50'], output: 'Complete multiplication table'}],
  output: 'Multiplication table from 1 to 10'
};
