// Problem 5: Find Minimum Element

export const arrayProblem5 = {
  id: 'find_min_element',
  title: 'Problem 5: Find Minimum Element',
  description: 'Find the smallest element in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, min;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    min = arr[0];
    
    for(i = 1; i < n; i++) {
        if(arr[i] < min)
            min = arr[i];
    }
    
    printf("Minimum element: %d\\n", min);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, min',
    'Step 2: Input size and array elements',
    'Step 3: Initialize min = arr[0]',
    'Step 4: Loop from i=1 to n-1',
    'Step 5: Compare each element with min',
    'Step 6: Update min if current element is smaller',
    'Step 7: Print minimum element'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [15, 45, 8, 28, 50]',
      execution: [
        'min = arr[0] = 15',
        'i=1: 45 < 15? NO',
        'i=2: 8 < 15? YES, min = 8',
        'i=3: 28 < 8? NO',
        'i=4: 50 < 8? NO'
      ],
      output: 'Minimum element: 8'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
15 45 8 28 50
Minimum element: 8`
};
