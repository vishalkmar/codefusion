export const stringProblem15 = {
  id: 'first_occurrence',
  title: 'Problem 15: First Occurrence of Character',
  description: 'Find the first position of a character in a string',
  cProgram: `#include <stdio.h>

int main() {
    char str[100], ch;
    int i = 0, position = -1;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    printf("Enter character to find: ");
    scanf(" %c", &ch);
    
    while(str[i] != '\\0') {
        if(str[i] == ch) {
            position = i;
            break;
        }
        i++;
    }
    
    if(position != -1) {
        printf("First occurrence at position: %d\\n", position);
    }
    else {
        printf("Character not found\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take character to find',
    'Iterate from beginning',
    'Compare each character',
    'When found, record position and exit',
    'Print position or "not found"'
  ],
  dryRun: [
    {
      input: 'str="programming" ch="g"',
      execution: [
        'i=0: p != g',
        'i=1: r != g',
        '... continue',
        'i=3: g = g, position=3, break'
      ],
      output: 'First occurrence at position: 3'
    }
  ],
  output: 'Position of first occurrence'
};
