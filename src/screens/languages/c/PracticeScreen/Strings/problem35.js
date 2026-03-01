export const stringProblem35 = {
  id: 'check_alphabets_only',
  title: 'Problem 35: Check if String Has Only Alphabets',
  description: 'Verify if a string contains only alphabetic characters',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int i = 0, onlyAlpha = 1;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    
    while(str[i] != '\\0') {
        if(!isalpha(str[i])) {
            onlyAlpha = 0;
            break;
        }
        i++;
    }
    
    if(onlyAlpha) {
        printf("String contains only alphabets\\n");
    }
    else {
        printf("String contains non-alphabetic characters\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Iterate through each character',
    'Check if character is alphabetic',
    'If non-alphabetic found, mark as false',
    'Exit early if violation found',
    'Print result'
  ],
  dryRun: [
    {
      input: '"hello"',
      execution: [
        'h: isalpha ✓',
        'e: isalpha ✓',
        'l: isalpha ✓',
        'l: isalpha ✓',
        'o: isalpha ✓'
      ],
      output: 'String contains only alphabets'
    }
  ],
  output: 'Alphabets-only validation'
};
