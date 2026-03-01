// Problem 5: Count Digits, Alphabets, Special Characters

export const stringProblem5 = {
  id: 'count_char_types',
  title: 'Problem 5: Count Digits, Alphabets, Special Characters',
  description: 'Count number of digits, alphabets, and special characters',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int digits = 0, alphabets = 0, special = 0;
    
    printf("Enter a string: ");
    gets(str);
    
    for(int i = 0; str[i] != '\\0'; i++) {
        if(isdigit(str[i]))
            digits++;
        else if(isalpha(str[i]))
            alphabets++;
        else
            special++;
    }
    
    printf("Digits: %d\\n", digits);
    printf("Alphabets: %d\\n", alphabets);
    printf("Special Characters: %d\\n", special);
    
    return 0;
}`,
  stepByStep: ['Check if digit', 'Check if alphabet', 'Count as special character'],
  dryRun: [{ input: 'str = "Hello123!@"', execution: ['Digits: 1,2,3 = 3', 'Alphabets: H,e,l,l,o = 5', 'Special: !,@ = 2'], output: 'Digits: 3\nAlphabets: 5\nSpecial Characters: 2' }],
  output: `Enter a string: Hello123!@
Digits: 3
Alphabets: 5
Special Characters: 2`
};
