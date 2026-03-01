// Problem 21: Find Second Largest Element

export const arrayProblem21 = {
  id: 'second_largest',
  title: 'Problem 21: Find Second Largest Element',
  description: 'Find the second largest element in the array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, first = -999, second = -999;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] > first) {
            second = first;
            first = arr[i];
        }
        else if(arr[i] > second && arr[i] != first) {
            second = arr[i];
        }
    }
    
    if(second == -999)
        printf("No second largest element\\n");
    else
        printf("Second largest element: %d\\n", second);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Initialize first=-999, second=-999',
    'Step 2: For each element in array:',
    '   a. If greater than first: update second=first, first=element',
    '   b. Else if greater than second and not equal to first: update second',
    'Step 3: Print second largest element'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [50, 30, 80, 20, 70]',
      execution: [
        'i=0: 50>-999, second=-999, first=50',
        'i=1: 30<50, 30>-999, second=30',
        'i=2: 80>50, second=50, first=80',
        'i=3: 20<80, 20<50, skip',
        'i=4: 70<80, 70>50, second=70'
      ],
      output: 'Second largest element: 70'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
50 30 80 20 70
Second largest element: 70`
};
