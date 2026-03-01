// Problem 2: Count Even and Odd Numbers

export const loopProblem2 = {
  id: 'loop_count_even_odd',
  title: 'Problem 2: Count Even and Odd Numbers',
  description: 'Count even and odd numbers from 1 to N',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, even_count = 0, odd_count = 0;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        if(i % 2 == 0) {
            even_count++;
        } else {
            odd_count++;
        }
    }
    
    printf("Even numbers: %d\\n", even_count);
    printf("Odd numbers: %d\\n", odd_count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables: n, i, even_count, odd_count',
    'Step 3: Initialize even_count and odd_count to 0',
    'Step 4: Input value of N from user',
    'Step 5: Loop from i=1 to i<=n',
    'Step 6: Check if i is divisible by 2 (even)',
    'Step 7: If even, increment even_count',
    'Step 8: Otherwise (odd), increment odd_count',
    'Step 9: Print even_count after loop',
    'Step 10: Print odd_count',
    'Step 11: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 10',
      execution: [
        'i=1: 1%2=1, odd_count=1',
        'i=2: 2%2=0, even_count=1',
        'i=3: 3%2=1, odd_count=2',
        'i=4: 4%2=0, even_count=2',
        '...',
        'i=10: 10%2=0, even_count=5',
        'Loop ends'
      ],
      output: 'even_count=5, odd_count=5'
    }
  ],

  output: `Enter N: 10
Even numbers: 5
Odd numbers: 5`
};
