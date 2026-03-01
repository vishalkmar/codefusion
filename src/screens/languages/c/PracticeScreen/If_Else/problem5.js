// Problem 5: Check divisible by 11 or not

export const ifElseProblem5 = {
  id: 'divisible_by_11',
  title: 'Problem 5: Check Divisible by 11 or Not',
  description: 'Check whether a given number is divisible by 11',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number % 11 == 0) {
        printf("%d is divisible by 11\\n", number);
    }
    else {
        printf("%d is NOT divisible by 11\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h for I/O operations',
    'Step 2: Declare integer variable number',
    'Step 3: Request user input for a number',
    'Step 4: Read the number using scanf()',
    'Step 5: Apply modulo operator to find remainder: number % 11',
    'Step 6: Check if remainder equals 0',
    'Step 7: If yes, print "number is divisible by 11"',
    'Step 8: If no, print "number is NOT divisible by 11"',
    'Step 9: Exit the program'
  ],

  dryRun: [
    {
      input: 'number = 44',
      execution: [
        'Calculate: 44 % 11',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Print: "44 is divisible by 11"'
      ],
      output: '44 is divisible by 11'
    },
    {
      input: 'number = 50',
      execution: [
        'Calculate: 50 % 11',
        'Remainder: 6',
        'Check: 6 == 0?',
        'Result: FALSE',
        'Print: "50 is NOT divisible by 11"'
      ],
      output: '50 is NOT divisible by 11'
    },
    {
      input: 'number = 121',
      execution: [
        'Calculate: 121 % 11',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Print: "121 is divisible by 11"'
      ],
      output: '121 is divisible by 11'
    }
  ],

  output: `Enter a number: 44
44 is divisible by 11

Enter a number: 50
50 is NOT divisible by 11

Enter a number: 121
121 is divisible by 11`
};
