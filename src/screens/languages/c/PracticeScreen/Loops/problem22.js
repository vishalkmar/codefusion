// Problem 22: Number Pyramid

export const loopProblem22 = {
  id: 'loop_number_pyramid',
  title: 'Problem 22: Number Pyramid',
  description: 'Print a pyramid pattern with numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, k;
    
    printf("Enter number of rows: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        for(j = n - i; j > 0; j--) {
            printf(" ");
        }
        for(k = 1; k <= i; k++) {
            printf("%d ", i);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, j, k',
    'Step 3: Input number of rows from user',
    'Step 4: Outer loop from i=1 to i<=n',
    'Step 5: First inner loop for spaces (n-i times)',
    'Step 6: Second inner loop prints i (row number)',
    'Step 7: Print i value for each position',
    'Step 8: Print newline after each row',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 4',
      execution: [
        'i=1: spaces=3, print "1"',
        'i=2: spaces=2, print "2 2"',
        'i=3: spaces=1, print "3 3 3"',
        'i=4: spaces=0, print "4 4 4 4"'
      ],
      output: 'Pyramid with row numbers'
    }
  ],

  output: `Enter number of rows: 4
   1 
  2 2 
 3 3 3 
4 4 4 4`
};
