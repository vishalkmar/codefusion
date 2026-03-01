export const stringProblem32 = {
  id: 'string_to_integer',
  title: 'Problem 32: Convert String to Integer',
  description: 'Convert a numeric string to integer value',
  cProgram: `#include <stdio.h>

int main() {
    char str[50];
    int num = 0, i = 0, sign = 1;
    
    printf("Enter a numeric string: ");
    scanf("%49s", str);
    
    if(str[0] == '-') {
        sign = -1;
        i = 1;
    }
    
    while(str[i] != '\\0') {
        if(str[i] >= '0' && str[i] <= '9') {
            num = num * 10 + (str[i] - '0');
        }
        i++;
    }
    
    num *= sign;
    printf("Converted integer: %d\\n", num);
    return 0;
}`,
  stepByStep: [
    'Take numeric string input',
    'Check for negative sign',
    'Initialize number to 0',
    'Iterate through digits',
    'Convert each digit: subtract ASCII 48',
    'Build number using: num = num*10 + digit',
    'Apply sign and print result'
  ],
  dryRun: [
    {
      input: '"12345"',
      execution: [
        'num=0, i=0: digit=1, num=1',
        'i=1: digit=2, num=12',
        'i=2: digit=3, num=123',
        'i=3: digit=4, num=1234',
        'i=4: digit=5, num=12345'
      ],
      output: 'Converted integer: 12345'
    }
  ],
  output: 'String converted to integer'
};
