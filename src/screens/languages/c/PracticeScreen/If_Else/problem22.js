// Problem 22: Electricity bill (slab-wise units)

export const ifElseProblem22 = {
  id: 'electricity_bill',
  title: 'Problem 22: Electricity Bill (Slab-wise Units)',
  description: 'Calculate electricity bill based on slab-wise rates',
  
  cProgram: `#include <stdio.h>

int main() {
    int units;
    float bill;
    
    printf("Enter units consumed: ");
    scanf("%d", &units);
    
    if (units <= 100) {
        bill = units * 1.5;
    }
    else if (units <= 200) {
        bill = (100 * 1.5) + ((units - 100) * 2.5);
    }
    else if (units <= 300) {
        bill = (100 * 1.5) + (100 * 2.5) + ((units - 200) * 3.5);
    }
    else {
        bill = (100 * 1.5) + (100 * 2.5) + (100 * 3.5) + ((units - 300) * 5.0);
    }
    
    printf("Total bill: Rs. %.2f\\n", bill);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable units and float variable bill',
    'Step 3: Input units consumed from user',
    'Step 4: Apply slab-wise rates:',
    '   - 0-100 units: Rs. 1.5 per unit',
    '   - 101-200 units: Rs. 2.5 per unit',
    '   - 201-300 units: Rs. 3.5 per unit',
    '   - >300 units: Rs. 5.0 per unit',
    'Step 5: Calculate bill based on slabs using nested if-else',
    'Step 6: Print total bill'
  ],

  dryRun: [
    {
      input: 'units = 50',
      execution: [
        'Check: 50 <= 100? TRUE',
        'bill = 50 * 1.5 = 75.0',
        'Print: "Total bill: Rs. 75.00"'
      ],
      output: 'Total bill: Rs. 75.00'
    },
    {
      input: 'units = 150',
      execution: [
        'Check: 150 <= 100? FALSE',
        'Check: 150 <= 200? TRUE',
        'bill = (100 * 1.5) + (50 * 2.5)',
        'bill = 150 + 125 = 275.0',
        'Print: "Total bill: Rs. 275.00"'
      ],
      output: 'Total bill: Rs. 275.00'
    }
  ],

  output: `Enter units consumed: 50
Total bill: Rs. 75.00

Enter units consumed: 150
Total bill: Rs. 275.00`
};
