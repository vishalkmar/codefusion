// Problem 30: Find All Factors of a Number

export const loopProblem30 = {
  id: 'loop_find_factors',
  title: 'Problem 30: Find All Factors of a Number',
  description: 'Find and display all factors of a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    printf("Factors of %d: ", n);
    
    for(i = 1; i <= n; i++) {
        if(n % i == 0) {
            printf("%d ", i);
        }
    }
    
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n and i',
    'Step 3: Input number from user',
    'Step 4: Print header message',
    'Step 5: Use for loop from i=1 to i<=n',
    'Step 6: Check if n is divisible by i',
    'Step 7: If divisible, print i (it is a factor)',
    'Step 8: Loop continues until all values checked',
    'Step 9: Print newline at end',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 12',
      execution: [
        'i=1: 12%1=0, print 1',
        'i=2: 12%2=0, print 2',
        'i=3: 12%3=0, print 3',
        'i=4: 12%4=0, print 4',
        'i=6: 12%6=0, print 6',
        'i=12: 12%12=0, print 12'
      ],
      output: '1 2 3 4 6 12'
    }
  ],

  output: `Enter a number: 12
Factors of 12: 1 2 3 4 6 12`
};
