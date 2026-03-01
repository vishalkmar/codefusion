// Problem 29: Move All Zeros to End (Maintain Order)

export const arrayProblem29 = {
  id: 'move_zeros_to_end',
  title: 'Problem 29: Move All Zeros to End',
  description: 'Move all zero elements to the end while maintaining relative order',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, count = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] != 0) {
            arr[count] = arr[i];
            count++;
        }
    }
    
    while(count < n) {
        arr[count] = 0;
        count++;
    }
    
    printf("Array after moving zeros to end:\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Initialize count = 0',
    'Step 3: First pass: copy non-zero elements to front',
    'Step 4: For each non-zero element: arr[count]=arr[i], count++',
    'Step 5: Second pass: fill remaining positions with 0',
    'Step 6: Print modified array'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [5, 0, 3, 0, 8, 0, 2]',
      execution: [
        'First pass (copy non-zero):',
        'arr[0]=5, arr[1]=3, arr[2]=8, arr[3]=2',
        'count = 4',
        'Second pass (fill zeros):',
        'arr[4]=0, arr[5]=0, arr[6]=0'
      ],
      output: 'Array after moving zeros to end:\n5 3 8 2 0 0 0'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
5 0 3 0 8 0 2
Array after moving zeros to end:
5 3 8 2 0 0 0`
};
