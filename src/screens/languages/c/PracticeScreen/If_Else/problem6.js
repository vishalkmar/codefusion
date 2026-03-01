// Problem 6: Find greater between two numbers

export const ifElseProblem6 = {
  id: 'greater_two_numbers',
  title: 'Problem 6: Find Greater Between Two Numbers',
  description: 'Compare two numbers and determine which one is greater',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    if (num1 > num2) {
        printf("%d is greater\\n", num1);
    }
    else if (num2 > num1) {
        printf("%d is greater\\n", num2);
    }
    else {
        printf("Both numbers are equal\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header file',
    'Step 2: Declare two integer variables num1 and num2',
    'Step 3: Prompt and read first number',
    'Step 4: Prompt and read second number',
    'Step 5: Compare if num1 > num2',
    'Step 6: If true, print num1 is greater',
    'Step 7: Else check if num2 > num1',
    'Step 8: If true, print num2 is greater',
    'Step 9: Else print both numbers are equal',
    'Step 10: Exit the program'
  ],

  dryRun: [
    {
      input: 'num1 = 25, num2 = 15',
      execution: [
        'Check: 25 > 15?',
        'Result: TRUE',
        'Execute if block',
        'Print: "25 is greater"'
      ],
      output: '25 is greater'
    },
    {
      input: 'num1 = 10, num2 = 30',
      execution: [
        'Check: 10 > 30?',
        'Result: FALSE',
        'Check: 30 > 10?',
        'Result: TRUE',
        'Execute else if block',
        'Print: "30 is greater"'
      ],
      output: '30 is greater'
    },
    {
      input: 'num1 = 20, num2 = 20',
      execution: [
        'Check: 20 > 20?',
        'Result: FALSE',
        'Check: 20 > 20?',
        'Result: FALSE',
        'Execute else block',
        'Print: "Both numbers are equal"'
      ],
      output: 'Both numbers are equal'
    }
  ],

  output: `Enter first number: 25
Enter second number: 15
25 is greater

Enter first number: 10
Enter second number: 30
30 is greater

Enter first number: 20
Enter second number: 20
Both numbers are equal`
};
