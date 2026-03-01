// Problem 36: Sum of Odd Digits

export const loopProblem36 = {
  id: 'loop_sum_odd_digits',
  title: 'Problem 36: Sum of Odd Digits',
  description: 'Calculate sum of only odd digits in a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, sum = 0, digit;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        digit = n % 10;
        if(digit % 2 != 0) {
            sum += digit;
        }
        n = n / 10;
    }
    
    printf("Sum of odd digits: %d\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, sum, digit',
    'Step 3: Initialize sum to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using % 10',
    'Step 7: Check if digit is odd (digit % 2 != 0)',
    'Step 8: If odd, add to sum',
    'Step 9: Remove digit using / 10',
    'Step 10: Print sum of odd digits'
  ],

  dryRun: [
    {
      input: 'n = 12345',
      execution: [
        'digit=5 (odd), sum=5',
        'digit=4 (even), skip',
        'digit=3 (odd), sum=8',
        'digit=2 (even), skip',
        'digit=1 (odd), sum=9'
      ],
      output: 'sum = 9'
    }
  ],

  output: `Enter a number: 12345
Sum of odd digits: 9`
};
