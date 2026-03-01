// Problem 8: Vehicle Type Checker

export const switchCaseProblem8 = {
  id: 'vehicle_type_checker',
  title: 'Problem 8: Vehicle Type and Tax Finder',
  description: 'Determine vehicle type and calculate tax using switch-case',
  
  cProgram: `#include <stdio.h>

int main() {
    int vehicleCode;
    float cost, tax;
    
    printf("Vehicle Types:\\n");
    printf("1. Bike\\n");
    printf("2. Car\\n");
    printf("3. Truck\\n");
    printf("4. Bus\\n");
    printf("Enter vehicle code: ");
    scanf("%d", &vehicleCode);
    
    printf("Enter vehicle cost: ");
    scanf("%f", &cost);
    
    switch(vehicleCode) {
        case 1:
            tax = cost * 0.05;
            printf("Vehicle: Bike\\n");
            printf("Tax (5%%): %.2f\\n", tax);
            break;
        case 2:
            tax = cost * 0.10;
            printf("Vehicle: Car\\n");
            printf("Tax (10%%): %.2f\\n", tax);
            break;
        case 3:
            tax = cost * 0.15;
            printf("Vehicle: Truck\\n");
            printf("Tax (15%%): %.2f\\n", tax);
            break;
        case 4:
            tax = cost * 0.08;
            printf("Vehicle: Bus\\n");
            printf("Tax (8%%): %.2f\\n", tax);
            break;
        default:
            printf("Invalid vehicle code!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: vehicleCode, cost, tax',
    'Step 3: Display vehicle type menu',
    'Step 4: Input vehicle code from user',
    'Step 5: Input vehicle cost',
    'Step 6: Use switch-case to determine tax rate:',
    '   - Case 1 (Bike): 5% tax',
    '   - Case 2 (Car): 10% tax',
    '   - Case 3 (Truck): 15% tax',
    '   - Case 4 (Bus): 8% tax',
    '   - Default: Invalid code',
    'Step 7: Calculate and print tax amount',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'vehicleCode = 2, cost = 1000',
      execution: [
        'Check: vehicleCode == 1? FALSE',
        'Check: vehicleCode == 2? TRUE',
        'Execute case 2:',
        'Calculate tax = 1000 * 0.10 = 100',
        'Print Vehicle: Car and Tax: 100.00'
      ],
      output: 'Vehicle: Car\nTax (10%): 100.00'
    }
  ],

  output: `Vehicle Types:
1. Bike
2. Car
3. Truck
4. Bus
Enter vehicle code: 2
Enter vehicle cost: 1000.00
Vehicle: Car
Tax (10%): 100.00`
};
