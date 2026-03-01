export const pointerProblem12 = {
  id: 'add_by_reference',
  title: 'Problem 12: Add Two Numbers Using Pass by Reference',
  description: 'Add two numbers and store result via pointer parameter',
  cProgram: `#include <stdio.h>
void add(int a, int b, int *result) {
    *result = a + b;
}
int main() {
    int x = 15, y = 25;
    int sum;
    add(x, y, &sum);
    printf("Sum: %d\\n", sum);
    return 0;
}`,
  stepByStep: ['Create function with two input integers and pointer for result', 'Calculate sum and store via pointer', 'Pass address of result variable', 'Print result'],
  dryRun: [{input: 'No input', execution: ['a=15, b=25', '*result = 15+25 = 40'], output: 'Sum: 40'}],
  output: 'Addition result'
};
