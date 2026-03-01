export const stringProblem30 = {
  id: 'count_punctuation',
  title: 'Problem 30: Count Punctuation Marks',
  description: 'Count total number of punctuation marks in a string',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[200];
    int count = 0, i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(ispunct(str[i])) {
            count++;
        }
        i++;
    }
    
    printf("Number of punctuation marks: %d\\n", count);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Initialize punctuation counter',
    'Iterate through each character',
    'Check if character is punctuation',
    'Increment counter if found',
    'Print total count'
  ],
  dryRun: [
    {
      input: '"Hello, World! How are you?"',
      execution: [
        'H: not punct',
        '...: e, l, l, o: not punct',
        ',: punct, count=1',
        '...: W, o, r, l, d: not punct',
        '!: punct, count=2',
        '...',
        '?: punct, count=3'
      ],
      output: 'Number of punctuation marks: 3'
    }
  ],
  output: 'Total punctuation count'
};
