// Problem 19: Right Triangle Pattern

export const loopProblem19 = {
  id: 'loop_right_triangle',
  title: 'Problem 19: Right Triangle Pattern',
  description: 'Print a right triangle pattern using numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j;
    
    printf("Enter number of rows: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        for(j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, j',
    'Step 3: Input number of rows from user',
    'Step 4: Outer loop from i=1 to i<=n',
    'Step 5: Inner loop from j=1 to j<=i',
    'Step 6: Print j for each inner iteration',
    'Step 7: Print newline after inner loop',
    'Step 8: Outer loop creates n rows',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 4',
      execution: [
        'i=1: j=1, print "1"',
        'i=2: j=1,2, print "1 2"',
        'i=3: j=1,2,3, print "1 2 3"',
        'i=4: j=1,2,3,4, print "1 2 3 4"'
      ],
      output: 'Right triangle with 4 rows'
    }
  ],

  output: `Enter number of rows: 4
1 
1 2 
1 2 3 
1 2 3 4`
};
