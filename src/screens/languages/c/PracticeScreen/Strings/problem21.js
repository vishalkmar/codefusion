export const stringProblem21 = {
  id: 'find_largest_word',
  title: 'Problem 21: Find Largest Word',
  description: 'Find the longest word in a sentence',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char sentence[200], word[100];
    int maxLen = 0, currentLen = 0, i = 0, j = 0;
    char largestWord[100];
    
    printf("Enter a sentence: ");
    scanf("%[^\\n]", sentence);
    
    for(i = 0; i <= strlen(sentence); i++) {
        if(sentence[i] == ' ' || sentence[i] == '\\0') {
            if(currentLen > maxLen) {
                maxLen = currentLen;
                strncpy(largestWord, word, currentLen);
                largestWord[currentLen] = '\\0';
            }
            currentLen = 0;
            j = 0;
        }
        else {
            word[j++] = sentence[i];
            currentLen++;
        }
    }
    
    printf("Largest word: %s (length: %d)\\n", largestWord, maxLen);
    return 0;
}`,
  stepByStep: [
    'Take sentence input',
    'Iterate character by character',
    'Build words until space',
    'Track length of each word',
    'Keep longest word and its length',
    'Print largest word'
  ],
  dryRun: [
    {
      input: '"The quick brown fox"',
      execution: [
        'word="The" len=3, max=3',
        'word="quick" len=5, max=5',
        'word="brown" len=5, max=5',
        'word="fox" len=3'
      ],
      output: 'Largest word: quick (length: 5)'
    }
  ],
  output: 'Longest word in sentence'
};
