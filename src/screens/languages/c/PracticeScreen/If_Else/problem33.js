// Problem 33: Bonus calculation based on salary + years of service

export const ifElseProblem33 = {
  id: 'bonus_calculation',
  title: 'Problem 33: Bonus Calculation Based on Salary + Years of Service',
  description: 'Calculate bonus for employees based on salary and years of service',
  
  cProgram: `#include <stdio.h>

int main() {
    float salary;
    int years;
    float bonus;
    
    printf("Enter monthly salary: ");
    scanf("%f", &salary);
    
    printf("Enter years of service: ");
    scanf("%d", &years);
    
    if (years >= 5) {
        bonus = salary * 0.15;
    }
    else if (years >= 3) {
        bonus = salary * 0.10;
    }
    else if (years >= 1) {
        bonus = salary * 0.05;
    }
    else {
        bonus = 0;
    }
    
    printf("Monthly Salary: Rs. %.2f\\n", salary);
    printf("Years of Service: %d\\n", years);
    printf("Bonus: Rs. %.2f\\n", bonus);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: salary (float), years (int), bonus (float)',
    'Step 3: Input salary and years of service',
    'Step 4: Apply bonus conditions:',
    '   - >= 5 years: 15% bonus',
    '   - >= 3 years: 10% bonus',
    '   - >= 1 year: 5% bonus',
    '   - < 1 year: No bonus',
    'Step 5: Calculate bonus = salary * percentage',
    'Step 6: Print salary, years, and bonus'
  ],

  dryRun: [
    {
      input: 'salary=10000, years=5',
      execution: [
        'Check: 5 >= 5? TRUE',
        'bonus = 10000 * 0.15 = 1500'
      ],
      output: 'Monthly Salary: Rs. 10000.00\nYears of Service: 5\nBonus: Rs. 1500.00'
    }
  ],

  output: `Enter monthly salary: 10000
Enter years of service: 5
Monthly Salary: Rs. 10000.00
Years of Service: 5
Bonus: Rs. 1500.00`
};
