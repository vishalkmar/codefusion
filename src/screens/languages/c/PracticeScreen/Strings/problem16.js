export const stringProblem16 = {
  id: 'last_occurrence',
  title: 'Problem 16: Last Occurrence of Character',
  description: 'Find the last position of a character in a string',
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
        }
        i++;
    }
    
    if(position != -1) {
        printf("Last occurrence at position: %d\\n", position);
    }
    else {
        printf("Character not found\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take character to find',
    'Iterate through entire string',
    'Keep updating position whenever character found',
    'Final position value is last occurrence',
    'Print last position'
  ],
  dryRun: [
    {
      input: 'str="programming" ch="g"',
      execution: [
        'i=3: g found, position=3',
        'i=4-7: no match',
        'i=8: g found, position=8',
        'i=9-12: no match',
        'End: position=8'
      ],
      output: 'Last occurrence at position: 8'
    }
  ],
  output: 'Position of last occurrence'
};
