export const stringProblem26 = {
  id: 'remove_duplicates',
  title: 'Problem 26: Remove Duplicate Characters',
  description: 'Remove all duplicate characters from a string',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100], result[100];
    int freq[256] = {0};
    int i = 0, j = 0;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    
    for(i = 0; str[i] != '\\0'; i++) {
        if(freq[(unsigned char)str[i]] == 0) {
            result[j++] = str[i];
            freq[(unsigned char)str[i]] = 1;
        }
    }
    result[j] = '\\0';
    
    printf("String without duplicates: %s\\n", result);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Use frequency array to track seen characters',
    'Iterate through original string',
    'Add character only if not seen before',
    'Mark character as seen',
    'Print result'
  ],
  dryRun: [
    {
      input: '"mississippi"',
      execution: [
        'i: not seen, add, freq[i]=1',
        's: not seen, add, freq[s]=1',
        's: seen, skip',
        'i: seen, skip',
        's: seen, skip',
        '... continue'
      ],
      output: 'String without duplicates: misp'
    }
  ],
  output: 'String with unique characters only'
};
