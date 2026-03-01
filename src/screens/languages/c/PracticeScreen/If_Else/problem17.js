// Problem 17: Check number is divisible by 2 or 3 (either)

export const ifElseProblem17 = {
  id: 'divisible_2_or_3',
  title: 'Problem 17: Check Number is Divisible by 2 or 3 (Either)',
  description: 'Check if a number is divisible by 2 or 3 (or both)',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number % 2 == 0 || number % 3 == 0) {
        printf("%d is divisible by 2 or 3 (or both)\\n", number);
    }
    else {
        printf("%d is NOT divisible by 2 or 3\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable number',
    'Step 3: Input number from user',
    'Step 4: Check if number % 2 == 0 (divisible by 2)',
    'Step 5: OR check if number % 3 == 0 (divisible by 3)',
    'Step 6: Use logical OR operator: ||',
    'Step 7: If either or both conditions are true, print divisible message',
    'Step 8: Else print NOT divisible message',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'number = 6',
      execution: [
        'Check: 6 % 2 == 0?',
        'Result: TRUE',
        'Check: TRUE || (6 % 3 == 0)?',
        'Result: TRUE',
        'Print: "6 is divisible by 2 or 3 (or both)"'
      ],
      output: '6 is divisible by 2 or 3 (or both)'
    },
    {
      input: 'number = 5',
      execution: [
        'Check: 5 % 2 == 0?',
        'Result: FALSE',
        'Check: 5 % 3 == 0?',
        'Result: FALSE',
        'Check: FALSE || FALSE?',
        'Result: FALSE',
        'Print: "5 is NOT divisible by 2 or 3"'
      ],
      output: '5 is NOT divisible by 2 or 3'
    }
  ],

  output: `Enter a number: 6
6 is divisible by 2 or 3 (or both)

Enter a number: 5
5 is NOT divisible by 2 or 3`
};
