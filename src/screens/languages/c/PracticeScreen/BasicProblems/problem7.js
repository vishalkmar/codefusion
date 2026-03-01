export const basicProblem7 = {
  id: 'largest_of_three',
  title: 'Problem 7: Largest of Three Numbers',
  description: 'Input three numbers and print the largest',
  cProgram: `#include <stdio.h>
int main() {
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    if(a >= b && a >= c)
        printf("Largest: %d\\n", a);
    else if(b >= c)
        printf("Largest: %d\\n", b);
    else
        printf("Largest: %d\\n", c);
    return 0;
}`,
  stepByStep: ['Read three numbers', 'Compare if a >= b and a >= c', 'Compare if b >= c', 'Print the largest value'],
  dryRun: [{input: '10 25 15', execution: ['10 >= 25? No', '25 >= 15? Yes'], output: 'Largest: 25'}],
  output: 'Largest number'
};
