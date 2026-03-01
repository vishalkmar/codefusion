export const basicProblem15 = {
  id: 'vowel_consonant_check',
  title: 'Problem 15: Vowel or Consonant Check',
  description: 'Input a character and check if it is a vowel or consonant',
  cProgram: `#include <stdio.h>
#include <ctype.h>
int main() {
    char ch;
    printf("Enter a character: ");
    scanf("%c", &ch);
    ch = tolower(ch);
    if(ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
        printf("Vowel\\n");
    else if((ch >= 'a' && ch <= 'z'))
        printf("Consonant\\n");
    else
        printf("Not a letter\\n");
    return 0;
}`,
  stepByStep: ['Read a character', 'Convert to lowercase', 'Check if vowel (a, e, i, o, u)', 'Check if consonant', 'Otherwise not a letter'],
  dryRun: [{input: 'A', execution: ['Convert to a', 'a is a vowel'], output: 'Vowel'}],
  output: 'Vowel or consonant'
};
