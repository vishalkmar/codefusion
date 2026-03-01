export const basicProblem27 = {
  id: 'bonus_calculation',
  title: 'Problem 27: Bonus Calculation',
  description: 'Input salary and calculate bonus (5% if salary < 20000 else 10%)',
  cProgram: `#include <stdio.h>
int main() {
    float salary;
    printf("Enter salary: ");
    scanf("%f", &salary);
    float bonus;
    if(salary < 20000)
        bonus = salary * 5 / 100;
    else
        bonus = salary * 10 / 100;
    printf("Bonus: %.2f\\n", bonus);
    printf("Total: %.2f\\n", salary + bonus);
    return 0;
}`,
  stepByStep: ['Read salary', 'Check if salary < 20000', 'If yes, bonus = 5% of salary', 'Else, bonus = 10% of salary', 'Print bonus and total'],
  dryRun: [{input: '15000', execution: ['15000 < 20000 is true', 'Bonus = 15000 * 5 / 100 = 750'], output: 'Bonus: 750.00\nTotal: 15750.00'}],
  output: 'Bonus and total salary'
};
