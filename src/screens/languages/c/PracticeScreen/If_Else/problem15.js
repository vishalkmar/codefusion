// Problem 15: Check a character is digit / not

export const ifElseProblem15 = {
  id: 'digit_check',
  title: 'Problem 15: Check A Character is Digit / Not',
  description: 'Check whether a given character is a digit (0-9) or not',
  
  cProgram: `#include <stdio.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    if (ch >= '0' && ch <= '9') {
        printf("%c is a DIGIT\\n", ch);
    }
    else {
        printf("%c is NOT a digit\\n", ch);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare character variable ch',
    'Step 3: Input character from user',
    'Step 4: Check if character is in range 0-9',
    'Step 5: ASCII values: 0(48) to 9(57)',
    'Step 6: If condition is true, print "is a DIGIT"',
    'Step 7: Else print "is NOT a digit"',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = 5',
      execution: [
        'Check: 5 >= \'0\' && 5 <= \'9\'?',
        'Result: TRUE',
        'Print: "5 is a DIGIT"'
      ],
      output: '5 is a DIGIT'
    },
    {
      input: 'ch = A',
      execution: [
        'Check: A >= \'0\' && A <= \'9\'?',
        'Result: FALSE',
        'Print: "A is NOT a digit"'
      ],
      output: 'A is NOT a digit'
    }
  ],

  output: `Enter a character: 5
5 is a DIGIT

Enter a character: A
A is NOT a digit`
};
