// Problem 10: Print Array in Reverse Order

export const arrayProblem10 = {
  id: 'reverse_array_print',
  title: 'Problem 10: Print Array in Reverse Order',
  description: 'Print all array elements in reverse order',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Array in reverse order:\\n");
    for(i = n - 1; i >= 0; i--) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i',
    'Step 2: Input size and array elements',
    'Step 3: Print message for reverse order',
    'Step 4: Loop from i = n-1 down to 0',
    'Step 5: In each iteration, print arr[i]',
    'Step 6: Decrement i after each print',
    'Step 7: Print newline and return'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50]',
      execution: [
        'Start loop: i = n-1 = 4',
        'i=4: print 50',
        'i=3: print 40',
        'i=2: print 30',
        'i=1: print 20',
        'i=0: print 10',
        'i=-1: Exit loop'
      ],
      output: 'Array in reverse order:\n50 40 30 20 10'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Array in reverse order:
50 40 30 20 10`
};
