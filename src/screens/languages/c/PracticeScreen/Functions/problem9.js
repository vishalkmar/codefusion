export const functionProblem9 = {
  id: 'simple_interest',
  title: 'Problem 9: Simple Interest',
  description: 'Create a function to calculate simple interest',
  cProgram: `#include <stdio.h>
float simpleInterest(float p, float r, float t) {
    return (p * r * t) / 100;
}
int main() {
    float principal, rate, time, interest;
    printf("Enter principal, rate, time: ");
    scanf("%f %f %f", &principal, &rate, &time);
    interest = simpleInterest(principal, rate, time);
    printf("Simple Interest: %.2f\\n", interest);
    return 0;
}`,
  stepByStep: ['Define function simpleInterest(p, r, t)', 'Calculate SI = (P * R * T) / 100', 'Read principal, rate, time', 'Call function with all parameters', 'Print calculated interest'],
  dryRun: [{input: '1000 5 2', execution: ['SI = (1000 * 5 * 2) / 100 = 100'], output: 'Simple Interest: 100.00'}],
  output: 'Simple interest amount'
};
