export const basicProblem3 = {
  id: 'even_odd_checker',
  title: 'Problem 3: Check Even or Odd',
  description: 'Input a number and check if it is even or odd',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    if(num % 2 == 0)
        printf("Even\\n");
    else
        printf("Odd\\n");
    return 0;
}`,
  stepByStep: ['Read a number', 'Check if number % 2 == 0', 'If true, number is even', 'Otherwise, number is odd'],
  dryRun: [{input: '7', execution: ['7 % 2 = 1 (not 0)', 'Odd'], output: 'Odd'}],
  output: 'Even or Odd'
};
