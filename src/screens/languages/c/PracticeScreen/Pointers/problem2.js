export const pointerProblem2 = {
  id: 'dereference_pointer',
  title: 'Problem 2: Dereference Pointer',
  description: 'Use pointer to print variable value using *ptr',
  cProgram: `#include <stdio.h>
int main() {
    int num = 20;
    int *ptr = &num;
    printf("Value via pointer: %d\\n", *ptr);
    printf("Address stored: %p\\n", (void*)ptr);
    return 0;
}`,
  stepByStep: ['Declare integer num', 'Create pointer ptr pointing to num', 'Use * to dereference pointer', 'Print dereferenced value'],
  dryRun: [{input: 'No input', execution: ['ptr = &num', '*ptr = 20'], output: 'Value via pointer: 20'}],
  output: 'Dereferenced value'
};
