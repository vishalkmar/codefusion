// Problem 27: Sort Array in Descending Order

export const arrayProblem27 = {
  id: 'bubble_sort_descending',
  title: 'Problem 27: Bubble Sort - Descending Order',
  description: 'Sort array in descending order using bubble sort',
  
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
            if(arr[j] < arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    
    printf("Sorted array (descending):\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Outer loop: i from 0 to n-2',
    'Step 3: Inner loop: j from 0 to n-i-2',
    'Step 4: Compare adjacent elements (reverse comparison)',
    'Step 5: If arr[j] < arr[j+1], swap them',
    'Step 6: After each pass, smallest element moves to end',
    'Step 7: Print sorted array'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [64, 34, 25, 12, 22]',
      execution: [
        'Pass 1: Compare and swap → [64, 34, 25, 22, 12]',
        'Pass 2: Compare and swap → [64, 34, 25, 22, 12]',
        'Continue until sorted'
      ],
      output: 'Sorted array (descending):\n64 34 25 22 12'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
64 34 25 12 22
Sorted array (descending):
64 34 25 22 12`
};
