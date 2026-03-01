// Problem 3: Check number is even / odd

export const ifElseProblem3 = {
  id: 'even_odd',
  title: 'Problem 3: Check Number is Even / Odd',
  description: 'Determine whether a given number is even or odd using modulo operator',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number % 2 == 0) {
        printf("%d is an EVEN number\\n", number);
    }
    else {
        printf("%d is an ODD number\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h for input/output operations',
    'Step 2: Declare integer variable number',
    'Step 3: Ask user to enter a number',
    'Step 4: Read number using scanf()',
    'Step 5: Use modulo operator (%) to find remainder when divided by 2',
    'Step 6: If remainder is 0 (number % 2 == 0), number is EVEN',
    'Step 7: Otherwise, in the else block, number is ODD',
    'Step 8: Print appropriate message',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'number = 10',
      execution: [
        'Calculate: 10 % 2',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Execute if block',
        'Print: "10 is an EVEN number"'
      ],
      output: '10 is an EVEN number'
    },
    {
      input: 'number = 7',
      execution: [
        'Calculate: 7 % 2',
        'Remainder: 1',
        'Check: 1 == 0?',
        'Result: FALSE',
        'Execute else block',
        'Print: "7 is an ODD number"'
      ],
      output: '7 is an ODD number'
    },
    {
      input: 'number = -4',
      execution: [
        'Calculate: -4 % 2',
        'Remainder: 0',
        'Check: 0 == 0?',
        'Result: TRUE',
        'Execute if block',
        'Print: "-4 is an EVEN number"'
      ],
      output: '-4 is an EVEN number'
    }
  ],

  output: `Enter a number: 10
10 is an EVEN number

Enter a number: 7
7 is an ODD number

Enter a number: -4
-4 is an EVEN number`
};
