export const pointerProblem4 = {
  id: 'update_via_pointer',
  title: 'Problem 4: Update Variable Value Using Pointer',
  description: 'Update a variable value using pointer (*ptr = ...)',
  cProgram: `#include <stdio.h>
int main() {
    int num = 10;
    int *ptr = &num;
    printf("Before: %d\\n", *ptr);
    *ptr = 50;
    printf("After: %d\\n", *ptr);
    printf("Actual variable: %d\\n", num);
    return 0;
}`,
  stepByStep: ['Declare num = 10', 'Create pointer to num', 'Modify value using *ptr = 50', 'Original variable is also changed'],
  dryRun: [{input: 'No input', execution: ['Before: 10', '*ptr = 50', 'After: 50'], output: 'Before: 10\nAfter: 50\nActual variable: 50'}],
  output: 'Updated value'
};
