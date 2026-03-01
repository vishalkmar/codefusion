export const stringProblem33 = {
  id: 'count_digits_in_string',
  title: 'Problem 33: Count Digits in String',
  description: 'Count how many digits are present in a string',
  cProgram: `#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int count = 0, i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(isdigit(str[i])) {
            count++;
        }
        i++;
    }
    
    printf("Number of digits: %d\\n", count);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Initialize digit counter',
    'Iterate through each character',
    'Check if character is a digit',
    'Increment counter if digit found',
    'Print total count'
  ],
  dryRun: [
    {
      input: '"abc123def456"',
      execution: [
        'a: not digit',
        'b, c: not digits',
        '1, 2, 3: digits, count=3',
        'd, e, f: not digits',
        '4, 5, 6: digits, count=6'
      ],
      output: 'Number of digits: 6'
    }
  ],
  output: 'Total digit count'
};
