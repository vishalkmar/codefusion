export const pointerProblem14 = {
  id: 'multiply_by_reference',
  title: 'Problem 14: Multiply Using Pointers',
  description: 'Multiply two numbers using pass by reference',
  cProgram: `#include <stdio.h>
void multiply(int a, int b, int *result) {
    *result = a * b;
}
int main() {
    int x = 12, y = 8;
    int prod;
    multiply(x, y, &prod);
    printf("Product: %d\\n", prod);
    return 0;
}`,
  stepByStep: ['Create multiply function', 'Pass values and result pointer', 'Calculate product', 'Store via pointer'],
  dryRun: [{input: 'No input', execution: ['a=12, b=8', 'Product = 96'], output: 'Product: 96'}],
  output: 'Multiplication result'
};
