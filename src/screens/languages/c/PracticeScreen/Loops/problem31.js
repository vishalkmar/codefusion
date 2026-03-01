// Problem 31: Neon Number

export const loopProblem31 = {
  id: 'loop_neon_number',
  title: 'Problem 31: Neon Number',
  description: 'Check if a number is a neon number (digit sum of square equals number)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, square, digit_sum = 0;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    square = n * n;
    
    int temp = square;
    while(temp > 0) {
        digit_sum += temp % 10;
        temp = temp / 10;
    }
    
    if(digit_sum == n) {
        printf("%d is a neon number\\n", n);
    } else {
        printf("%d is not a neon number\\n", n);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, square, digit_sum, temp',
    'Step 3: Initialize digit_sum to 0',
    'Step 4: Input number from user',
    'Step 5: Calculate square = n * n',
    'Step 6: Use while loop to sum digits of square',
    'Step 7: Extract last digit using % 10',
    'Step 8: Add digit to digit_sum',
    'Step 9: Compare digit_sum with original n',
    'Step 10: Print if neon or not'
  ],

  dryRun: [
    {
      input: 'n = 9',
      execution: [
        'square = 9 * 9 = 81',
        'digit_sum = 0',
        'digit = 1, digit_sum = 1',
        'digit = 8, digit_sum = 9',
        '9 == 9: true'
      ],
      output: '9 is a neon number'
    }
  ],

  output: `Enter a number: 9
9 is a neon number`
};
