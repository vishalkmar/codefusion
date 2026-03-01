// Problem 4: Find Maximum Element

export const arrayProblem4 = {
  id: 'find_max_element',
  title: 'Problem 4: Find Maximum Element',
  description: 'Find the largest element in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, max;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    max = arr[0];
    
    for(i = 1; i < n; i++) {
        if(arr[i] > max)
            max = arr[i];
    }
    
    printf("Maximum element: %d\\n", max);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, max',
    'Step 2: Input size and array elements',
    'Step 3: Initialize max = arr[0] (first element)',
    'Step 4: Loop from i=1 to n-1',
    'Step 5: Compare each element with max',
    'Step 6: Update max if current element is greater',
    'Step 7: Print maximum element'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [15, 45, 32, 28, 50]',
      execution: [
        'max = arr[0] = 15',
        'i=1: 45 > 15? YES, max = 45',
        'i=2: 32 > 45? NO',
        'i=3: 28 > 45? NO',
        'i=4: 50 > 45? YES, max = 50'
      ],
      output: 'Maximum element: 50'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
15 45 32 28 50
Maximum element: 50`
};
