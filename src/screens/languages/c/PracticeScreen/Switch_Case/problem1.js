// Problem 1: Simple Menu-Driven Calculator

export const switchCaseProblem1 = {
  id: 'menu_calculator',
  title: 'Problem 1: Menu-Driven Calculator',
  description: 'Create a calculator that performs operations based on user choice using switch-case',
  
  cProgram: `#include <stdio.h>

int main() {
    int choice, num1, num2;
    
    printf("Select Operation:\\n");
    printf("1. Addition\\n");
    printf("2. Subtraction\\n");
    printf("3. Multiplication\\n");
    printf("4. Division\\n");
    printf("Enter your choice (1-4): ");
    scanf("%d", &choice);
    
    printf("Enter two numbers: ");
    scanf("%d %d", &num1, &num2);
    
    switch(choice) {
        case 1:
            printf("Result: %d + %d = %d\\n", num1, num2, num1 + num2);
            break;
        case 2:
            printf("Result: %d - %d = %d\\n", num1, num2, num1 - num2);
            break;
        case 3:
            printf("Result: %d * %d = %d\\n", num1, num2, num1 * num2);
            break;
        case 4:
            if(num2 != 0)
                printf("Result: %d / %d = %d\\n", num1, num2, num1 / num2);
            else
                printf("Error: Division by zero!\\n");
            break;
        default:
            printf("Invalid choice!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: choice, num1, num2',
    'Step 3: Display menu options (1-4) to user',
    'Step 4: Input user choice and two numbers',
    'Step 5: Use switch-case to perform selected operation:',
    '   - Case 1: Add the numbers',
    '   - Case 2: Subtract the numbers',
    '   - Case 3: Multiply the numbers',
    '   - Case 4: Divide (check for zero divisor)',
    '   - Default: Show invalid choice message',
    'Step 6: Print the result',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'choice = 1, num1 = 10, num2 = 5',
      execution: [
        'Check: choice == 1? TRUE',
        'Execute case 1:',
        'Compute: 10 + 5 = 15',
        'Print result and break'
      ],
      output: 'Result: 10 + 5 = 15'
    },
    {
      input: 'choice = 4, num1 = 20, num2 = 4',
      execution: [
        'Check: choice == 1? FALSE',
        'Check: choice == 2? FALSE',
        'Check: choice == 3? FALSE',
        'Check: choice == 4? TRUE',
        'Execute case 4:',
        'Check if num2 != 0? TRUE',
        'Compute: 20 / 4 = 5',
        'Print result'
      ],
      output: 'Result: 20 / 4 = 5'
    }
  ],

  output: `Select Operation:
1. Addition
2. Subtraction
3. Multiplication
4. Division
Enter your choice (1-4): 1
Enter two numbers: 10 5
Result: 10 + 5 = 15`
};
