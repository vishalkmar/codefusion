// Problem 14: Check a character is uppercase / lowercase

export const ifElseProblem14 = {
  id: 'case_check',
  title: 'Problem 14: Check A Character is Uppercase / Lowercase',
  description: 'Determine whether a character is uppercase or lowercase',
  
  cProgram: `#include <stdio.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    if (ch >= 'A' && ch <= 'Z') {
        printf("%c is UPPERCASE\\n", ch);
    }
    else if (ch >= 'a' && ch <= 'z') {
        printf("%c is LOWERCASE\\n", ch);
    }
    else {
        printf("%c is NOT an alphabet\\n", ch);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare character variable ch',
    'Step 3: Input character from user',
    'Step 4: Check if character is in range A-Z (uppercase)',
    'Step 5: If true, print "is UPPERCASE"',
    'Step 6: Else check if character is in range a-z (lowercase)',
    'Step 7: If true, print "is LOWERCASE"',
    'Step 8: Else print "is NOT an alphabet"',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = X',
      execution: [
        'Check: X >= \'A\' && X <= \'Z\'?',
        'Result: TRUE',
        'Print: "X is UPPERCASE"'
      ],
      output: 'X is UPPERCASE'
    },
    {
      input: 'ch = x',
      execution: [
        'Check: x >= \'A\' && x <= \'Z\'?',
        'Result: FALSE',
        'Check: x >= \'a\' && x <= \'z\'?',
        'Result: TRUE',
        'Print: "x is LOWERCASE"'
      ],
      output: 'x is LOWERCASE'
    }
  ],

  output: `Enter a character: X
X is UPPERCASE

Enter a character: x
x is LOWERCASE`
};
