export const stringProblem22 = {
  id: 'find_smallest_word',
  title: 'Problem 22: Find Smallest Word',
  description: 'Find the shortest word in a sentence',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char sentence[200], word[100];
    int minLen = 1000, currentLen = 0, i = 0, j = 0;
    char smallestWord[100];
    
    printf("Enter a sentence: ");
    scanf("%[^\\n]", sentence);
    
    for(i = 0; i <= strlen(sentence); i++) {
        if(sentence[i] == ' ' || sentence[i] == '\\0') {
            if(currentLen > 0 && currentLen < minLen) {
                minLen = currentLen;
                strncpy(smallestWord, word, currentLen);
                smallestWord[currentLen] = '\\0';
            }
            currentLen = 0;
            j = 0;
        }
        else {
            word[j++] = sentence[i];
            currentLen++;
        }
    }
    
    printf("Smallest word: %s (length: %d)\\n", smallestWord, minLen);
    return 0;
}`,
  stepByStep: [
    'Take sentence input',
    'Iterate through characters',
    'Build words between spaces',
    'Track minimum length',
    'Keep smallest word',
    'Print result'
  ],
  dryRun: [
    {
      input: '"The quick brown fox"',
      execution: [
        'word="The" len=3, min=3',
        'word="quick" len=5',
        'word="brown" len=5',
        'word="fox" len=3'
      ],
      output: 'Smallest word: The (length: 3)'
    }
  ],
  output: 'Shortest word in sentence'
};
