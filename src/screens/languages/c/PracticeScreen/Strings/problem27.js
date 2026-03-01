export const stringProblem27 = {
  id: 'insert_character',
  title: 'Problem 27: Insert Character at Position',
  description: 'Insert a character at a specific position in string',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100], result[100];
    int position, i = 0, j = 0;
    char ch;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    printf("Enter position to insert: ");
    scanf("%d", &position);
    printf("Enter character to insert: ");
    scanf(" %c", &ch);
    
    for(i = 0; i < position && str[i] != '\\0'; i++) {
        result[j++] = str[i];
    }
    
    result[j++] = ch;
    
    for(; str[i] != '\\0'; i++) {
        result[j++] = str[i];
    }
    result[j] = '\\0';
    
    printf("Modified string: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take position and character',
    'Copy characters before position',
    'Insert new character at position',
    'Copy remaining characters',
    'Add null terminator'
  ],
  dryRun: [
    {
      input: 'str="hello" pos=2 ch="x"',
      execution: [
        'Copy h (i=0)',
        'Copy e (i=1)',
        'Insert x at position 2',
        'Copy l (i=2)',
        'Copy l (i=3)',
        'Copy o (i=4)'
      ],
      output: 'Modified string: hexllo'
    }
  ],
  output: 'Character inserted at position'
};
