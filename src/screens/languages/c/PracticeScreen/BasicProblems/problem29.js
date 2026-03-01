export const basicProblem29 = {
  id: 'simple_interest_basic',
  title: 'Problem 29: Simple Interest Calculation',
  description: 'Input principal, rate and time and calculate simple interest',
  cProgram: `#include <stdio.h>
int main() {
    float principal, rate, time;
    printf("Enter principal, rate and time: ");
    scanf("%f %f %f", &principal, &rate, &time);
    float SI = (principal * rate * time) / 100;
    printf("Simple Interest: %.2f\\n", SI);
    printf("Amount: %.2f\\n", principal + SI);
    return 0;
}`,
  stepByStep: ['Read principal, rate, and time', 'Calculate SI = (P * R * T) / 100', 'Calculate amount = principal + SI', 'Print both values'],
  dryRun: [{input: '1000 5 2', execution: ['SI = (1000 * 5 * 2) / 100 = 100', 'Amount = 1000 + 100 = 1100'], output: 'Simple Interest: 100.00\nAmount: 1100.00'}],
  output: 'Simple interest and amount'
};
