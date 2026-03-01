// Problem 13: Check a character is alphabet / not

export const ifElseProblem13 = {
  id: 'alphabet_check',
  title: 'Problem 13: Check A Character is Alphabet / Not',
  description: 'Check whether a given character is an alphabet or not',
  
  cProgram: `#include <stdio.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        printf("%c is an ALPHABET\\n", ch);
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
    'Step 4: Check if character is between a-z OR A-Z',
    'Step 5: Use ASCII value range: a(97)-z(122) or A(65)-Z(90)',
    'Step 6: If condition is true, print "is an ALPHABET"',
    'Step 7: Else print "is NOT an alphabet"',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = M',
      execution: [
        'Check: (M >= \'a\' && M <= \'z\') || (M >= \'A\' && M <= \'Z\')?',
        'First part: FALSE',
        'Second part: TRUE (M is between A-Z)',
        'Result: TRUE',
        'Print: "M is an ALPHABET"'
      ],
      output: 'M is an ALPHABET'
    },
    {
      input: 'ch = 9',
      execution: [
        'Check: (9 >= \'a\' && 9 <= \'z\') || (9 >= \'A\' && 9 <= \'Z\')?',
        'Both parts: FALSE',
        'Print: "9 is NOT an alphabet"'
      ],
      output: '9 is NOT an alphabet'
    }
  ],

  output: `Enter a character: M
M is an ALPHABET

Enter a character: 9
9 is NOT an alphabet`
};
