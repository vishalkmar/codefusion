export const stringProblem29 = {
  id: 'reverse_words',
  title: 'Problem 29: Reverse Order of Words',
  description: 'Reverse the order of words in a sentence',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char sentence[200], words[20][100];
    int wordCount = 0, i = 0, j = 0;
    
    printf("Enter a sentence: ");
    scanf("%[^\\n]", sentence);
    
    for(i = 0; i <= strlen(sentence); i++) {
        if(sentence[i] == ' ' || sentence[i] == '\\0') {
            words[wordCount][j] = '\\0';
            if(j > 0) wordCount++;
            j = 0;
        }
        else {
            words[wordCount][j++] = sentence[i];
        }
    }
    
    printf("Reversed sentence: ");
    for(i = wordCount - 1; i >= 0; i--) {
        printf("%s ", words[i]);
    }
    printf("\\n");
    
    return 0;
}`,
  stepByStep: [
    'Take sentence input',
    'Split sentence into words',
    'Store words in 2D array',
    'Count total number of words',
    'Print words in reverse order'
  ],
  dryRun: [
    {
      input: '"Hello World Test"',
      execution: [
        'Word 1: Hello',
        'Word 2: World',
        'Word 3: Test',
        'Reverse output: Test World Hello'
      ],
      output: 'Reversed sentence: Test World Hello'
    }
  ],
  output: 'Words in reverse order'
};
