// Problem 1: Check number is positive / negative

export const ifElseProblem1 = {
  id: 'positive_negative',
  title: 'Problem 1: Check Number is Positive / Negative',
  description: 'Determine whether a given number is positive or negative',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number > 0) {
        printf("%d is a positive number\\n", number);
    }
    else if (number < 0) {
        printf("%d is a negative number\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include necessary headers (stdio.h for input/output)',
    'Step 2: Declare an integer variable to store the number',
    'Step 3: Take input from user using scanf()',
    'Step 4: Check if number > 0 using if statement',
    'Step 5: If true, print that number is positive',
    'Step 6: If false, check if number < 0 using else if',
    'Step 7: If true, print that number is negative',
    'Step 8: Return 0 to indicate successful execution'
  ],

  dryRun: [
    {
      input: 'number = 15',
      execution: [
        'Compare: 15 > 0?',
        'Result: TRUE (Yes)',
        'Execute if block',
        'Print: "15 is a positive number"'
      ],
      output: '15 is a positive number'
    },
    {
      input: 'number = -8',
      execution: [
        'Compare: -8 > 0?',
        'Result: FALSE (No)',
        'Check else if: -8 < 0?',
        'Result: TRUE (Yes)',
        'Execute else if block',
        'Print: "-8 is a negative number"'
      ],
      output: '-8 is a negative number'
    },
    {
      input: 'number = 0',
      execution: [
        'Compare: 0 > 0?',
        'Result: FALSE (No)',
        'Check else if: 0 < 0?',
        'Result: FALSE (No)',
        'No output (zero is neither positive nor negative)'
      ],
      output: '(no output)'
    }
  ],

  output: `Enter a number: 15
15 is a positive number

Enter a number: -8
-8 is a negative number

Enter a number: 0
(no output)`
};
