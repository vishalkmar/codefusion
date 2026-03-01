// Problem 16: Count Number of Digits

export const loopProblem16 = {
  id: 'loop_count_digits',
  title: 'Problem 16: Count Number of Digits',
  description: 'Count total number of digits in a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, count = 0;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        count++;
        n = n / 10;
    }
    
    printf("Number of digits: %d\\n", count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n and count',
    'Step 3: Initialize count to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Increment count in each iteration',
    'Step 7: Remove last digit using n / 10',
    'Step 8: Loop completes when n becomes 0',
    'Step 9: Print total digit count',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 54321',
      execution: [
        'n=54321: count=1, n=5432',
        'n=5432: count=2, n=543',
        'n=543: count=3, n=54',
        'n=54: count=4, n=5',
        'n=5: count=5, n=0',
        'n=0: exit loop'
      ],
      output: 'count = 5'
    }
  ],

  output: `Enter a number: 54321
Number of digits: 5`
};
