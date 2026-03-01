export const basicProblem8 = {
  id: 'smallest_of_three',
  title: 'Problem 8: Smallest of Three Numbers',
  description: 'Input three numbers and print the smallest',
  cProgram: `#include <stdio.h>
int main() {
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    if(a <= b && a <= c)
        printf("Smallest: %d\\n", a);
    else if(b <= c)
        printf("Smallest: %d\\n", b);
    else
        printf("Smallest: %d\\n", c);
    return 0;
}`,
  stepByStep: ['Read three numbers', 'Compare if a <= b and a <= c', 'Compare if b <= c', 'Print the smallest value'],
  dryRun: [{input: '10 25 15', execution: ['10 <= 25 && 10 <= 15? Yes'], output: 'Smallest: 10'}],
  output: 'Smallest number'
};
