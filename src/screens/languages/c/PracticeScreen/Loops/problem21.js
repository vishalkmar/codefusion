// Problem 21: Pyramid Pattern

export const loopProblem21 = {
  id: 'loop_pyramid_pattern',
  title: 'Problem 21: Pyramid Pattern',
  description: 'Print a pyramid pattern with spaces',
  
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
            printf("* ");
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
    'Step 6: Second inner loop for asterisks (i times)',
    'Step 7: Print newline after each row',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 4',
      execution: [
        'i=1: spaces=3, asterisks=1',
        'i=2: spaces=2, asterisks=2',
        'i=3: spaces=1, asterisks=3',
        'i=4: spaces=0, asterisks=4'
      ],
      output: 'Centered pyramid pattern'
    }
  ],

  output: `Enter number of rows: 4
   * 
  * * 
 * * * 
* * * *`
};
