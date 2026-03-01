// Problem 40: Simple Calculator with Menu

export const loopProblem40 = {
  id: 'loop_menu_calculator',
  title: 'Problem 40: Simple Calculator with Menu',
  description: 'Create a menu-driven calculator using loop',
  
  cProgram: `#include <stdio.h>

int main() {
    int choice;
    double a, b, result;
    
    do {
        printf("\\n=== Calculator Menu ===\\n");
        printf("1. Addition\\n");
        printf("2. Subtraction\\n");
        printf("3. Multiplication\\n");
        printf("4. Division\\n");
        printf("5. Exit\\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);
        
        if(choice == 5) break;
        
        printf("Enter two numbers: ");
        scanf("%lf %lf", &a, &b);
        
        switch(choice) {
            case 1:
                result = a + b;
                printf("Result: %.2f\\n", result);
                break;
            case 2:
                result = a - b;
                printf("Result: %.2f\\n", result);
                break;
            case 3:
                result = a * b;
                printf("Result: %.2f\\n", result);
                break;
            case 4:
                if(b != 0) {
                    result = a / b;
                    printf("Result: %.2f\\n", result);
                } else {
                    printf("Cannot divide by zero\\n");
                }
                break;
            default:
                printf("Invalid choice\\n");
        }
    } while(choice != 5);
    
    printf("Thank you!\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables for choice, operands, result',
    'Step 3: Use do-while loop for menu',
    'Step 4: Display menu options 1-5',
    'Step 5: Input user choice',
    'Step 6: If choice is 5, break from loop',
    'Step 7: Input two numbers from user',
    'Step 8: Use switch to perform operation',
    'Step 9: Calculate and print result',
    'Step 10: Repeat until user chooses exit'
  ],

  dryRun: [
    {
      input: 'choice=1, a=5, b=3',
      execution: [
        'Display menu',
        'Read choice: 1',
        'Read operands: 5, 3',
        'Case 1: result = 5 + 3 = 8',
        'Print: Result: 8.00'
      ],
      output: 'Calculator performs operations'
    }
  ],

  output: `=== Calculator Menu ===
1. Addition
2. Subtraction
3. Multiplication
4. Division
5. Exit
Enter your choice: 1
Enter two numbers: 5 3
Result: 8.00`
};
