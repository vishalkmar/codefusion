export const stringProblem39 = {
  id: 'check_email_format',
  title: 'Problem 39: Validate Email Format',
  description: 'Check if a string is a valid email format',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char email[100];
    int atPos = -1, dotPos = -1, i = 0, valid = 1;
    
    printf("Enter email: ");
    scanf("%99s", email);
    
    for(i = 0; email[i] != '\\0'; i++) {
        if(email[i] == '@') atPos = i;
        if(email[i] == '.') dotPos = i;
    }
    
    if(atPos == -1 || dotPos == -1 || atPos >= dotPos || atPos == 0) {
        valid = 0;
    }
    
    if(valid) {
        printf("Valid email format\\n");
    }
    else {
        printf("Invalid email format\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take email input',
    'Find position of @ symbol',
    'Find position of . symbol',
    'Check @ exists and is before .',
    'Check @ is not at start',
    'Check . exists after @',
    'Print validity'
  ],
  dryRun: [
    {
      input: '"user@example.com"',
      execution: [
        'Find @: position 4',
        'Find .: position 12',
        '@Pos(4) < dotPos(12) ✓',
        '@Pos != 0 ✓'
      ],
      output: 'Valid email format'
    }
  ],
  output: 'Email format validation'
};
