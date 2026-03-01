export const pointerProblem3 = {
  id: 'input_integer_pointer',
  title: 'Problem 3: Input Integer Using Pointer',
  description: 'Input an integer and print it using a pointer',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    int *ptr = &num;
    printf("Enter an integer: ");
    scanf("%d", ptr);
    printf("Value using pointer: %d\\n", *ptr);
    return 0;
}`,
  stepByStep: ['Declare integer num', 'Create pointer pointing to num', 'Use scanf with pointer to read input', 'Print using dereferencing'],
  dryRun: [{input: '42', execution: ['ptr = &num', 'scanf stores 42 in num', '*ptr = 42'], output: 'Value using pointer: 42'}],
  output: 'Input integer value'
};
