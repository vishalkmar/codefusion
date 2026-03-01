export const basicProblem20 = {
  id: 'profit_loss',
  title: 'Problem 20: Profit or Loss',
  description: 'Input selling price and cost price and check if profit or loss',
  cProgram: `#include <stdio.h>
int main() {
    float sp, cp;
    printf("Enter selling price and cost price: ");
    scanf("%f %f", &sp, &cp);
    if(sp > cp)
        printf("Profit: %.2f\\n", sp - cp);
    else if(sp < cp)
        printf("Loss: %.2f\\n", cp - sp);
    else
        printf("No profit, No loss\\n");
    return 0;
}`,
  stepByStep: ['Read selling price and cost price', 'Check if SP > CP (profit)', 'Check if SP < CP (loss)', 'Otherwise break even'],
  dryRun: [{input: '100 80', execution: ['100 > 80 is true', 'Profit = 100 - 80 = 20'], output: 'Profit: 20.00'}],
  output: 'Profit or loss'
};
