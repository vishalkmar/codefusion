export const pointerProblem15 = {
  id: 'divide_by_reference',
  title: 'Problem 15: Divide Using Pointers (with Error Handling)',
  description: 'Divide two numbers with divide-by-zero check',
  cProgram: `#include <stdio.h>
void divide(int a, int b, int *result, int *error) {
    if(b == 0) {
        *error = 1;
        *result = 0;
    } else {
        *error = 0;
        *result = a / b;
    }
}
int main() {
    int x = 20, y = 4;
    int quot, err;
    divide(x, y, &quot, &err);
    if(err)
        printf("Error: Division by zero\\n");
    else
        printf("Quotient: %d\\n", quot);
    return 0;
}`,
  stepByStep: ['Create divide function', 'Check if divisor is 0', 'Set error flag via pointer', 'Calculate and store result via pointer'],
  dryRun: [{input: 'No input', execution: ['a=20, b=4', 'b!=0, error=0', 'result=5'], output: 'Quotient: 5'}],
  output: 'Division result with error handling'
};
