export const basicProblem14 = {
  id: 'divisible_5_11',
  title: 'Problem 14: Divisibility by 5 and 11',
  description: 'Input a number and check if it is divisible by 5 and 11',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num % 5 == 0 && num % 11 == 0)
        printf("Divisible by both 5 and 11\\n");
    else if(num % 5 == 0)
        printf("Divisible by 5 only\\n");
    else if(num % 11 == 0)
        printf("Divisible by 11 only\\n");
    else
        printf("Not divisible by 5 or 11\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if divisible by both 5 and 11', 'Check if divisible by 5 only', 'Check if divisible by 11 only', 'Otherwise not divisible'],
  dryRun: [{input: '55', execution: ['55 % 5 = 0 && 55 % 11 = 0'], output: 'Divisible by both 5 and 11'}],
  output: 'Divisibility status'
};
