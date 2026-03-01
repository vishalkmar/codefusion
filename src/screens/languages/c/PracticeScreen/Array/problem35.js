// Problem 35: Maximum Subarray Sum (Kadane's Algorithm)

export const arrayProblem35 = {
  id: 'max_subarray_sum',
  title: 'Problem 35: Maximum Subarray Sum (Kadane)',
  description: 'Find maximum sum of any contiguous subarray using Kadane\'s Algorithm',
  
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
    
    int max_sum = arr[0];
    int current_sum = arr[0];
    
    for(i = 1; i < n; i++) {
        current_sum = (arr[i] > current_sum + arr[i]) ? arr[i] : current_sum + arr[i];
        if(current_sum > max_sum)
            max_sum = current_sum;
    }
    
    printf("Maximum subarray sum: %d\\n", max_sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Initialize max_sum = arr[0], current_sum = arr[0]',
    'Step 3: Loop from i=1 to n-1',
    'Step 4: For each element:',
    '   a. Decide: either start new subarray or extend existing',
    '   b. current_sum = max(arr[i], current_sum + arr[i])',
    'Step 5: Update max_sum if current_sum is greater',
    'Step 6: Print maximum sum'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
      execution: [
        'max_sum = -2, current_sum = -2',
        'i=1: arr[1]=1, current_sum = max(1, -2+1) = 1, max_sum = 1',
        'i=2: arr[2]=-3, current_sum = max(-3, 1-3) = -2',
        'i=3: arr[3]=4, current_sum = max(4, -2+4) = 4, max_sum = 4',
        'i=4: arr[4]=-1, current_sum = max(-1, 4-1) = 3',
        'i=5: arr[5]=2, current_sum = max(2, 3+2) = 5, max_sum = 5',
        'i=6: arr[6]=1, current_sum = max(1, 5+1) = 6, max_sum = 6'
      ],
      output: 'Maximum subarray sum: 6'
    }
  ],

  output: `Enter number of elements: 9
Enter 9 elements:
-2 1 -3 4 -1 2 1 -5 4
Maximum subarray sum: 6`
};
