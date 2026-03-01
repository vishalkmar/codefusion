export const basicProblem25 = {
  id: 'triangle_angle_finder',
  title: 'Problem 25: Find Third Angle of Triangle',
  description: 'Input two angles of triangle and find the third angle',
  cProgram: `#include <stdio.h>
int main() {
    int angle1, angle2;
    printf("Enter two angles of triangle: ");
    scanf("%d %d", &angle1, &angle2);
    int angle3 = 180 - angle1 - angle2;
    printf("Third angle: %d\\n", angle3);
    return 0;
}`,
  stepByStep: ['Read two angles', 'Calculate third angle = 180 - angle1 - angle2', 'Print third angle'],
  dryRun: [{input: '60 50', execution: ['Third angle = 180 - 60 - 50 = 70'], output: 'Third angle: 70'}],
  output: 'Third angle value'
};
