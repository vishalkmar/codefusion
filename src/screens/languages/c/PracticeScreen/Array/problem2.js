// Problem 2: Find Sum of All Elements

export const arrayProblem2 = {
  id: 'array_sum',
  title: 'Problem 2: Find Sum of All Elements',
  description: 'Calculate the sum of all elements in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        sum += arr[i];
    }
    
    printf("Sum of array elements: %d\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: n, i, sum=0',
    'Step 3: Input size and array elements',
    'Step 4: Use for loop to traverse array',
    'Step 5: Add each element to sum variable',
    'Step 6: Print the sum',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 4, arr = [5, 10, 15, 20]',
      execution: [
        'sum = 0',
        'i=0: sum = 0 + 5 = 5',
        'i=1: sum = 5 + 10 = 15',
        'i=2: sum = 15 + 15 = 30',
        'i=3: sum = 30 + 20 = 50'
      ],
      output: 'Sum of array elements: 50'
    }
  ],

  output: `Enter number of elements: 4
Enter 4 elements:
5 10 15 20
Sum of array elements: 50`
};
