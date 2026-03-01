export const pointerProblem10 = {
  id: 'pointer_char_input',
  title: 'Problem 10: Character Input Using Pointer',
  description: 'Use pointer to input and print a character',
  cProgram: `#include <stdio.h>
int main() {
    char ch;
    char *ptr = &ch;
    printf("Enter a character: ");
    scanf("%c", ptr);
    printf("Character: %c\\n", *ptr);
    printf("ASCII value: %d\\n", (int)*ptr);
    return 0;
}`,
  stepByStep: ['Declare char variable', 'Create pointer to char', 'Input using scanf with pointer', 'Print character and ASCII value'],
  dryRun: [{input: 'A', execution: ['ptr->ch', 'ch = A'], output: 'Character: A\nASCII value: 65'}],
  output: 'Character and ASCII value'
};
