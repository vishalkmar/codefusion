// Problem 9: Find greatest of 3 numbers

export const ifElseProblem9 = {
  id: 'greatest_3_numbers',
  title: 'Problem 9: Find Greatest of 3 Numbers',
  description: 'Find and display the greatest among three given numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2, num3, greatest;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    printf("Enter third number: ");
    scanf("%d", &num3);
    
    if (num1 > num2 && num1 > num3) {
        greatest = num1;
    }
    else if (num2 > num1 && num2 > num3) {
        greatest = num2;
    }
    else {
        greatest = num3;
    }
    
    printf("Greatest number is: %d\\n", greatest);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare four integer variables: num1, num2, num3, greatest',
    'Step 3: Input three numbers from user',
    'Step 4: Check if num1 > num2 AND num1 > num3',
    'Step 5: If true, greatest = num1',
    'Step 6: Else check if num2 > num1 AND num2 > num3',
    'Step 7: If true, greatest = num2',
    'Step 8: Else set greatest = num3',
    'Step 9: Print the greatest number',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'num1 = 30, num2 = 15, num3 = 25',
      execution: [
        'Check: 30 > 15 && 30 > 25?',
        'Result: TRUE',
        'Set greatest = 30',
        'Print: "Greatest number is: 30"'
      ],
      output: 'Greatest number is: 30'
    },
    {
      input: 'num1 = 10, num2 = 50, num3 = 20',
      execution: [
        'Check: 10 > 50 && 10 > 20?',
        'Result: FALSE',
        'Check: 50 > 10 && 50 > 20?',
        'Result: TRUE',
        'Set greatest = 50',
        'Print: "Greatest number is: 50"'
      ],
      output: 'Greatest number is: 50'
    }
  ],

  output: `Enter first number: 30
Enter second number: 15
Enter third number: 25
Greatest number is: 30

Enter first number: 10
Enter second number: 50
Enter third number: 20
Greatest number is: 50`
};
