// Problem 20: Check number is 1-digit / 2-digit / 3-digit (simple range check)

export const ifElseProblem20 = {
  id: 'digit_range_check',
  title: 'Problem 20: Check Number is 1-Digit / 2-Digit / 3-Digit',
  description: 'Classify a number into 1-digit, 2-digit, or 3-digit categories',
  
  cProgram: `#include <stdio.h>

int main() {
    int number;
    
    printf("Enter a positive number: ");
    scanf("%d", &number);
    
    if (number >= 1 && number <= 9) {
        printf("%d is a 1-DIGIT number\\n", number);
    }
    else if (number >= 10 && number <= 99) {
        printf("%d is a 2-DIGIT number\\n", number);
    }
    else if (number >= 100 && number <= 999) {
        printf("%d is a 3-DIGIT number\\n", number);
    }
    else {
        printf("%d is more than 3-DIGIT number\\n", number);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable number',
    'Step 3: Input number from user',
    'Step 4: Check if number is between 1-9 (1-digit)',
    'Step 5: Check if number is between 10-99 (2-digit)',
    'Step 6: Check if number is between 100-999 (3-digit)',
    'Step 7: Else it is more than 3-digit',
    'Step 8: Print appropriate message',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'number = 5',
      execution: [
        'Check: 5 >= 1 && 5 <= 9?',
        'Result: TRUE',
        'Print: "5 is a 1-DIGIT number"'
      ],
      output: '5 is a 1-DIGIT number'
    },
    {
      input: 'number = 45',
      execution: [
        'Check: 45 >= 1 && 45 <= 9?',
        'Result: FALSE',
        'Check: 45 >= 10 && 45 <= 99?',
        'Result: TRUE',
        'Print: "45 is a 2-DIGIT number"'
      ],
      output: '45 is a 2-DIGIT number'
    },
    {
      input: 'number = 500',
      execution: [
        'Check: 500 is in 1-digit range? FALSE',
        'Check: 500 is in 2-digit range? FALSE',
        'Check: 500 >= 100 && 500 <= 999?',
        'Result: TRUE',
        'Print: "500 is a 3-DIGIT number"'
      ],
      output: '500 is a 3-DIGIT number'
    }
  ],

  output: `Enter a positive number: 5
5 is a 1-DIGIT number

Enter a positive number: 45
45 is a 2-DIGIT number

Enter a positive number: 500
500 is a 3-DIGIT number`
};
