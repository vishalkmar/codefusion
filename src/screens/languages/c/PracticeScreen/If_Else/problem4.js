// Problem 4: Check divisible by 5 or not

export const ifElseProblem4 = {
  id: 'divisible_by_5',
  title: 'Problem 4: Check Divisible by 5 or Not',
  description: 'Check whether a given number is divisible by 5',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number % 5 == 0) {
        printf("%d is divisible by 5\\n", number);
    }
    else {
        printf("%d is NOT divisible by 5\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable number',
    'Step 3: Prompt user to enter a number',
    'Step 4: Read number using scanf()',
    'Step 5: Calculate remainder using modulo operator: number % 5',
    'Step 6: If remainder is 0, number is divisible by 5',
    'Step 7: Otherwise, number is NOT divisible by 5',
    'Step 8: Display appropriate message',
    'Step 9: Exit program'
  ],

  dryRun: [
    {
      input: 'number = 25',
      execution: [
        'Calculate: 25 % 5',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Execute if block',
        'Print: "25 is divisible by 5"'
      ],
      output: '25 is divisible by 5'
    },
    {
      input: 'number = 17',
      execution: [
        'Calculate: 17 % 5',
        'Remainder: 2',
        'Check: 2 == 0?',
        'Result: FALSE',
        'Execute else block',
        'Print: "17 is NOT divisible by 5"'
      ],
      output: '17 is NOT divisible by 5'
    },
    {
      input: 'number = 0',
      execution: [
        'Calculate: 0 % 5',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Execute if block',
        'Print: "0 is divisible by 5"'
      ],
      output: '0 is divisible by 5'
    }
  ],

  output: `Enter a number: 25
25 is divisible by 5

Enter a number: 17
17 is NOT divisible by 5

Enter a number: 0
0 is divisible by 5`
};
