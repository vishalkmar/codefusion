export const pointerProblem1 = {
  id: 'print_address_pointer',
  title: 'Problem 1: Print Address of Variable',
  description: 'Print the address of a variable using & operator',
  cProgram: `#include <stdio.h>
int main() {
    int num = 10;
    printf("Value: %d\\n", num);
    printf("Address: %p\\n", (void*)&num);
    return 0;
}`,
  stepByStep: ['Declare an integer variable num', 'Use & operator to get address', '%p prints address in hexadecimal', 'Print both value and address'],
  dryRun: [{input: 'No input', execution: ['num = 10', 'Address = 0x7fff5fbff8ac (varies)'], output: 'Value: 10\nAddress: 0x7fff5fbff8ac'}],
  output: 'Variable address'
};
