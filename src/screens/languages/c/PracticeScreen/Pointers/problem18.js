export const pointerProblem18 = {
  id: 'return_larger_pointer',
  title: 'Problem 18: Return Pointer to Larger Number',
  description: 'Return a pointer to the larger number',
  cProgram: `#include <stdio.h>
int* larger(int *a, int *b) {
    if(*a >= *b)
        return a;
    else
        return b;
}
int main() {
    int x = 25, y = 45;
    int *ptr = larger(&x, &y);
    printf("Larger number: %d\\n", *ptr);
    return 0;
}`,
  stepByStep: ['Create function returning pointer', 'Compare dereferenced values', 'Return pointer to larger'],
  dryRun: [{input: 'No input', execution: ['a=25, b=45', '*a >= *b? No', 'return b'], output: 'Larger number: 45'}],
  output: 'Pointer to larger number'
};
