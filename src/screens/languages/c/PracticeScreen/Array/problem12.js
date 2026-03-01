// Problem 12: Swap First and Last Element

export const arrayProblem12 = {
  id: 'swap_first_last',
  title: 'Problem 12: Swap First and Last Element',
  description: 'Swap the first and last elements of an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, temp;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    temp = arr[0];
    arr[0] = arr[n-1];
    arr[n-1] = temp;
    
    printf("Array after swapping first and last:\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, temp',
    'Step 2: Input size and array elements',
    'Step 3: Store first element in temp: temp = arr[0]',
    'Step 4: Copy last element to first: arr[0] = arr[n-1]',
    'Step 5: Copy temp (original first) to last: arr[n-1] = temp',
    'Step 6: Print modified array',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50]',
      execution: [
        'temp = arr[0] = 10',
        'arr[0] = arr[4] = 50',
        'arr[4] = temp = 10',
        'Result: arr = [50, 20, 30, 40, 10]'
      ],
      output: 'Array after swapping first and last:\n50 20 30 40 10'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Array after swapping first and last:
50 20 30 40 10`
};
