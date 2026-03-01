// Problem 37: Numbers Divisible by Both 3 and 5

export const loopProblem37 = {
  id: 'loop_divisible_3_and_5',
  title: 'Problem 37: Numbers Divisible by Both 3 and 5',
  description: 'Find numbers from 1 to N divisible by both 3 and 5',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, count = 0;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    printf("Numbers divisible by both 3 and 5: ");
    
    for(i = 1; i <= n; i++) {
        if(i % 3 == 0 && i % 5 == 0) {
            printf("%d ", i);
            count++;
        }
    }
    
    printf("\\nTotal count: %d\\n", count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, count',
    'Step 3: Initialize count to 0',
    'Step 4: Input value of N from user',
    'Step 5: Use for loop from i=1 to i<=n',
    'Step 6: Check if i is divisible by 3 AND 5',
    'Step 7: If condition is true, print i',
    'Step 8: Increment count for each number found',
    'Step 9: Print total count',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 50',
      execution: [
        'i=15: 15%3=0 && 15%5=0, print 15, count=1',
        'i=30: 30%3=0 && 30%5=0, print 30, count=2',
        'i=45: 45%3=0 && 45%5=0, print 45, count=3'
      ],
      output: '15 30 45, total=3'
    }
  ],

  output: `Enter N: 50
Numbers divisible by both 3 and 5: 15 30 45
Total count: 3`
};
