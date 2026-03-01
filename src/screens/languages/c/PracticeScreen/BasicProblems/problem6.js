export const basicProblem6 = {
  id: 'pass_fail_check',
  title: 'Problem 6: Pass or Fail Check',
  description: 'Input marks and print Pass or Fail (>=33)',
  cProgram: `#include <stdio.h>
int main() {
    int marks;
    printf("Enter marks: ");
    scanf("%d", &marks);
    if(marks >= 33)
        printf("Pass\\n");
    else
        printf("Fail\\n");
    return 0;
}`,
  stepByStep: ['Read marks', 'Check if marks >= 33', 'If true, print Pass', 'Otherwise, print Fail'],
  dryRun: [{input: '45', execution: ['45 >= 33 is true'], output: 'Pass'}],
  output: 'Pass or Fail'
};
