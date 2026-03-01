export const basicProblem19 = {
  id: 'absolute_value',
  title: 'Problem 19: Absolute Value',
  description: 'Input a number and print its absolute value',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num < 0)
        num = -num;
    printf("Absolute value: %d\\n", num);
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if number is negative', 'If negative, multiply by -1', 'Print absolute value'],
  dryRun: [{input: '-7', execution: ['-7 < 0 is true', 'num = -(-7) = 7'], output: 'Absolute value: 7'}],
  output: 'Absolute value'
};
