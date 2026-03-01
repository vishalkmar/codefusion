export const stringProblem31 = {
  id: 'count_lines',
  title: 'Problem 31: Count Lines in Text',
  description: 'Count total number of lines in a multi-line text',
  cProgram: `#include <stdio.h>

int main() {
    char str[500];
    int lineCount = 1, i = 0;
    
    printf("Enter text (press Enter twice to end):\\n");
    fgets(str, sizeof(str), stdin);
    
    while(str[i] != '\\0') {
        if(str[i] == '\\n') {
            lineCount++;
        }
        i++;
    }
    
    printf("Number of lines: %d\\n", lineCount);
    return 0;
}`,
  stepByStep: [
    'Take multi-line text input',
    'Initialize line counter to 1',
    'Iterate through entire string',
    'Count newline characters',
    'Each newline indicates new line',
    'Print total line count'
  ],
  dryRun: [
    {
      input: '"Hello\\nWorld\\nTest"',
      execution: [
        'Initial: lineCount=1',
        'First \\n: lineCount=2',
        'Second \\n: lineCount=3'
      ],
      output: 'Number of lines: 3'
    }
  ],
  output: 'Total line count'
};
