// Problem 5: Character Type Checker

export const switchCaseProblem5 = {
  id: 'character_type_checker',
  title: 'Problem 5: Character Type Checker',
  description: 'Identify if character is vowel, consonant, or digit using switch-case',
  
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char ch;
    
    printf("Enter a character: ");
    scanf("%c", &ch);
    
    switch(ch) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
        case 'A':
        case 'E':
        case 'I':
        case 'O':
        case 'U':
            printf("'%c' is a Vowel\\n", ch);
            break;
        default:
            if(isdigit(ch))
                printf("'%c' is a Digit\\n", ch);
            else if(isalpha(ch))
                printf("'%c' is a Consonant\\n", ch);
            else
                printf("'%c' is a Special Character\\n", ch);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and ctype.h headers',
    'Step 2: Declare variable: ch (char)',
    'Step 3: Input a character from user',
    'Step 4: Use switch-case to identify character type:',
    '   - Cases a,e,i,o,u (upper/lower): Vowel (fall-through)',
    '   - Default: Check if digit or consonant using isdigit/isalpha',
    'Step 5: Print the character type',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'ch = "a"',
      execution: [
        'Check: ch == "a"? TRUE',
        'Match vowel case',
        'Print: Vowel'
      ],
      output: "'a' is a Vowel"
    },
    {
      input: 'ch = "b"',
      execution: [
        'Check vowel cases (all FALSE)',
        'Execute default:',
        'Check isdigit("b")? FALSE',
        'Check isalpha("b")? TRUE',
        'Print: Consonant'
      ],
      output: "'b' is a Consonant"
    }
  ],

  output: `Enter a character: a
'a' is a Vowel

Enter a character: 5
'5' is a Digit`
};
