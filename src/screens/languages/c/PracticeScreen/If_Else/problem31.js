// Problem 31: Check character: alphabet/digit/special character

export const ifElseProblem31 = {
  id: 'character_classification',
  title: 'Problem 31: Check Character: Alphabet/Digit/Special Character',
  description: 'Classify a character into alphabet, digit, or special character',
  
  cProgram: `#include <stdio.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        printf("%c is an ALPHABET\\n", ch);
    }
    else if (ch >= '0' && ch <= '9') {
        printf("%c is a DIGIT\\n", ch);
    }
    else {
        printf("%c is a SPECIAL CHARACTER\\n", ch);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare character variable ch',
    'Step 3: Input character from user',
    'Step 4: Check if character is alphabet (a-z or A-Z)',
    'Step 5: If yes, print "is an ALPHABET"',
    'Step 6: Else check if character is digit (0-9)',
    'Step 7: If yes, print "is a DIGIT"',
    'Step 8: Else print "is a SPECIAL CHARACTER"',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = g',
      execution: [
        'Check: (g >= a && g <= z)? TRUE',
        'Print: "g is an ALPHABET"'
      ],
      output: 'g is an ALPHABET'
    },
    {
      input: 'ch = 3',
      execution: [
        'Check: alphabet? FALSE',
        'Check: 3 >= 0 && 3 <= 9? TRUE',
        'Print: "3 is a DIGIT"'
      ],
      output: '3 is a DIGIT'
    }
  ],

  output: `Enter a character: g
g is an ALPHABET

Enter a character: 3
3 is a DIGIT`
};
