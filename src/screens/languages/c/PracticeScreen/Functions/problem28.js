export const functionProblem28 = {
  id: 'swap_pointers',
  title: 'Problem 28: Swap Using Pointers',
  description: 'Function using pointers to swap two numbers',
  cProgram: `#include <stdio.h>
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
int main() {
    int x = 5, y = 10;
    printf("Before: x=%d, y=%d\\n", x, y);
    swap(&x, &y);
    printf("After: x=%d, y=%d\\n", x, y);
    return 0;
}`,
  stepByStep: ['Define swap function with pointer parameters', 'Pass addresses of variables using &', 'Dereference pointers to access values', 'Swap using temp variable', 'Values change in original variables'],
  dryRun: [{input: 'x=5, y=10', execution: ['Pass addresses &x, &y', 'temp = *a (5)', '*a = *b (10)', '*b = temp (5)', 'x=10, y=5'], output: 'After: x=10, y=5'}],
  output: 'Swapped values'
};
