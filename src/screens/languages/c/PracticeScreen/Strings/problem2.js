// Problem 2: Reverse a String

export const stringProblem2 = {
  id: 'reverse_string',
  title: 'Problem 2: Reverse a String',
  description: 'Reverse the input string and print it',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100], reversed[100];
    int length = 0;
    
    printf("Enter a string: ");
    gets(str);
    
    for(int i = 0; str[i] != '\\0'; i++)
        length++;
    
    for(int i = 0; i < length; i++)
        reversed[i] = str[length - 1 - i];
    reversed[length] = '\\0';
    
    printf("Reversed string: %s\\n", reversed);
    return 0;
}`,
  stepByStep: ['Find string length', 'Loop from last to first character', 'Copy to reversed array', 'Add null terminator'],
  dryRun: [{ input: 'str = "Hello"', execution: ['Reverse: H->o, e->l, l->l, l->e, o->H'], output: 'Reversed string: olleH' }],
  output: `Enter a string: Hello
Reversed string: olleH`
};
