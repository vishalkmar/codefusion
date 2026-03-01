export const pointerProblem19 = {
  id: 'return_smaller_pointer',
  title: 'Problem 19: Return Pointer to Smaller Number',
  description: 'Return a pointer to the smaller number',
  cProgram: `#include <stdio.h>
int* smaller(int *a, int *b) {
    if(*a <= *b)
        return a;
    else
        return b;
}
int main() {
    int x = 60, y = 40;
    int *ptr = smaller(&x, &y);
    printf("Smaller number: %d\\n", *ptr);
    return 0;
}`,
  stepByStep: ['Create function returning pointer', 'Compare dereferenced values', 'Return pointer to smaller'],
  dryRun: [{input: 'No input', execution: ['a=60, b=40', '*a <= *b? No', 'return b'], output: 'Smaller number: 40'}],
  output: 'Pointer to smaller number'
};
