export const basicProblem28 = {
  id: 'electricity_bill',
  title: 'Problem 28: Electricity Bill Calculation',
  description: 'Input units consumed and calculate electricity bill (simple slab)',
  cProgram: `#include <stdio.h>
int main() {
    int units;
    printf("Enter units consumed: ");
    scanf("%d", &units);
    float bill;
    if(units <= 50)
        bill = units * 2;
    else if(units <= 100)
        bill = 50 * 2 + (units - 50) * 3;
    else
        bill = 50 * 2 + 50 * 3 + (units - 100) * 5;
    printf("Bill: %.2f\\n", bill);
    return 0;
}`,
  stepByStep: ['Read units', 'If units <= 50: bill = units * 2', 'If units <= 100: bill = 50*2 + (units-50)*3', 'Else: bill = 50*2 + 50*3 + (units-100)*5', 'Print bill'],
  dryRun: [{input: '75', execution: ['75 <= 100 is true', 'Bill = 50*2 + (75-50)*3 = 100 + 75 = 175'], output: 'Bill: 175.00'}],
  output: 'Electricity bill'
};
