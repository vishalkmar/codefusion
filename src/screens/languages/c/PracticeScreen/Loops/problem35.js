// Problem 35: Sum of Even Digits

export const loopProblem35 = {
  id: 'loop_sum_even_digits',
  title: 'Problem 35: Sum of Even Digits',
  description: 'Calculate sum of only even digits in a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, sum = 0, digit;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        digit = n % 10;
        if(digit % 2 == 0) {
            sum += digit;
        }
        n = n / 10;
    }
    
    printf("Sum of even digits: %d\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, sum, digit',
    'Step 3: Initialize sum to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using % 10',
    'Step 7: Check if digit is even (digit % 2 == 0)',
    'Step 8: If even, add to sum',
    'Step 9: Remove digit using / 10',
    'Step 10: Print sum of even digits'
  ],

  dryRun: [
    {
      input: 'n = 12345',
      execution: [
        'digit=5 (odd), skip',
        'digit=4 (even), sum=4',
        'digit=3 (odd), skip',
        'digit=2 (even), sum=6',
        'digit=1 (odd), skip'
      ],
      output: 'sum = 6'
    }
  ],

  output: `Enter a number: 12345
Sum of even digits: 6`
};
