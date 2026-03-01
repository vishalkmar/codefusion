// Problem 24: Right Rotate Array by 1

export const arrayProblem24 = {
  id: 'right_rotate_by_1',
  title: 'Problem 24: Right Rotate Array by 1',
  description: 'Right rotate array by 1 position (last element goes to start)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, last;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    last = arr[n - 1];
    
    for(i = n - 1; i > 0; i--) {
        arr[i] = arr[i - 1];
    }
    arr[0] = last;
    
    printf("Array after right rotation by 1:\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Store last element in a temporary variable',
    'Step 2: Shift all elements one position to the right',
    'Step 3: Place the last element at the beginning',
    'Step 4: Print the rotated array'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [1, 2, 3, 4, 5]',
      execution: [
        'last = arr[4] = 5',
        'Shift right: arr = [_, 1, 2, 3, 4]',
        'arr[0] = last = 5',
        'Result: [5, 1, 2, 3, 4]'
      ],
      output: 'Array after right rotation by 1:\n5 1 2 3 4'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
1 2 3 4 5
Array after right rotation by 1:
5 1 2 3 4`
};
