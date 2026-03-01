export const stringProblem18 = {
  id: 'remove_character',
  title: 'Problem 18: Remove Specific Character',
  description: 'Remove all occurrences of a specific character from string',
  cProgram: `#include <stdio.h>

int main() {
    char str[100], ch, result[100];
    int i = 0, j = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    printf("Enter character to remove: ");
    scanf(" %c", &ch);
    
    while(str[i] != '\\0') {
        if(str[i] != ch) {
            result[j] = str[i];
            j++;
        }
        i++;
    }
    result[j] = '\\0';
    
    printf("String after removal: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Take character to remove',
    'Iterate through string',
    'Copy only non-matching characters',
    'Skip matching characters',
    'Print result'
  ],
  dryRun: [
    {
      input: 'str="hello world" ch="l"',
      execution: [
        'h: h != l, copy',
        'e: e != l, copy',
        'l: l = l, skip',
        'l: l = l, skip',
        'o: o != l, copy',
        '... continue'
      ],
      output: 'String after removal: heo word'
    }
  ],
  output: 'Character removed from string'
};
