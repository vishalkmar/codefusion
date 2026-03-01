// Problem 1: Read and Print n Elements of Array

export const arrayProblem1 = {
  id: 'read_print_array',
  title: 'Problem 1: Read and Print n Elements',
  description: 'Read n elements into an array and print them',
  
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
    
    printf("Array elements:\\n");
    for(i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: n (size), i (loop counter)',
    'Step 3: Input size of array (n)',
    'Step 4: Declare array of size n',
    'Step 5: Read n elements from user using for loop',
    'Step 6: Print all elements using another for loop',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5, elements = 10, 20, 30, 40, 50',
      execution: [
        'Read size n = 5',
        'Loop i=0 to 4:',
        'Read: arr[0]=10, arr[1]=20, arr[2]=30, arr[3]=40, arr[4]=50',
        'Print each element separated by space'
      ],
      output: 'Array elements:\n10 20 30 40 50'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Array elements:
10 20 30 40 50`
};
