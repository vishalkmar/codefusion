export const stringProblem20 = {
  id: 'sort_string_chars',
  title: 'Problem 20: Sort Characters in String',
  description: 'Sort all characters in a string in alphabetical order',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int i, j, n;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    
    n = strlen(str);
    
    for(i = 0; i < n - 1; i++) {
        for(j = 0; j < n - i - 1; j++) {
            if(str[j] > str[j+1]) {
                char temp = str[j];
                str[j] = str[j+1];
                str[j+1] = temp;
            }
        }
    }
    
    printf("Sorted string: %s\\n", str);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Get string length',
    'Use bubble sort algorithm',
    'Compare adjacent characters',
    'Swap if in wrong order',
    'Print sorted string'
  ],
  dryRun: [
    {
      input: '"hello"',
      execution: [
        'Initial: h e l l o',
        'Compare adjacent pairs: e h l l o',
        'Continue sorting: e h l l o',
        'Final: e h l l o'
      ],
      output: 'Sorted string: ehllo'
    }
  ],
  output: 'Characters sorted alphabetically'
};
