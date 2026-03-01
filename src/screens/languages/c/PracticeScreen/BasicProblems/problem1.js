export const basicProblem1 = {
  id: 'square_and_cube',
  title: 'Problem 1: Square and Cube of a Number',
  description: 'Input a number and print its square and cube',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    printf("Square: %d\\n", num * num);
    printf("Cube: %d\\n", num * num * num);
    return 0;
}`,
  stepByStep: ['Read a number from user', 'Calculate square = num * num', 'Calculate cube = num * num * num', 'Print both values'],
  dryRun: [{input: '5', execution: ['Square = 5 * 5 = 25', 'Cube = 5 * 5 * 5 = 125'], output: 'Square: 25\nCube: 125'}],
  output: 'Square and cube values'
};
