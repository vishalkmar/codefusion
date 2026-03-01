export const basicProblem22 = {
  id: 'percentage_calculation',
  title: 'Problem 22: Percentage Calculation',
  description: 'Input total marks of 5 subjects and calculate percentage',
  cProgram: `#include <stdio.h>
int main() {
    int m1, m2, m3, m4, m5;
    printf("Enter marks of 5 subjects: ");
    scanf("%d %d %d %d %d", &m1, &m2, &m3, &m4, &m5);
    int total = m1 + m2 + m3 + m4 + m5;
    float percentage = (total / 500.0) * 100;
    printf("Total marks: %d\\n", total);
    printf("Percentage: %.2f%%\\n", percentage);
    return 0;
}`,
  stepByStep: ['Read marks of 5 subjects', 'Calculate total = m1 + m2 + m3 + m4 + m5', 'Calculate percentage = (total / 500) * 100', 'Print both values'],
  dryRun: [{input: '80 85 75 90 88', execution: ['Total = 80+85+75+90+88 = 418', 'Percentage = 418/500 * 100 = 83.6'], output: 'Total marks: 418\nPercentage: 83.60%'}],
  output: 'Percentage value'
};
