// Problem 3: Check if String is Palindrome

export const stringProblem3 = {
  id: 'string_palindrome',
  title: 'Problem 3: Check Palindrome String',
  description: 'Check if a string is palindrome (reads same forwards and backwards)',
  cProgram: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char str[100];
    int is_palindrome = 1;
    int length;
    
    printf("Enter a string: ");
    gets(str);
    
    length = strlen(str);
    
    for(int i = 0; i < length / 2; i++) {
        if(tolower(str[i]) != tolower(str[length - 1 - i])) {
            is_palindrome = 0;
            break;
        }
    }
    
    if(is_palindrome)
        printf("String is a palindrome\\n");
    else
        printf("String is NOT a palindrome\\n");
    
    return 0;
}`,
  stepByStep: ['Get string from user', 'Compare first with last', 'Compare second with second-last', 'Continue until middle', 'Print result'],
  dryRun: [{ input: 'str = "Racecar"', execution: ['R==r? YES (case insensitive)', 'a==a? YES', 'c==c? YES'], output: 'String is a palindrome' }],
  output: `Enter a string: Racecar
String is a palindrome`
};
