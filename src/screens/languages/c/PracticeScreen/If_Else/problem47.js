// Problem 47: Profit/Loss with percentage + zero case (no profit no loss)

export const ifElseProblem47 = {
  id: 'profit_loss_calc',
  title: 'Problem 47: Profit/Loss with Percentage + Zero Case (No Profit No Loss)',
  description: 'Calculate profit/loss percentage including break-even scenario',
  
  cProgram: `#include <stdio.h>

int main() {
    float cost_price, selling_price, profit_loss, percentage;
    
    printf("Enter cost price: ");
    scanf("%f", &cost_price);
    
    printf("Enter selling price: ");
    scanf("%f", &selling_price);
    
    profit_loss = selling_price - cost_price;
    
    if (profit_loss > 0) {
        percentage = (profit_loss / cost_price) * 100;
        printf("\\nPROFIT\\n");
        printf("Cost Price: Rs. %.2f\\n", cost_price);
        printf("Selling Price: Rs. %.2f\\n", selling_price);
        printf("Profit: Rs. %.2f\\n", profit_loss);
        printf("Profit Percentage: %.2f%%\\n", percentage);
    }
    else if (profit_loss < 0) {
        percentage = (-profit_loss / cost_price) * 100;
        printf("\\nLOSS\\n");
        printf("Cost Price: Rs. %.2f\\n", cost_price);
        printf("Selling Price: Rs. %.2f\\n", selling_price);
        printf("Loss: Rs. %.2f\\n", -profit_loss);
        printf("Loss Percentage: %.2f%%\\n", percentage);
    }
    else {
        printf("\\nNO PROFIT, NO LOSS\\n");
        printf("Cost Price: Rs. %.2f\\n", cost_price);
        printf("Selling Price: Rs. %.2f\\n", selling_price);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: cost_price, selling_price, profit_loss, percentage',
    'Step 3: Input cost price and selling price from user',
    'Step 4: Calculate profit_loss = selling_price - cost_price',
    'Step 5: If profit_loss > 0: PROFIT case',
    '   - Calculate percentage = (profit_loss / cost_price) * 100',
    '   - Print profit details',
    'Step 6: If profit_loss < 0: LOSS case',
    '   - Calculate percentage = (-profit_loss / cost_price) * 100',
    '   - Print loss details',
    'Step 7: If profit_loss == 0: Break-even case',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'CP=100, SP=150',
      execution: [
        'profit_loss = 150 - 100 = 50',
        'Check: 50 > 0? TRUE',
        'percentage = (50/100)*100 = 50%',
        'Print: "PROFIT" with 50% gain'
      ],
      output: 'PROFIT\nCost Price: Rs. 100.00\nSelling Price: Rs. 150.00\nProfit: Rs. 50.00\nProfit Percentage: 50.00%'
    }
  ],

  output: `Enter cost price: 100
Enter selling price: 150

PROFIT
Cost Price: Rs. 100.00
Selling Price: Rs. 150.00
Profit: Rs. 50.00
Profit Percentage: 50.00%`
};
