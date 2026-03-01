export const stringProblem40 = {
  id: 'mask_password',
  title: 'Problem 40: Mask Password String',
  description: 'Replace all characters with asterisks except first and last',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char password[100];
    int len, i;
    
    printf("Enter password: ");
    scanf("%99s", password);
    
    len = strlen(password);
    
    printf("Masked password: %c", password[0]);
    
    for(i = 1; i < len - 1; i++) {
        printf("*");
    }
    
    printf("%c\\n", password[len-1]);
    
    return 0;
}`,
  stepByStep: [
    'Take password input',
    'Get length of password',
    'Print first character',
    'Print asterisks for middle characters',
    'Print last character',
    'Show masked password'
  ],
  dryRun: [
    {
      input: '"password123"',
      execution: [
        'Length: 12',
        'First: p',
        'Middle (len-2): 10 asterisks',
        'Last: 3'
      ],
      output: 'Masked password: p**********3'
    }
  ],
  output: 'Masked password display'
};
