export const stringProblem37 = {
  id: 'substring_count',
  title: 'Problem 37: Count Substring Occurrences',
  description: 'Count how many times a substring appears in a string',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[200], substr[100];
    int count = 0, i = 0, j = 0;
    
    printf("Enter main string: ");
    scanf("%[^\\n]", str);
    getchar();
    printf("Enter substring: ");
    scanf("%99s", substr);
    
    for(i = 0; str[i] != '\\0'; i++) {
        j = 0;
        while(str[i+j] == substr[j] && substr[j] != '\\0') {
            j++;
        }
        if(substr[j] == '\\0') {
            count++;
        }
    }
    
    printf("Substring appears %d times\\n", count);
    return 0;
}`,
  stepByStep: [
    'Take main string',
    'Take substring to search',
    'Iterate through main string',
    'At each position, try to match substring',
    'If full substring matches, increment count',
    'Continue from next position',
    'Print total occurrences'
  ],
  dryRun: [
    {
      input: 'str="aabaacaadaaba" substr="aa"',
      execution: [
        'i=0: aa found, count=1',
        'i=1: ab not match',
        'i=3: aa found, count=2',
        'i=5: aa found, count=3',
        '... continue'
      ],
      output: 'Substring appears 3 times'
    }
  ],
  output: 'Count of substring occurrences'
};
