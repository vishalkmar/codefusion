// Problem 2: Check number is zero / non-zero

export const ifElseProblem2 = {
  id: 'zero_nonzero',
  title: 'Problem 2: Check Number is Zero / Non-Zero',
  description: 'Determine whether a given number is zero or non-zero',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number == 0) {
        printf("The number is ZERO\\n");
    }
    else {
        printf("The number is NON-ZERO\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h for input/output functions',
    'Step 2: Declare an integer variable named number',
    'Step 3: Prompt user to enter a number using printf()',
    'Step 4: Read the number using scanf() and store in number variable',
    'Step 5: Check if number equals 0 using if (number == 0)',
    'Step 6: If condition is true, print "The number is ZERO"',
    'Step 7: If condition is false, execute else block',
    'Step 8: Print "The number is NON-ZERO" in else block',
    'Step 9: Return 0 to complete the program'
  ],

  dryRun: [
    {
      input: 'number = 0',
      execution: [
        'Check: number == 0?',
        'Comparison: 0 == 0?',
        'Result: TRUE',
        'Execute if block',
        'Print: "The number is ZERO"'
      ],
      output: 'The number is ZERO'
    },
    {
      input: 'number = 42',
      execution: [
        'Check: number == 0?',
        'Comparison: 42 == 0?',
        'Result: FALSE',
        'Execute else block',
        'Print: "The number is NON-ZERO"'
      ],
      output: 'The number is NON-ZERO'
    },
    {
      input: 'number = -5',
      execution: [
        'Check: number == 0?',
        'Comparison: -5 == 0?',
        'Result: FALSE',
        'Execute else block',
        'Print: "The number is NON-ZERO"'
      ],
      output: 'The number is NON-ZERO'
    }
  ],

  output: `Enter a number: 0
The number is ZERO

Enter a number: 42
The number is NON-ZERO

Enter a number: -5
The number is NON-ZERO`
};
