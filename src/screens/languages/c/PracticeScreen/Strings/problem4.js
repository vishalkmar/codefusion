// Problem 4: Count Vowels and Consonants

export const stringProblem4 = {
  id: 'count_vowels_consonants',
  title: 'Problem 4: Count Vowels and Consonants',
  description: 'Count number of vowels and consonants in a string',
  cProgram: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char str[100];
    int vowels = 0, consonants = 0;
    
    printf("Enter a string: ");
    gets(str);
    
    for(int i = 0; str[i] != '\\0'; i++) {
        if(isalpha(str[i])) {
            char c = tolower(str[i]);
            if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')
                vowels++;
            else
                consonants++;
        }
    }
    
    printf("Vowels: %d\\n", vowels);
    printf("Consonants: %d\\n", consonants);
    
    return 0;
}`,
  stepByStep: ['Loop through each character', 'Check if alphabetic', 'Check if vowel or consonant', 'Increment appropriate counter'],
  dryRun: [{ input: 'str = "Hello World"', execution: ['Vowels: e, o, o = 3', 'Consonants: H, l, l, W, r, l, d = 7'], output: 'Vowels: 3\nConsonants: 7' }],
  output: `Enter a string: Hello World
Vowels: 3
Consonants: 7`
};
