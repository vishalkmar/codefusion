// Problem 12: Check a character is vowel / consonant

export const ifElseProblem12 = {
  id: 'vowel_consonant_check',
  title: 'Problem 12: Check A Character is Vowel / Consonant',
  description: 'Determine whether a given character is a vowel or consonant',
  
  cProgram: `#include <stdio.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||
        ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') {
        printf("%c is a VOWEL\\n", ch);
    }
    else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        printf("%c is a CONSONANT\\n", ch);
    }
    else {
        printf("%c is NOT an alphabet\\n", ch);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare character variable ch',
    'Step 3: Input character from user using scanf()',
    'Step 4: Check if character is a vowel (a,e,i,o,u,A,E,I,O,U)',
    'Step 5: If yes, print "is a VOWEL"',
    'Step 6: Else check if character is between a-z OR A-Z',
    'Step 7: If yes, print "is a CONSONANT"',
    'Step 8: Else print "is NOT an alphabet"',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = a',
      execution: [
        'Check: ch == \'a\'?',
        'Result: TRUE',
        'Print: "a is a VOWEL"'
      ],
      output: 'a is a VOWEL'
    },
    {
      input: 'ch = b',
      execution: [
        'Check: ch is vowel?',
        'Result: FALSE',
        'Check: (b >= \'a\' && b <= \'z\')?',
        'Result: TRUE',
        'Print: "b is a CONSONANT"'
      ],
      output: 'b is a CONSONANT'
    },
    {
      input: 'ch = 5',
      execution: [
        'Check: ch is vowel?',
        'Result: FALSE',
        'Check: ch is alphabet?',
        'Result: FALSE',
        'Print: "5 is NOT an alphabet"'
      ],
      output: '5 is NOT an alphabet'
    }
  ],

  output: `Enter a character: a
a is a VOWEL

Enter a character: b
b is a CONSONANT

Enter a character: 5
5 is NOT an alphabet`
};
