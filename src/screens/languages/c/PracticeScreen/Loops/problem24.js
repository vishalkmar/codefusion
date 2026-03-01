// Problem 24: Pascal's Triangle

export const loopProblem24 = {
  id: 'loop_pascals_triangle',
  title: 'Problem 24: Pascal\'s Triangle',
  description: 'Print Pascal\'s triangle',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, coeff = 1;
    
    printf("Enter number of rows: ");
    scanf("%d", &n);
    
    for(i = 0; i < n; i++) {
        for(j = 0; j <= i; j++) {
            if(j == 0 || i == 0) {
                coeff = 1;
            } else {
                coeff = coeff * (i - j + 1) / j;
            }
            printf("%d ", coeff);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, j, coeff',
    'Step 3: Initialize coeff to 1',
    'Step 4: Input number of rows from user',
    'Step 5: Outer loop from i=0 to i<n',
    'Step 6: Inner loop from j=0 to j<=i',
    'Step 7: Calculate binomial coefficient',
    'Step 8: Print coefficient value',
    'Step 9: Print newline after each row',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'i=0: print 1',
        'i=1: print 1 1',
        'i=2: print 1 2 1',
        'i=3: print 1 3 3 1',
        'i=4: print 1 4 6 4 1'
      ],
      output: 'Pascal\'s triangle'
    }
  ],

  output: `Enter number of rows: 5
1 
1 1 
1 2 1 
1 3 3 1 
1 4 6 4 1`
};
