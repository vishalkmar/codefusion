// Problem 14: Find Second Element and Second Last Element

export const arrayProblem14 = {
  id: 'second_elements',
  title: 'Problem 14: Find Second and Second Last Element',
  description: 'Find the second element and second last element (if they exist)',
  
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
    
    if(n >= 2)
        printf("Second element: %d\\n", arr[1]);
    else
        printf("Second element: Does not exist\\n");
    
    if(n >= 2)
        printf("Second last element: %d\\n", arr[n-2]);
    else
        printf("Second last element: Does not exist\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i',
    'Step 2: Input size and array elements',
    'Step 3: Check if n >= 2 for second element to exist',
    'Step 4: If yes, print arr[1]',
    'Step 5: If no, print "Does not exist"',
    'Step 6: Check if n >= 2 for second last to exist',
    'Step 7: If yes, print arr[n-2]',
    'Step 8: If no, print "Does not exist"'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50]',
      execution: [
        'n >= 2? YES',
        'Second element = arr[1] = 20',
        'Second last = arr[5-2] = arr[3] = 40'
      ],
      output: 'Second element: 20\nSecond last element: 40'
    },
    {
      input: 'n = 1, arr = [10]',
      execution: [
        'n >= 2? NO',
        'Second element: Does not exist',
        'Second last: Does not exist'
      ],
      output: 'Second element: Does not exist\nSecond last element: Does not exist'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Second element: 20
Second last element: 40`
};
