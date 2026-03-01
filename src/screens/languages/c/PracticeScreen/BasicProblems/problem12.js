export const basicProblem12 = {
  id: 'rectangle_area_perimeter',
  title: 'Problem 12: Rectangle Area and Perimeter',
  description: 'Input length and breadth and calculate area and perimeter of rectangle',
  cProgram: `#include <stdio.h>
int main() {
    float length, breadth;
    printf("Enter length and breadth: ");
    scanf("%f %f", &length, &breadth);
    float area = length * breadth;
    float perimeter = 2 * (length + breadth);
    printf("Area: %.2f\\n", area);
    printf("Perimeter: %.2f\\n", perimeter);
    return 0;
}`,
  stepByStep: ['Read length and breadth', 'Calculate area = length * breadth', 'Calculate perimeter = 2 * (length + breadth)', 'Print both values'],
  dryRun: [{input: '10 5', execution: ['Area = 10 * 5 = 50', 'Perimeter = 2 * (10 + 5) = 30'], output: 'Area: 50.00\nPerimeter: 30.00'}],
  output: 'Area and perimeter'
};
