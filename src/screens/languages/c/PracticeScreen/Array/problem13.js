// Problem 13: Print Elements at Even Indices and Odd Indices

export const arrayProblem13 = {
  id: 'even_odd_indices',
  title: 'Problem 13: Print Elements at Even/Odd Indices',
  description: 'Print array elements at even indices separately and odd indices separately',
  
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
    
    printf("Elements at even indices (0,2,4,...):\\n");
    for(i = 0; i < n; i += 2)
        printf("%d ", arr[i]);
    
    printf("\\nElements at odd indices (1,3,5,...):\\n");
    for(i = 1; i < n; i += 2)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i',
    'Step 2: Input size and array elements',
    'Step 3: Print header for even indices',
    'Step 4: Loop with i starting from 0, increment by 2',
    'Step 5: Print arr[i] for even indices',
    'Step 6: Print header for odd indices',
    'Step 7: Loop with i starting from 1, increment by 2',
    'Step 8: Print arr[i] for odd indices'
  ],

  dryRun: [
    {
      input: 'n = 6, arr = [10, 20, 30, 40, 50, 60]',
      execution: [
        'Even indices loop: i=0,2,4',
        'Print: arr[0]=10, arr[2]=30, arr[4]=50',
        'Odd indices loop: i=1,3,5',
        'Print: arr[1]=20, arr[3]=40, arr[5]=60'
      ],
      output: 'Elements at even indices: 10 30 50\nElements at odd indices: 20 40 60'
    }
  ],

  output: `Enter number of elements: 6
Enter 6 elements:
10 20 30 40 50 60
Elements at even indices (0,2,4,...):
10 30 50
Elements at odd indices (1,3,5,...):
20 40 60`
};
