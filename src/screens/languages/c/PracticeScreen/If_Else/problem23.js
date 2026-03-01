// Problem 23: Income tax calculation (slab-wise)

export const ifElseProblem23 = {
  id: 'income_tax_calc',
  title: 'Problem 23: Income Tax Calculation (Slab-wise)',
  description: 'Calculate income tax based on slab-wise taxation rates',
  
  cProgram: `#include <stdio.h>

int main() {
    float income, tax;
    
    printf("Enter annual income: ");
    scanf("%f", &income);
    
    if (income <= 250000) {
        tax = 0;
    }
    else if (income <= 500000) {
        tax = (income - 250000) * 0.05;
    }
    else if (income <= 1000000) {
        tax = (250000 * 0.05) + ((income - 500000) * 0.10);
    }
    else {
        tax = (250000 * 0.05) + (500000 * 0.10) + ((income - 1000000) * 0.15);
    }
    
    printf("Income: Rs. %.2f\\n", income);
    printf("Income Tax: Rs. %.2f\\n", tax);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare float variables income and tax',
    'Step 3: Input annual income from user',
    'Step 4: Apply income tax slabs:',
    '   - 0-250000: No tax',
    '   - 250001-500000: 5% tax',
    '   - 500001-1000000: 5% on first 250000 + 10% on remaining',
    '   - >1000000: Combined slabs + 15% on amount above 1000000',
    'Step 5: Calculate tax using nested if-else',
    'Step 6: Print income and tax amount'
  ],

  dryRun: [
    {
      input: 'income = 300000',
      execution: [
        'Check: 300000 <= 250000? FALSE',
        'Check: 300000 <= 500000? TRUE',
        'tax = (300000 - 250000) * 0.05',
        'tax = 50000 * 0.05 = 2500',
        'Print income and tax'
      ],
      output: 'Income: Rs. 300000.00\nIncome Tax: Rs. 2500.00'
    }
  ],

  output: `Enter annual income: 300000
Income: Rs. 300000.00
Income Tax: Rs. 2500.00`
};
