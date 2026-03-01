// Problem 5: Check Even or Odd

export const functionProblem5 = {
  id: 'check_even_odd',
  title: 'Problem 5: Check Even or Odd',
  description: 'Create a function to check if a number is even or odd',
  
  cProgram: `#include <stdio.h>

void checkEvenOdd(int num) {
    if(num % 2 == 0)
        printf("%d is EVEN\\n", num);
    else
        printf("%d is ODD\\n", num);
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    checkEvenOdd(n);
    return 0;
}`,
  
  stepByStep: [
    'Define function checkEvenOdd(int num)',
    'Check if num % 2 == 0',
    'If true, number is even',
    'If false, number is odd',
    'Print appropriate message'
  ],
  
  dryRun: [
    {
      input: '8',
      execution: [
        'n = 8',
        'Call checkEvenOdd(8)',
        '8 % 2 = 0 (true)',
        'Print: 8 is EVEN'
      ],
      output: '8 is EVEN'
    }
  ],
  
  output: 'Even or Odd status'
};
