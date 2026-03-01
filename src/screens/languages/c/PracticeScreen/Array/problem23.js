// Problem 23: Left Rotate Array by 1

export const arrayProblem23 = {
  id: 'left_rotate_by_1',
  title: 'Problem 23: Left Rotate Array by 1',
  description: 'Left rotate array by 1 position (first element goes to end)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, first;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    first = arr[0];
    
    for(i = 0; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    arr[n - 1] = first;
    
    printf("Array after left rotation by 1:\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Store first element in a temporary variable',
    'Step 2: Shift all elements one position to the left',
    'Step 3: Place the first element at the end',
    'Step 4: Print the rotated array'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [1, 2, 3, 4, 5]',
      execution: [
        'first = arr[0] = 1',
        'Shift left: arr = [2, 3, 4, 5, _]',
        'arr[4] = first = 1',
        'Result: [2, 3, 4, 5, 1]'
      ],
      output: 'Array after left rotation by 1:\n2 3 4 5 1'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
1 2 3 4 5
Array after left rotation by 1:
2 3 4 5 1`
};
