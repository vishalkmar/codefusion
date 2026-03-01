export const basicProblem30 = {
  id: 'digit_count_checker',
  title: 'Problem 30: Two-Digit or Three-Digit Number',
  description: 'Input a number and check if it is a two-digit or three-digit number',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num < 0) num = -num;
    if(num >= 10 && num <= 99)
        printf("Two-digit number\\n");
    else if(num >= 100 && num <= 999)
        printf("Three-digit number\\n");
    else
        printf("Not two-digit or three-digit\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Make it positive if negative', 'Check if between 10-99 (two-digit)', 'Check if between 100-999 (three-digit)', 'Otherwise not two or three digit'],
  dryRun: [{input: '45', execution: ['45 >= 10 && 45 <= 99 is true'], output: 'Two-digit number'}],
  output: 'Digit count status'
};
