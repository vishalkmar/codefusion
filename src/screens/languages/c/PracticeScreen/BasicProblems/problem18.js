export const basicProblem18 = {
  id: 'multiple_of_3',
  title: 'Problem 18: Check Multiple of 3',
  description: 'Input a number and check if it is a multiple of 3',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num % 3 == 0)
        printf("Multiple of 3\\n");
    else
        printf("Not a multiple of 3\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if num % 3 == 0', 'If true, multiple of 3', 'Otherwise not'],
  dryRun: [{input: '15', execution: ['15 % 3 = 0'], output: 'Multiple of 3'}],
  output: 'Multiple of 3 status'
};
