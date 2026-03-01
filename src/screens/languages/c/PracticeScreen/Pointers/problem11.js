export const pointerProblem11 = {
  id: 'swap_numbers_pointer',
  title: 'Problem 11: Swap Two Numbers Using Pointers',
  description: 'Swap two numbers using pass by reference',
  cProgram: `#include <stdio.h>
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
int main() {
    int x = 10, y = 20;
    printf("Before: x=%d, y=%d\\n", x, y);
    swap(&x, &y);
    printf("After: x=%d, y=%d\\n", x, y);
    return 0;
}`,
  stepByStep: ['Create swap function with pointer parameters', 'Pass variable addresses', 'Use temp to swap via pointers', 'Original variables are modified'],
  dryRun: [{input: 'No input', execution: ['x=10, y=20', 'swap(&x, &y)', 'temp=10, x=20, y=10'], output: 'Before: x=10, y=20\nAfter: x=20, y=10'}],
  output: 'Swapped values'
};
