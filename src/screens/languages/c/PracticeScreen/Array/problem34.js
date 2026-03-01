// Problem 34: Find Longest Increasing Contiguous Subarray

export const arrayProblem34 = {
  id: 'longest_increasing_subarray',
  title: 'Problem 34: Find Longest Increasing Subarray',
  description: 'Find length of longest contiguous subarray in increasing order',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, current_length = 1, max_length = 1;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 1; i < n; i++) {
        if(arr[i] > arr[i-1]) {
            current_length++;
            if(current_length > max_length)
                max_length = current_length;
        }
        else {
            current_length = 1;
        }
    }
    
    printf("Length of longest increasing subarray: %d\\n", max_length);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Initialize current_length=1, max_length=1',
    'Step 3: Loop from i=1 to n-1',
    'Step 4: If arr[i] > arr[i-1], increment current_length',
    'Step 5: If current_length > max_length, update max_length',
    'Step 6: If arr[i] <= arr[i-1], reset current_length to 1',
    'Step 7: Print max_length'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [1, 3, 5, 4, 7, 8, 2]',
      execution: [
        'i=1: 3>1? YES, current=2, max=2',
        'i=2: 5>3? YES, current=3, max=3',
        'i=3: 4>5? NO, current=1',
        'i=4: 7>4? YES, current=2, max=3',
        'i=5: 8>7? YES, current=3, max=3',
        'i=6: 2>8? NO, current=1'
      ],
      output: 'Length of longest increasing subarray: 3'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
1 3 5 4 7 8 2
Length of longest increasing subarray: 3`
};
