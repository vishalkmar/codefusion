export const pointerProblem16 = {
  id: 'maximum_two_pointer',
  title: 'Problem 16: Find Maximum of Two Numbers',
  description: 'Find maximum using pointers in a function',
  cProgram: `#include <stdio.h>
void findMax(int a, int b, int *max) {
    if(a >= b)
        *max = a;
    else
        *max = b;
}
int main() {
    int x = 35, y = 42;
    int maximum;
    findMax(x, y, &maximum);
    printf("Maximum: %d\\n", maximum);
    return 0;
}`,
  stepByStep: ['Create function with pointer parameter', 'Compare two numbers', 'Store maximum via pointer'],
  dryRun: [{input: 'No input', execution: ['a=35, b=42', '35 >= 42? No', 'max=42'], output: 'Maximum: 42'}],
  output: 'Maximum value'
};
