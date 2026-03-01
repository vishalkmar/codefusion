export const stringProblem13 = {
  id: 'count_words',
  title: 'Problem 13: Count Words in Sentence',
  description: 'Count total number of words in a sentence',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int i = 0, words = 0;
    
    printf("Enter a sentence: ");
    scanf("%[^\\n]", str);
    
    if(str[0] != ' ') {
        words = 1;
    }
    
    while(str[i] != '\\0') {
        if(str[i] == ' ' && str[i+1] != ' ' && str[i+1] != '\\0') {
            words++;
        }
        i++;
    }
    
    printf("Number of words: %d\\n", words);
    return 0;
}`,
  stepByStep: [
    'Take sentence input',
    'Initialize word count to 1 (if first char not space)',
    'Iterate through each character',
    'Count spaces followed by non-space character',
    'Each such space marks word boundary',
    'Print total word count'
  ],
  dryRun: [
    {
      input: '"Hello World Test String"',
      execution: [
        'First char not space: words=1',
        'Space before W: words=2',
        'Space before T: words=3',
        'Space before S: words=4'
      ],
      output: 'Number of words: 4'
    }
  ],
  output: 'Total word count in sentence'
};
