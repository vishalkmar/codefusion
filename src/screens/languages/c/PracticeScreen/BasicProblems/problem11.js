export const basicProblem11 = {
  id: 'circle_area_circumference',
  title: 'Problem 11: Circle Area and Circumference',
  description: 'Input radius and calculate area and circumference of a circle',
  cProgram: `#include <stdio.h>
int main() {
    float radius;
    printf("Enter radius: ");
    scanf("%f", &radius);
    float area = 3.14 * radius * radius;
    float circumference = 2 * 3.14 * radius;
    printf("Area: %.2f\\n", area);
    printf("Circumference: %.2f\\n", circumference);
    return 0;
}`,
  stepByStep: ['Read radius', 'Calculate area = 3.14 * r * r', 'Calculate circumference = 2 * 3.14 * r', 'Print both values'],
  dryRun: [{input: '5', execution: ['Area = 3.14 * 5 * 5 = 78.5', 'Circumference = 2 * 3.14 * 5 = 31.4'], output: 'Area: 78.50\nCircumference: 31.40'}],
  output: 'Area and circumference'
};
