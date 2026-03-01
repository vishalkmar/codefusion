export const stringProblem7 = {
  id: 'string_lowercase',
  title: 'Problem 7: Convert to Lowercase',
  description: 'Convert all uppercase characters in a string to lowercase without using tolower()',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(str[i] >= 'A' && str[i] <= 'Z') {
            str[i] = str[i] + 32;
        }
        i++;
    }
    
    printf("Lowercase string: %s\\n", str);
    return 0;
}`,
  stepByStep: [
    'Take a string input from user',
    'Iterate through each character',
    'Check if character is uppercase (A-Z)',
    'Convert uppercase to lowercase by adding 32 (ASCII difference)',
    'Print the converted string'
  ],
  dryRun: [
    {
      input: 'HELLO',
      execution: [
        'i=0: H (72) -> h (104) [72+32]',
        'i=1: E (69) -> e (101) [69+32]',
        'i=2: L (76) -> l (108) [76+32]',
        'i=3: L (76) -> l (108) [76+32]',
        'i=4: O (79) -> o (111) [79+32]'
      ],
      output: 'Lowercase string: hello'
    }
  ],
  output: 'Converts uppercase to lowercase'
};
