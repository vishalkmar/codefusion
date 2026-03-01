export const stringProblem34 = {
  id: 'is_valid_identifier',
  title: 'Problem 34: Check Valid Identifier',
  description: 'Check if a string is a valid C identifier',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[50];
    int i = 0, valid = 1;
    
    printf("Enter a string to check: ");
    scanf("%49s", str);
    
    if(!isalpha(str[0]) && str[0] != '_') {
        valid = 0;
    }
    else {
        for(i = 1; str[i] != '\\0'; i++) {
            if(!isalnum(str[i]) && str[i] != '_') {
                valid = 0;
                break;
            }
        }
    }
    
    if(valid) {
        printf("Valid identifier\\n");
    }
    else {
        printf("Invalid identifier\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Check first character (must be letter or _)',
    'Check remaining characters (letter, digit, or _)',
    'Mark invalid if any rule violated',
    'Print validity result'
  ],
  dryRun: [
    {
      input: '"var_123"',
      execution: [
        'v: isalpha ✓',
        'a: isalnum ✓',
        'r: isalnum ✓',
        '_: is underscore ✓',
        '1, 2, 3: isalnum ✓'
      ],
      output: 'Valid identifier'
    }
  ],
  output: 'Identifier validity check'
};
