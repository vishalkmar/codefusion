// Problem 6: Convert to Uppercase

export const stringProblem6 = {
  id: 'string_to_uppercase',
  title: 'Problem 6: Convert String to Uppercase',
  description: 'Convert all lowercase to uppercase',
  cProgram: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char str[100];
    
    printf("Enter a string: ");
    gets(str);
    
    for(int i = 0; str[i] != '\\0'; i++) {
        str[i] = toupper(str[i]);
    }
    
    printf("Uppercase: %s\\n", str);
    return 0;
}`,
  stepByStep: ['Read string', 'Loop through each character', 'Convert to uppercase using toupper()'],
  dryRun: [{ input: 'str = "Hello"', execution: ['H->H, e->E, l->L, l->L, o->O'], output: 'Uppercase: HELLO' }],
  output: `Enter a string: Hello
Uppercase: HELLO`
};
