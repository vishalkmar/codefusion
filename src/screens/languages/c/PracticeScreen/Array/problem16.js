// Problem 16: Insert an Element at a Given Position

export const arrayProblem16 = {
  id: 'insert_at_position',
  title: 'Problem 16: Insert Element at Given Position',
  description: 'Insert an element at a specific position in the array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, pos, element;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n+1];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Enter position to insert (0 to %d): ", n);
    scanf("%d", &pos);
    
    printf("Enter element to insert: ");
    scanf("%d", &element);
    
    for(i = n; i > pos; i--) {
        arr[i] = arr[i-1];
    }
    arr[pos] = element;
    
    printf("Array after insertion:\\n");
    for(i = 0; i <= n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, pos, element',
    'Step 2: Input size of original array',
    'Step 3: Declare array of size n+1',
    'Step 4: Read n elements into array',
    'Step 5: Input position where to insert',
    'Step 6: Input element to insert',
    'Step 7: Shift elements from pos to end one position right',
    'Step 8: Insert element at position pos',
    'Step 9: Print array with n+1 elements'
  ],

  dryRun: [
    {
      input: 'n = 4, arr = [10, 20, 30, 40], pos = 2, element = 25',
      execution: [
        'Shift right from pos 2:',
        'arr[4] = arr[3] = 40',
        'arr[3] = arr[2] = 30',
        'arr[2] = 25',
        'Result: [10, 20, 25, 30, 40]'
      ],
      output: 'Array after insertion:\n10 20 25 30 40'
    }
  ],

  output: `Enter number of elements: 4
Enter 4 elements:
10 20 30 40
Enter position to insert (0 to 4): 2
Enter element to insert: 25
Array after insertion:
10 20 25 30 40`
};
