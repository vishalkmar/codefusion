// Problem 34: Discount calculation based on total purchase amount slabs

export const ifElseProblem34 = {
  id: 'discount_calculation',
  title: 'Problem 34: Discount Calculation Based on Total Purchase Amount Slabs',
  description: 'Calculate discount based on total purchase amount',
  
  cProgram: `#include <stdio.h>

int main() {
    float amount, discount, final_amount;
    
    printf("Enter total purchase amount: ");
    scanf("%f", &amount);
    
    if (amount >= 5000) {
        discount = amount * 0.20;
    }
    else if (amount >= 3000) {
        discount = amount * 0.15;
    }
    else if (amount >= 1000) {
        discount = amount * 0.10;
    }
    else if (amount >= 500) {
        discount = amount * 0.05;
    }
    else {
        discount = 0;
    }
    
    final_amount = amount - discount;
    
    printf("Original Amount: Rs. %.2f\\n", amount);
    printf("Discount: Rs. %.2f\\n", discount);
    printf("Final Amount: Rs. %.2f\\n", final_amount);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: amount, discount, final_amount (float)',
    'Step 3: Input purchase amount from user',
    'Step 4: Apply discount based on slabs:',
    '   - >= 5000: 20% discount',
    '   - >= 3000: 15% discount',
    '   - >= 1000: 10% discount',
    '   - >= 500: 5% discount',
    '   - < 500: No discount',
    'Step 5: Calculate final amount = amount - discount',
    'Step 6: Print original amount, discount, and final amount'
  ],

  dryRun: [
    {
      input: 'amount=4000',
      execution: [
        'Check: 4000 >= 5000? FALSE',
        'Check: 4000 >= 3000? TRUE',
        'discount = 4000 * 0.15 = 600',
        'final_amount = 4000 - 600 = 3400'
      ],
      output: 'Original Amount: Rs. 4000.00\nDiscount: Rs. 600.00\nFinal Amount: Rs. 3400.00'
    }
  ],

  output: `Enter total purchase amount: 4000
Original Amount: Rs. 4000.00
Discount: Rs. 600.00
Final Amount: Rs. 3400.00`
};
