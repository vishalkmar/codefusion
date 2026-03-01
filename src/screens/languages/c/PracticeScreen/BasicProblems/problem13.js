export const basicProblem13 = {
  id: 'triangle_area',
  title: 'Problem 13: Triangle Area',
  description: 'Input base and height and calculate area of triangle',
  cProgram: `#include <stdio.h>
int main() {
    float base, height;
    printf("Enter base and height: ");
    scanf("%f %f", &base, &height);
    float area = (base * height) / 2;
    printf("Area: %.2f\\n", area);
    return 0;
}`,
  stepByStep: ['Read base and height', 'Calculate area = (base * height) / 2', 'Print area'],
  dryRun: [{input: '10 5', execution: ['Area = (10 * 5) / 2 = 25'], output: 'Area: 25.00'}],
  output: 'Triangle area'
};
