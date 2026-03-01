// Problem 25: Rotate Array by k Positions

export const arrayProblem25 = {
  id: 'rotate_by_k',
  title: 'Problem 25: Rotate Array by k Positions',
  description: 'Rotate array left by k positions',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, k, i, j, temp;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Enter number of positions to rotate: ");
    scanf("%d", &k);
    
    k = k % n;
    
    for(i = 0; i < k; i++) {
        temp = arr[0];
        for(j = 0; j < n - 1; j++) {
            arr[j] = arr[j + 1];
        }
        arr[n - 1] = temp;
    }
    
    printf("Array after rotating by %d positions:\\n", k);
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Input k (number of positions to rotate)',
    'Step 3: Normalize k using modulo operation (k = k % n)',
    'Step 4: Repeat left rotation k times:',
    '   a. Store first element in temp',
    '   b. Shift all elements left',
    '   c. Place temp at the end',
    'Step 5: Print rotated array'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [1, 2, 3, 4, 5], k = 2',
      execution: [
        'k = 2 % 5 = 2',
        'Iteration 1: [2, 3, 4, 5, 1]',
        'Iteration 2: [3, 4, 5, 1, 2]'
      ],
      output: 'Array after rotating by 2 positions:\n3 4 5 1 2'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
1 2 3 4 5
Enter number of positions to rotate: 2
Array after rotating by 2 positions:
3 4 5 1 2`
};
