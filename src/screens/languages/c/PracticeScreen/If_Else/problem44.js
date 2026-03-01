// Problem 44: Income tax with slabs + rebate condition + surcharge

export const ifElseProblem44 = {
  id: 'income_tax_advanced',
  title: 'Problem 44: Income Tax With Slabs + Rebate Condition + Surcharge',
  description: 'Calculate income tax with rebate and surcharge conditions',
  
  cProgram: `#include <stdio.h>

int main() {
    float income, tax, rebate = 0, surcharge = 0, final_tax;
    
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
    
    if (tax > 0 && income < 300000) {
        rebate = tax * 0.05;
    }
    
    if (income > 2000000) {
        surcharge = tax * 0.10;
    }
    
    final_tax = tax - rebate + surcharge;
    
    printf("\\n----- INCOME TAX CALCULATION -----\\n");
    printf("Annual Income: Rs. %.2f\\n", income);
    printf("Basic Tax: Rs. %.2f\\n", tax);
    printf("Rebate (if income < 300000): Rs. %.2f\\n", rebate);
    printf("Surcharge (if income > 2000000): Rs. %.2f\\n", surcharge);
    printf("FINAL TAX: Rs. %.2f\\n", final_tax);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for income and tax calculations',
    'Step 3: Input annual income from user',
    'Step 4: Calculate basic tax using slab system:',
    '   - 0-250000: No tax',
    '   - 250001-500000: 5% on excess',
    '   - 500001-1000000: Cumulative slabs',
    '   - >1000000: Cumulative slabs + 15%',
    'Step 5: Check if eligible for rebate (tax > 0 AND income < 300000)',
    'Step 6: Check if surcharge applies (income > 2000000)',
    'Step 7: Calculate final tax = basic - rebate + surcharge',
    'Step 8: Print all components'
  ],

  dryRun: [
    {
      input: 'income=600000',
      execution: [
        'Check: 600000 > 500000? TRUE',
        'tax = (250000*0.05) + (100000*0.10)',
        'tax = 12500 + 10000 = 22500',
        'rebate: 600000 > 300000? FALSE',
        'surcharge: 600000 > 2000000? FALSE',
        'final_tax = 22500'
      ],
      output: 'Annual Income: Rs. 600000.00\nBasic Tax: Rs. 22500.00\nRebate: Rs. 0.00\nSurcharge: Rs. 0.00\nFINAL TAX: Rs. 22500.00'
    }
  ],

  output: `Enter annual income: 600000

----- INCOME TAX CALCULATION -----
Annual Income: Rs. 600000.00
Basic Tax: Rs. 22500.00
Rebate (if income < 300000): Rs. 0.00
Surcharge (if income > 2000000): Rs. 0.00
FINAL TAX: Rs. 22500.00`
};
