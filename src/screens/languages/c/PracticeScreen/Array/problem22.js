// Problem 22: Find Second Smallest Element

export const arrayProblem22 = {
  id: 'second_smallest',
  title: 'Problem 22: Find Second Smallest Element',
  description: 'Find the second smallest element in the array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, first = 999, second = 999;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] < first) {
            second = first;
            first = arr[i];
        }
        else if(arr[i] < second && arr[i] != first) {
            second = arr[i];
        }
    }
    
    if(second == 999)
        printf("No second smallest element\\n");
    else
        printf("Second smallest element: %d\\n", second);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Initialize first=999, second=999 (large values)',
    'Step 2: For each element in array:',
    '   a. If smaller than first: update second=first, first=element',
    '   b. Else if smaller than second and not equal to first: update second',
    'Step 3: Print second smallest element'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [50, 30, 80, 20, 70]',
      execution: [
        'i=0: 50<999, second=999, first=50',
        'i=1: 30<50, second=50, first=30',
        'i=2: 80>30, 80>50, skip',
        'i=3: 20<30, second=30, first=20',
        'i=4: 70>20, 70>30, skip'
      ],
      output: 'Second smallest element: 30'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
50 30 80 20 70
Second smallest element: 30`
};
