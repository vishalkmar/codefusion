// Problem 23: Floyd's Triangle

export const loopProblem23 = {
  id: 'loop_floyds_triangle',
  title: 'Problem 23: Floyd\'s Triangle',
  description: 'Print Floyd\'s triangle (consecutive numbers)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, num = 1;
    
    printf("Enter number of rows: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        for(j = 1; j <= i; j++) {
            printf("%d ", num);
            num++;
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, j, num',
    'Step 3: Initialize num to 1',
    'Step 4: Input number of rows from user',
    'Step 5: Outer loop from i=1 to i<=n',
    'Step 6: Inner loop from j=1 to j<=i',
    'Step 7: Print current num value',
    'Step 8: Increment num after printing',
    'Step 9: Print newline after each row',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 4',
      execution: [
        'i=1: print 1',
        'i=2: print 2 3',
        'i=3: print 4 5 6',
        'i=4: print 7 8 9 10'
      ],
      output: 'Floyd triangle pattern'
    }
  ],

  output: `Enter number of rows: 4
1 
2 3 
4 5 6 
7 8 9 10`
};
