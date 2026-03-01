// Problem 11: Copy One Array Into Another

export const arrayProblem11 = {
  id: 'copy_array',
  title: 'Problem 11: Copy One Array Into Another',
  description: 'Copy all elements from one array to another array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr1[n], arr2[n];
    
    printf("Enter %d elements for arr1:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr1[i]);
    }
    
    for(i = 0; i < n; i++) {
        arr2[i] = arr1[i];
    }
    
    printf("Original array: ");
    for(i = 0; i < n; i++)
        printf("%d ", arr1[i]);
    
    printf("\\nCopied array: ");
    for(i = 0; i < n; i++)
        printf("%d ", arr2[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i',
    'Step 2: Input size of array',
    'Step 3: Declare two arrays: arr1 and arr2',
    'Step 4: Read elements into arr1',
    'Step 5: Loop through arr1 elements',
    'Step 6: Copy each element to corresponding position in arr2',
    'Step 7: Print both arrays to verify copy'
  ],

  dryRun: [
    {
      input: 'n = 4, arr1 = [10, 20, 30, 40]',
      execution: [
        'Loop i=0 to 3:',
        'arr2[0] = arr1[0] = 10',
        'arr2[1] = arr1[1] = 20',
        'arr2[2] = arr1[2] = 30',
        'arr2[3] = arr1[3] = 40'
      ],
      output: 'Original array: 10 20 30 40\nCopied array: 10 20 30 40'
    }
  ],

  output: `Enter number of elements: 4
Enter 4 elements for arr1:
10 20 30 40
Original array: 10 20 30 40
Copied array: 10 20 30 40`
};
