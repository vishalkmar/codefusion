export const basicProblem23 = {
  id: 'grade_system',
  title: 'Problem 23: Grade System',
  description: 'Input percentage and print grade (>=90 A, >=75 B, >=60 C, >=50 D, else Fail)',
  cProgram: `#include <stdio.h>
int main() {
    float percentage;
    printf("Enter percentage: ");
    scanf("%f", &percentage);
    if(percentage >= 90)
        printf("Grade: A\\n");
    else if(percentage >= 75)
        printf("Grade: B\\n");
    else if(percentage >= 60)
        printf("Grade: C\\n");
    else if(percentage >= 50)
        printf("Grade: D\\n");
    else
        printf("Grade: Fail\\n");
    return 0;
}`,
  stepByStep: ['Read percentage', 'Check if >= 90 (A)', 'Check if >= 75 (B)', 'Check if >= 60 (C)', 'Check if >= 50 (D)', 'Otherwise Fail'],
  dryRun: [{input: '78', execution: ['78 >= 90? No', '78 >= 75? Yes'], output: 'Grade: B'}],
  output: 'Grade letter'
};
