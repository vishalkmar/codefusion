export const stringProblem25 = {
  id: 'most_frequent_char',
  title: 'Problem 25: Most Frequent Character',
  description: 'Find the character that appears maximum times',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int freq[256] = {0};
    int i = 0, maxFreq = 0;
    char mostFrequent;
    
    printf("Enter a string: ");
    scanf("%99s", str);
    
    for(i = 0; str[i] != '\\0'; i++) {
        freq[(unsigned char)str[i]]++;
    }
    
    for(i = 0; i < 256; i++) {
        if(freq[i] > maxFreq) {
            maxFreq = freq[i];
            mostFrequent = i;
        }
    }
    
    printf("Most frequent character: '%c' (appears %d times)\\n", mostFrequent, maxFreq);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Count frequency of all characters',
    'Find character with maximum frequency',
    'Track highest frequency value',
    'Identify that character',
    'Print character and frequency'
  ],
  dryRun: [
    {
      input: '"programming"',
      execution: [
        'Count frequencies: p=1, r=2, o=1, g=2, a=1, m=2, i=1, n=1',
        'Maximum frequency: 2',
        'Characters with freq 2: r, g, m'
      ],
      output: 'Most frequent character: r (appears 2 times)'
    }
  ],
  output: 'Most frequent character'
};
