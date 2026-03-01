// Problem 15: Sum of Digits

export const loopProblem15 = {
  id: 'loop_sum_of_digits',
  title: 'Problem 15: Sum of Digits',
  description: 'Calculate sum of all digits of a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, sum = 0, digit;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        digit = n % 10;
        sum += digit;
        n = n / 10;
    }
    
    printf("Sum of digits: %d\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, sum, digit',
    'Step 3: Initialize sum to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using n % 10',
    'Step 7: Add digit to sum',
    'Step 8: Remove digit using n / 10',
    'Step 9: Print total sum',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 12345',
      execution: [
        'n=12345: digit=5, sum=5, n=1234',
        'n=1234: digit=4, sum=9, n=123',
        'n=123: digit=3, sum=12, n=12',
        'n=12: digit=2, sum=14, n=1',
        'n=1: digit=1, sum=15, n=0',
        'n=0: exit loop'
      ],
      output: 'sum = 15'
    }
  ],

  output: `Enter a number: 12345
Sum of digits: 15`
};
