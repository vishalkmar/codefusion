export const basicProblem4 = {
  id: 'positive_negative_zero',
  title: 'Problem 4: Check Positive, Negative or Zero',
  description: 'Input a number and check if it is positive, negative or zero',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num > 0)
        printf("Positive\\n");
    else if(num < 0)
        printf("Negative\\n");
    else
        printf("Zero\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if num > 0 (positive)', 'Check if num < 0 (negative)', 'Otherwise it is zero'],
  dryRun: [{input: '-5', execution: ['-5 is not > 0', '-5 is < 0'], output: 'Negative'}],
  output: 'Positive, negative or zero'
};
