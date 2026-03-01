export const basicProblem2 = {
  id: 'arithmetic_operations',
  title: 'Problem 2: Arithmetic Operations on Two Numbers',
  description: 'Input two numbers and print sum, difference, product and division',
  cProgram: `#include <stdio.h>
int main() {
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("Sum: %d\\n", a + b);
    printf("Difference: %d\\n", a - b);
    printf("Product: %d\\n", a * b);
    printf("Division: %d\\n", a / b);
    return 0;
}`,
  stepByStep: ['Read two numbers a and b', 'Calculate sum = a + b', 'Calculate difference = a - b', 'Calculate product = a * b', 'Calculate division = a / b', 'Print all results'],
  dryRun: [{input: '10 5', execution: ['Sum = 10 + 5 = 15', 'Difference = 10 - 5 = 5', 'Product = 10 * 5 = 50', 'Division = 10 / 5 = 2'], output: 'Sum: 15\nDifference: 5\nProduct: 50\nDivision: 2'}],
  output: 'All arithmetic operations'
};
