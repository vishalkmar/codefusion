export const functionProblem8 = {
  id: 'area_of_circle',
  title: 'Problem 8: Area of Circle',
  description: 'Create a function to calculate area of a circle given radius',
  cProgram: `#include <stdio.h>
float areaCircle(float radius) {
    return 3.14 * radius * radius;
}
int main() {
    float r, area;
    printf("Enter radius: ");
    scanf("%f", &r);
    area = areaCircle(r);
    printf("Area: %.2f\\n", area);
    return 0;
}`,
  stepByStep: ['Define function areaCircle(float radius)', 'Calculate area = 3.14 * radius * radius', 'Return the calculated area', 'Read radius value in main()', 'Call function and store result', 'Print result with 2 decimal places'],
  dryRun: [{input: '5', execution: ['r = 5.0', 'area = 3.14 * 5 * 5 = 78.5'], output: 'Area: 78.50'}],
  output: 'Area of circle'
};
