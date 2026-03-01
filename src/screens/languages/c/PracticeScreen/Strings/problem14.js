export const stringProblem14 = {
  id: 'char_frequency',
  title: 'Problem 14: Character Frequency',
  description: 'Find frequency of each character in a string',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int freq[256] = {0};
    int i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        freq[(unsigned char)str[i]]++;
        i++;
    }
    
    printf("Character frequencies:\\n");
    for(i = 0; i < 256; i++) {
        if(freq[i] > 0) {
            printf("'%c': %d\\n", i, freq[i]);
        }
    }
    
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Create frequency array for all ASCII characters',
    'Iterate through string and increment frequency',
    'Display characters with their frequencies',
    'Skip characters with zero frequency'
  ],
  dryRun: [
    {
      input: '"hello"',
      execution: [
        'h: freq[h]=1',
        'e: freq[e]=1', 
        'l: freq[l]=1, then freq[l]=2',
        'o: freq[o]=1'
      ],
      output: 'h: 1, e: 1, l: 2, o: 1'
    }
  ],
  output: 'Frequency of each character'
};
