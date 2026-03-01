export const pointerProblem9 = {
  id: 'pointer_float_input',
  title: 'Problem 9: Float Input Using Pointer',
  description: 'Use pointer to input and print a float',
  cProgram: `#include <stdio.h>
int main() {
    float num;
    float *ptr = &num;
    printf("Enter a float: ");
    scanf("%f", ptr);
    printf("Value: %.2f\\n", *ptr);
    printf("Double value: %.2f\\n", *ptr * 2);
    return 0;
}`,
  stepByStep: ['Declare float variable', 'Create pointer to float', 'Input using scanf with pointer', 'Print using dereference', 'Perform calculations'],
  dryRun: [{input: '3.5', execution: ['ptr->num', 'scanf("%f", ptr) reads 3.5'], output: 'Value: 3.50\nDouble value: 7.00'}],
  output: 'Float value operations'
};
