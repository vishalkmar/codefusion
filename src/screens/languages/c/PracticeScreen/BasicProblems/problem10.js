export const basicProblem10 = {
  id: 'celsius_to_fahrenheit',
  title: 'Problem 10: Celsius to Fahrenheit Conversion',
  description: 'Input temperature in Celsius and convert to Fahrenheit',
  cProgram: `#include <stdio.h>
int main() {
    float celsius;
    printf("Enter temperature in Celsius: ");
    scanf("%f", &celsius);
    float fahrenheit = (celsius * 9/5) + 32;
    printf("Fahrenheit: %.2f\\n", fahrenheit);
    return 0;
}`,
  stepByStep: ['Read temperature in Celsius', 'Apply formula: F = (C * 9/5) + 32', 'Print result with 2 decimal places'],
  dryRun: [{input: '0', execution: ['F = (0 * 9/5) + 32 = 32'], output: 'Fahrenheit: 32.00'}],
  output: 'Temperature in Fahrenheit'
};
