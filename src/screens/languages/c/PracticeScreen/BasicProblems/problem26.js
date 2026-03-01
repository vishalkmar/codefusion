export const basicProblem26 = {
  id: 'divisible_2_3',
  title: 'Problem 26: Divisible by 2 or 3',
  description: 'Input a number and check if it is divisible by 2 or 3',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num % 2 == 0 && num % 3 == 0)
        printf("Divisible by both 2 and 3\\n");
    else if(num % 2 == 0)
        printf("Divisible by 2 only\\n");
    else if(num % 3 == 0)
        printf("Divisible by 3 only\\n");
    else
        printf("Not divisible by 2 or 3\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if divisible by both 2 and 3', 'Check if divisible by 2 only', 'Check if divisible by 3 only', 'Otherwise not divisible'],
  dryRun: [{input: '12', execution: ['12 % 2 = 0 && 12 % 3 = 0'], output: 'Divisible by both 2 and 3'}],
  output: 'Divisibility status'
};
