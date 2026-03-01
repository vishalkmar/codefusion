// Problem 17: Delete an Element from a Given Position

export const arrayProblem17 = {
  id: 'delete_at_position',
  title: 'Problem 17: Delete Element from Given Position',
  description: 'Delete an element at a specific position in the array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, pos;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Enter position to delete (0 to %d): ", n-1);
    scanf("%d", &pos);
    
    for(i = pos; i < n - 1; i++) {
        arr[i] = arr[i+1];
    }
    
    printf("Array after deletion:\\n");
    for(i = 0; i < n - 1; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, pos',
    'Step 2: Input size of array',
    'Step 3: Read n elements',
    'Step 4: Input position to delete',
    'Step 5: Shift all elements after pos one position left',
    'Step 6: The last element remains but is overwritten',
    'Step 7: Print array with n-1 elements'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50], pos = 2',
      execution: [
        'Shift left from pos 2:',
        'arr[2] = arr[3] = 40',
        'arr[3] = arr[4] = 50',
        'Result: [10, 20, 40, 50] (size reduced to 4)'
      ],
      output: 'Array after deletion:\n10 20 40 50'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Enter position to delete (0 to 4): 2
Array after deletion:
10 20 40 50`
};
