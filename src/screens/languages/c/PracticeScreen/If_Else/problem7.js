// Problem 7: Find smaller between two numbers

export const ifElseProblem7 = {
  id: 'smaller_two_numbers',
  title: 'Problem 7: Find Smaller Between Two Numbers',
  description: 'Compare two numbers and determine which one is smaller',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    if (num1 < num2) {
        printf("%d is smaller\\n", num1);
    }
    else if (num2 < num1) {
        printf("%d is smaller\\n", num2);
    }
    else {
        printf("Both numbers are equal\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h for input/output',
    'Step 2: Declare variables num1 and num2',
    'Step 3: Take input for first number',
    'Step 4: Take input for second number',
    'Step 5: Check if num1 < num2',
    'Step 6: If true, print num1 is smaller',
    'Step 7: Check if num2 < num1 in else if',
    'Step 8: If true, print num2 is smaller',
    'Step 9: Else print both are equal',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'num1 = 5, num2 = 15',
      execution: [
        'Check: 5 < 15?',
        'Result: TRUE',
        'Print: "5 is smaller"'
      ],
      output: '5 is smaller'
    },
    {
      input: 'num1 = 50, num2 = 30',
      execution: [
        'Check: 50 < 30?',
        'Result: FALSE',
        'Check: 30 < 50?',
        'Result: TRUE',
        'Print: "30 is smaller"'
      ],
      output: '30 is smaller'
    },
    {
      input: 'num1 = 100, num2 = 100',
      execution: [
        'Check: 100 < 100?',
        'Result: FALSE',
        'Check: 100 < 100?',
        'Result: FALSE',
        'Print: "Both numbers are equal"'
      ],
      output: 'Both numbers are equal'
    }
  ],

  output: `Enter first number: 5
Enter second number: 15
5 is smaller

Enter first number: 50
Enter second number: 30
30 is smaller

Enter first number: 100
Enter second number: 100
Both numbers are equal`
};
