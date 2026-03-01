export const pointerProblem5 = {
  id: 'pointer_address_value',
  title: 'Problem 5: Pointer Address and Value',
  description: 'Print pointer address and value at that address',
  cProgram: `#include <stdio.h>
int main() {
    int num = 100;
    int *ptr = &num;
    printf("Address of num: %p\\n", (void*)&num);
    printf("Value of ptr (address): %p\\n", (void*)ptr);
    printf("Value at ptr: %d\\n", *ptr);
    printf("Address of ptr: %p\\n", (void*)&ptr);
    return 0;
}`,
  stepByStep: ['Declare num and pointer ptr', 'Print address of num (&num)', 'Print value stored in ptr (ptr)', 'Print dereferenced value (*ptr)', 'Print address of pointer itself (&ptr)'],
  dryRun: [{input: 'No input', execution: ['Address of num: 0x...', 'ptr value: 0x...', '*ptr: 100'], output: 'All addresses and values printed'}],
  output: 'Pointer details'
};
