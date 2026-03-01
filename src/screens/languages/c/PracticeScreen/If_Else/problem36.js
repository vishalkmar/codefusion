// Problem 36: Shop final bill with GST + discount conditions

export const ifElseProblem36 = {
  id: 'shop_bill_gst',
  title: 'Problem 36: Shop Final Bill With GST + Discount Conditions',
  description: 'Calculate final bill with GST and conditional discount',
  
  cProgram: `#include <stdio.h>

int main() {
    float amount, discount, amount_after_discount, gst, final_bill;
    
    printf("Enter bill amount: ");
    scanf("%f", &amount);
    
    if (amount >= 5000) {
        discount = amount * 0.10;
    }
    else if (amount >= 1000) {
        discount = amount * 0.05;
    }
    else {
        discount = 0;
    }
    
    amount_after_discount = amount - discount;
    gst = amount_after_discount * 0.18;
    final_bill = amount_after_discount + gst;
    
    printf("\\n----- BILL -----\\n");
    printf("Original Amount: Rs. %.2f\\n", amount);
    printf("Discount: Rs. %.2f\\n", discount);
    printf("Amount after Discount: Rs. %.2f\\n", amount_after_discount);
    printf("GST (18%%): Rs. %.2f\\n", gst);
    printf("FINAL BILL: Rs. %.2f\\n", final_bill);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for amount, discount, GST, and final bill',
    'Step 3: Input bill amount from user',
    'Step 4: Apply discount conditions:',
    '   - >= 5000: 10% discount',
    '   - >= 1000: 5% discount',
    '   - < 1000: No discount',
    'Step 5: Calculate amount after discount',
    'Step 6: Calculate GST on discounted amount (18%)',
    'Step 7: Calculate final bill = amount after discount + GST',
    'Step 8: Print itemized bill'
  ],

  dryRun: [
    {
      input: 'amount=2000',
      execution: [
        'Check: 2000 >= 5000? FALSE',
        'Check: 2000 >= 1000? TRUE',
        'discount = 2000 * 0.05 = 100',
        'amount_after_discount = 1900',
        'gst = 1900 * 0.18 = 342',
        'final_bill = 1900 + 342 = 2242'
      ],
      output: 'Original Amount: Rs. 2000.00\nDiscount: Rs. 100.00\nAmount after Discount: Rs. 1900.00\nGST (18%): Rs. 342.00\nFINAL BILL: Rs. 2242.00'
    }
  ],

  output: `Enter bill amount: 2000

----- BILL -----
Original Amount: Rs. 2000.00
Discount: Rs. 100.00
Amount after Discount: Rs. 1900.00
GST (18%): Rs. 342.00
FINAL BILL: Rs. 2242.00`
};
