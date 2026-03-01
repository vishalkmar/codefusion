export const basicProblem17 = {
  id: 'char_type_check',
  title: 'Problem 17: Alphabet, Digit or Special Character',
  description: 'Input a character and check if it is alphabet, digit or special character',
  cProgram: `#include <stdio.h>
int main() {
    char ch;
    printf("Enter a character: ");
    scanf("%c", &ch);
    if((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'))
        printf("Alphabet\\n");
    else if(ch >= '0' && ch <= '9')
        printf("Digit\\n");
    else
        printf("Special character\\n");
    return 0;
}`,
  stepByStep: ['Read a character', 'Check if alphabet (a-z or A-Z)', 'Check if digit (0-9)', 'Otherwise special character'],
  dryRun: [{input: '7', execution: ['7 >= 0 && 7 <= 9 is true'], output: 'Digit'}],
  output: 'Character type'
};
