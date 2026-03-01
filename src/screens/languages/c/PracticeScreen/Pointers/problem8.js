export const pointerProblem8 = {
  id: 'two_pointers',
  title: 'Problem 8: Two Pointers',
  description: 'Use two pointers for two variables and print both values',
  cProgram: `#include <stdio.h>
int main() {
    int a = 25, b = 75;
    int *ptr1 = &a;
    int *ptr2 = &b;
    printf("First value: %d\\n", *ptr1);
    printf("Second value: %d\\n", *ptr2);
    printf("Sum: %d\\n", *ptr1 + *ptr2);
    return 0;
}`,
  stepByStep: ['Declare two integers a and b', 'Create two pointers ptr1 and ptr2', 'Print values using both pointers', 'Perform operations using pointers'],
  dryRun: [{input: 'No input', execution: ['a = 25, b = 75', 'ptr1->a, ptr2->b'], output: 'First value: 25\nSecond value: 75\nSum: 100'}],
  output: 'Both pointer values'
};
