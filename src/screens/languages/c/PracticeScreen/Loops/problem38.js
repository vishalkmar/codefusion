// Problem 38: Perfect Squares up to N

export const loopProblem38 = {
  id: 'loop_perfect_squares',
  title: 'Problem 38: Perfect Squares up to N',
  description: 'Find all perfect squares from 1 to N',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    int n, i, count = 0;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    printf("Perfect squares up to %d: ", n);
    
    for(i = 1; i * i <= n; i++) {
        printf("%d ", i * i);
        count++;
    }
    
    printf("\\nTotal count: %d\\n", count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h libraries',
    'Step 2: Declare variables n, i, count',
    'Step 3: Initialize count to 0',
    'Step 4: Input value of N from user',
    'Step 5: Use for loop from i=1 while i*i <= n',
    'Step 6: Print i*i (perfect square)',
    'Step 7: Increment count for each square',
    'Step 8: Print total count of perfect squares',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 50',
      execution: [
        'i=1: 1*1=1, print 1, count=1',
        'i=2: 2*2=4, print 4, count=2',
        'i=3: 3*3=9, print 9, count=3',
        'i=4: 4*4=16, print 16, count=4',
        'i=5: 5*5=25, print 25, count=5',
        'i=6: 6*6=36, print 36, count=6',
        'i=7: 7*7=49, print 49, count=7',
        'i=8: 8*8=64 > 50, exit loop'
      ],
      output: '1 4 9 16 25 36 49'
    }
  ],

  output: `Enter N: 50
Perfect squares up to 50: 1 4 9 16 25 36 49
Total count: 7`
};
