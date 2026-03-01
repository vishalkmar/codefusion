export const basicProblem21 = {
  id: 'add_tax',
  title: 'Problem 21: Add 10% Tax',
  description: 'Input amount and add 10% tax, print final amount',
  cProgram: `#include <stdio.h>
int main() {
    float amount;
    printf("Enter amount: ");
    scanf("%f", &amount);
    float tax = amount * 10 / 100;
    float final = amount + tax;
    printf("Tax (10%%): %.2f\\n", tax);
    printf("Final amount: %.2f\\n", final);
    return 0;
}`,
  stepByStep: ['Read amount', 'Calculate tax = amount * 10 / 100', 'Calculate final = amount + tax', 'Print both values'],
  dryRun: [{input: '1000', execution: ['Tax = 1000 * 10 / 100 = 100', 'Final = 1000 + 100 = 1100'], output: 'Tax (10%): 100.00\nFinal amount: 1100.00'}],
  output: 'Final amount with tax'
};
