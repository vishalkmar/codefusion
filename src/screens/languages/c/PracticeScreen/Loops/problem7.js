// Problem 7: Check for Palindrome

export const loopProblem7 = {
  id: 'loop_palindrome_check',
  title: 'Problem 7: Check for Palindrome',
  description: 'Check if a number is a palindrome',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, original, reversed = 0, remainder;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    original = n;
    
    while(n > 0) {
        remainder = n % 10;
        reversed = reversed * 10 + remainder;
        n = n / 10;
    }
    
    if(original == reversed) {
        printf("%d is a palindrome\\n", original);
    } else {
        printf("%d is not a palindrome\\n", original);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variables n, original, reversed, remainder',
    'Step 3: Initialize reversed to 0',
    'Step 4: Input value of n from user',
    'Step 5: Store n in original for comparison',
    'Step 6: Use while loop to reverse the number',
    'Step 7: Extract digit and build reversed number',
    'Step 8: Compare original with reversed',
    'Step 9: Print if palindrome or not',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 121',
      execution: [
        'original = 121, n = 121',
        'n=121: remainder=1, reversed=1, n=12',
        'n=12: remainder=2, reversed=12, n=1',
        'n=1: remainder=1, reversed=121, n=0',
        'n=0: exit loop',
        'original(121) == reversed(121): true'
      ],
      output: '121 is a palindrome'
    }
  ],

  output: `Enter a number: 121
121 is a palindrome`
};
