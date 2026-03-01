// Problem 15: Check if Array is Sorted in Ascending Order

export const arrayProblem15 = {
  id: 'is_sorted_ascending',
  title: 'Problem 15: Check if Array is Sorted Ascending',
  description: 'Check whether an array is sorted in ascending order',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sorted = 1;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n - 1; i++) {
        if(arr[i] > arr[i+1]) {
            sorted = 0;
            break;
        }
    }
    
    if(sorted)
        printf("Array is sorted in ascending order\\n");
    else
        printf("Array is NOT sorted in ascending order\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, sorted=1',
    'Step 2: Input size and array elements',
    'Step 3: Initialize sorted flag to 1 (true)',
    'Step 4: Loop through array from 0 to n-2',
    'Step 5: Compare each element with next element',
    'Step 6: If arr[i] > arr[i+1], set sorted=0 and break',
    'Step 7: If sorted is 1, print ascending',
    'Step 8: If sorted is 0, print not ascending'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50]',
      execution: [
        'i=0: 10 > 20? NO',
        'i=1: 20 > 30? NO',
        'i=2: 30 > 40? NO',
        'i=3: 40 > 50? NO',
        'sorted remains 1'
      ],
      output: 'Array is sorted in ascending order'
    },
    {
      input: 'n = 5, arr = [10, 30, 20, 40, 50]',
      execution: [
        'i=0: 10 > 30? NO',
        'i=1: 30 > 20? YES',
        'Set sorted=0, break'
      ],
      output: 'Array is NOT sorted in ascending order'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Array is sorted in ascending order`
};
