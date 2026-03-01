// Problem 11: Fibonacci Series

export const loopProblem11 = {
  id: 'loop_fibonacci_series',
  title: 'Problem 11: Fibonacci Series',
  description: 'Print first N terms of Fibonacci series',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, a = 0, b = 1, c;
    
    printf("Enter number of terms: ");
    scanf("%d", &n);
    
    printf("Fibonacci series: ");
    printf("%d %d ", a, b);
    
    for(i = 2; i < n; i++) {
        c = a + b;
        printf("%d ", c);
        a = b;
        b = c;
    }
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, a, b, c',
    'Step 3: Initialize a=0, b=1',
    'Step 4: Input number of terms from user',
    'Step 5: Print first two terms (0 and 1)',
    'Step 6: Loop from i=2 to i<n',
    'Step 7: Calculate c = a + b',
    'Step 8: Print c',
    'Step 9: Set a=b and b=c for next iteration',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 8',
      execution: [
        'a=0, b=1',
        'Print: 0 1',
        'i=2: c=0+1=1, a=1, b=1',
        'i=3: c=1+1=2, a=1, b=2',
        'i=4: c=1+2=3, a=2, b=3',
        'i=5: c=2+3=5, a=3, b=5',
        'i=6: c=3+5=8, a=5, b=8',
        'i=7: c=5+8=13, a=8, b=13'
      ],
      output: '0 1 1 2 3 5 8 13'
    }
  ],

  output: `Enter number of terms: 8
Fibonacci series: 0 1 1 2 3 5 8 13`
};
