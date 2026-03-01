export const basicProblem16 = {
  id: 'uppercase_lowercase_check',
  title: 'Problem 16: Uppercase or Lowercase Check',
  description: 'Input a character and check if it is uppercase or lowercase',
  cProgram: `#include <stdio.h>
int main() {
    char ch;
    printf("Enter a character: ");
    scanf("%c", &ch);
    if(ch >= 'A' && ch <= 'Z')
        printf("Uppercase\\n");
    else if(ch >= 'a' && ch <= 'z')
        printf("Lowercase\\n");
    else
        printf("Not a letter\\n");
    return 0;
}`,
  stepByStep: ['Read a character', 'Check if between A-Z (uppercase)', 'Check if between a-z (lowercase)', 'Otherwise not a letter'],
  dryRun: [{input: 'M', execution: ['M >= A && M <= Z is true'], output: 'Uppercase'}],
  output: 'Character case type'
};
