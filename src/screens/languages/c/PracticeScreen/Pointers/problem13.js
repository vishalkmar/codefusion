export const pointerProblem13 = {
  id: 'subtract_by_reference',
  title: 'Problem 13: Subtract Using Pointers',
  description: 'Subtract two numbers using pass by reference',
  cProgram: `#include <stdio.h>
void subtract(int a, int b, int *result) {
    *result = a - b;
}
int main() {
    int x = 50, y = 20;
    int diff;
    subtract(x, y, &diff);
    printf("Difference: %d\\n", diff);
    return 0;
}`,
  stepByStep: ['Create subtract function', 'Pass values and address of result', 'Calculate and store via pointer', 'Print result'],
  dryRun: [{input: 'No input', execution: ['a=50, b=20', '*result = 50-20 = 30'], output: 'Difference: 30'}],
  output: 'Subtraction result'
};
