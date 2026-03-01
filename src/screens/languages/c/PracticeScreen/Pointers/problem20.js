export const pointerProblem20 = {
  id: 'square_via_pointer',
  title: 'Problem 20: Square a Number Using Pointer',
  description: 'Square a number inside a function using pointer argument',
  cProgram: `#include <stdio.h>
void square(int *num) {
    *num = (*num) * (*num);
}
int main() {
    int x = 7;
    printf("Before: %d\\n", x);
    square(&x);
    printf("After: %d\\n", x);
    return 0;
}`,
  stepByStep: ['Create function with pointer parameter', 'Modify value via pointer', 'Calculate square of dereferenced value', 'Original variable is modified'],
  dryRun: [{input: 'No input', execution: ['x=7', 'square(&x)', '*num = 7*7 = 49'], output: 'Before: 7\nAfter: 49'}],
  output: 'Squared value'
};
