// Problem 43: Electricity bill with slabs + fixed charge + surcharge

export const ifElseProblem43 = {
  id: 'electricity_bill_advanced',
  title: 'Problem 43: Electricity Bill With Slabs + Fixed Charge + Surcharge',
  description: 'Calculate electricity bill with all charges and conditions',
  
  cProgram: `#include <stdio.h>

int main() {
    int units;
    float bill, fixed_charge, surcharge = 0, total_bill;
    
    printf("Enter units consumed: ");
    scanf("%d", &units);
    
    fixed_charge = 50.0;
    
    if (units <= 100) {
        bill = units * 2.0;
    }
    else if (units <= 200) {
        bill = (100 * 2.0) + ((units - 100) * 3.0);
    }
    else if (units <= 300) {
        bill = (100 * 2.0) + (100 * 3.0) + ((units - 200) * 4.0);
    }
    else {
        bill = (100 * 2.0) + (100 * 3.0) + (100 * 4.0) + ((units - 300) * 5.0);
    }
    
    if (bill > 500) {
        surcharge = bill * 0.10;
    }
    
    total_bill = bill + fixed_charge + surcharge;
    
    printf("\\n----- ELECTRICITY BILL -----\\n");
    printf("Units Consumed: %d\\n", units);
    printf("Bill Amount: Rs. %.2f\\n", bill);
    printf("Fixed Charge: Rs. %.2f\\n", fixed_charge);
    printf("Surcharge (if bill > 500): Rs. %.2f\\n", surcharge);
    printf("TOTAL BILL: Rs. %.2f\\n", total_bill);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for units, bill, charges',
    'Step 3: Input units consumed from user',
    'Step 4: Set fixed charge = Rs. 50',
    'Step 5: Calculate bill based on slab rates',
    'Step 6: Check if bill > 500, apply 10% surcharge',
    'Step 7: Calculate total = bill + fixed_charge + surcharge',
    'Step 8: Print itemized bill with all components'
  ],

  dryRun: [
    {
      input: 'units=250',
      execution: [
        'bill = (100*2) + (100*3) + (50*4)',
        'bill = 200 + 300 + 200 = 700',
        'Check: 700 > 500? TRUE',
        'surcharge = 700 * 0.10 = 70',
        'total = 700 + 50 + 70 = 820'
      ],
      output: 'Units Consumed: 250\nBill Amount: Rs. 700.00\nFixed Charge: Rs. 50.00\nSurcharge: Rs. 70.00\nTOTAL BILL: Rs. 820.00'
    }
  ],

  output: `Enter units consumed: 250

----- ELECTRICITY BILL -----
Units Consumed: 250
Bill Amount: Rs. 700.00
Fixed Charge: Rs. 50.00
Surcharge (if bill > 500): Rs. 70.00
TOTAL BILL: Rs. 820.00`
};
