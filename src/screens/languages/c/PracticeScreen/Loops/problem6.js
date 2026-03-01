// Problem 6: Reverse a Number

export const loopProblem6 = {
  id: 'loop_reverse_number',
  title: 'Problem 6: Reverse a Number',
  description: 'Reverse the digits of a given number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, reversed = 0, remainder;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        remainder = n % 10;
        reversed = reversed * 10 + remainder;
        n = n / 10;
    }
    
    printf("Reversed number: %d\\n", reversed);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variables n, reversed, remainder',
    'Step 3: Initialize reversed to 0',
    'Step 4: Input value of n from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using n % 10',
    'Step 7: Add digit to reversed: reversed * 10 + remainder',
    'Step 8: Remove last digit from n using n / 10',
    'Step 9: Print the reversed number',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 12345',
      execution: [
        'n=12345: remainder=5, reversed=5, n=1234',
        'n=1234: remainder=4, reversed=54, n=123',
        'n=123: remainder=3, reversed=543, n=12',
        'n=12: remainder=2, reversed=5432, n=1',
        'n=1: remainder=1, reversed=54321, n=0',
        'n=0: exit loop'
      ],
      output: 'reversed = 54321'
    }
  ],

  output: `Enter a number: 12345
Reversed number: 54321`
};
