// Problem 26: Sort Array in Ascending Order (Bubble Sort)

export const arrayProblem26 = {
  id: 'bubble_sort_ascending',
  title: 'Problem 26: Bubble Sort - Ascending Order',
  description: 'Sort array in ascending order using bubble sort',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, temp;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n - 1; i++) {
        for(j = 0; j < n - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    
    printf("Sorted array (ascending):\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Outer loop: i from 0 to n-2',
    'Step 3: Inner loop: j from 0 to n-i-2',
    'Step 4: Compare adjacent elements',
    'Step 5: If arr[j] > arr[j+1], swap them',
    'Step 6: After each pass, largest element moves to end',
    'Step 7: Print sorted array'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [64, 34, 25, 12, 22]',
      execution: [
        'Pass 1: Compare and swap → [34, 25, 12, 22, 64]',
        'Pass 2: Compare and swap → [25, 12, 22, 34, 64]',
        'Pass 3: Compare and swap → [12, 22, 25, 34, 64]',
        'Pass 4: Compare and swap → [12, 22, 25, 34, 64]'
      ],
      output: 'Sorted array (ascending):\n12 22 25 34 64'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
64 34 25 12 22
Sorted array (ascending):
12 22 25 34 64`
};
