export const pointerProblem17 = {
  id: 'minimum_two_pointer',
  title: 'Problem 17: Find Minimum of Two Numbers',
  description: 'Find minimum using pointers in a function',
  cProgram: `#include <stdio.h>
void findMin(int a, int b, int *min) {
    if(a <= b)
        *min = a;
    else
        *min = b;
}
int main() {
    int x = 50, y = 30;
    int minimum;
    findMin(x, y, &minimum);
    printf("Minimum: %d\\n", minimum);
    return 0;
}`,
  stepByStep: ['Create function with pointer parameter', 'Compare two numbers', 'Store minimum via pointer'],
  dryRun: [{input: 'No input', execution: ['a=50, b=30', '50 <= 30? No', 'min=30'], output: 'Minimum: 30'}],
  output: 'Minimum value'
};
