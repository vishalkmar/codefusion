export const stringProblem28 = {
  id: 'delete_character_at_pos',
  title: 'Problem 28: Delete Character at Position',
  description: 'Delete the character at a specific position',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100], result[100];
    int position, i = 0, j = 0;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    printf("Enter position to delete (0-based): ");
    scanf("%d", &position);
    
    for(i = 0; str[i] != '\\0'; i++) {
        if(i != position) {
            result[j++] = str[i];
        }
    }
    result[j] = '\\0';
    
    printf("Modified string: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take position to delete',
    'Iterate through string',
    'Skip character at given position',
    'Copy all other characters',
    'Print result'
  ],
  dryRun: [
    {
      input: 'str="hello" pos=2',
      execution: [
        'i=0: h (not pos 2), copy',
        'i=1: e (not pos 2), copy',
        'i=2: l (is pos 2), skip',
        'i=3: l (not pos 2), copy',
        'i=4: o (not pos 2), copy'
      ],
      output: 'Modified string: helo'
    }
  ],
  output: 'Character deleted from string'
};
