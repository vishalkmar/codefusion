// Problem 16: Check number is multiple of 3 and 7 or not

export const ifElseProblem16 = {
  id: 'multiple_3_7',
  title: 'Problem 16: Check Number is Multiple of 3 and 7 or Not',
  description: 'Check if a number is a multiple of both 3 and 7',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    if (number % 3 == 0 && number % 7 == 0) {
        printf("%d is a multiple of both 3 AND 7\\n", number);
    }
    else {
        printf("%d is NOT a multiple of both 3 and 7\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable number',
    'Step 3: Input number from user',
    'Step 4: Check if number is divisible by 3: number % 3 == 0',
    'Step 5: AND check if number is divisible by 7: number % 7 == 0',
    'Step 6: Use logical AND operator to combine conditions',
    'Step 7: If both conditions are true, print "multiple of both 3 AND 7"',
    'Step 8: Else print "NOT a multiple of both 3 and 7"',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'number = 21',
      execution: [
        'Calculate: 21 % 3 = 0 (TRUE)',
        'Calculate: 21 % 7 = 0 (TRUE)',
        'Check: TRUE && TRUE?',
        'Result: TRUE',
        'Print: "21 is a multiple of both 3 AND 7"'
      ],
      output: '21 is a multiple of both 3 AND 7'
    },
    {
      input: 'number = 9',
      execution: [
        'Calculate: 9 % 3 = 0 (TRUE)',
        'Calculate: 9 % 7 = 2 (FALSE)',
        'Check: TRUE && FALSE?',
        'Result: FALSE',
        'Print: "9 is NOT a multiple of both 3 and 7"'
      ],
      output: '9 is NOT a multiple of both 3 and 7'
    }
  ],

  output: `Enter a number: 21
21 is a multiple of both 3 AND 7

Enter a number: 9
9 is NOT a multiple of both 3 and 7`
};
