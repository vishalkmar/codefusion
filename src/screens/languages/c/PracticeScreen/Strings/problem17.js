export const stringProblem17 = {
  id: 'replace_character',
  title: 'Problem 17: Replace a Character',
  description: 'Replace all occurrences of a character with another character',
  cProgram: `#include <stdio.h>

int main() {
    char str[100], old, new;
    int i = 0;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    printf("Enter character to replace: ");
    scanf(" %c", &old);
    printf("Enter replacement character: ");
    scanf(" %c", &new);
    
    while(str[i] != '\\0') {
        if(str[i] == old) {
            str[i] = new;
        }
        i++;
    }
    
    printf("Modified string: %s\\n", str);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take old character to find',
    'Take new character for replacement',
    'Iterate through string',
    'Replace each occurrence',
    'Print modified string'
  ],
  dryRun: [
    {
      input: 'str="hello" old="l" new="x"',
      execution: [
        'h: h != l',
        'e: e != l',
        'l: l = l, replace with x',
        'l: l = l, replace with x',
        'o: o != l'
      ],
      output: 'Modified string: hexxo'
    }
  ],
  output: 'Character replaced in string'
};
