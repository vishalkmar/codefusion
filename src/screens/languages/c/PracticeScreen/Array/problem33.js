// Problem 33: Find Majority Element (Appears > n/2 Times)

export const arrayProblem33 = {
  id: 'majority_element',
  title: 'Problem 33: Find Majority Element',
  description: 'Find element that appears more than n/2 times in array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, count, majority = -1;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        count = 0;
        for(int j = 0; j < n; j++) {
            if(arr[i] == arr[j])
                count++;
        }
        if(count > n / 2) {
            majority = arr[i];
            break;
        }
    }
    
    if(majority != -1)
        printf("Majority element: %d\\n", majority);
    else
        printf("No majority element\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: For each element, count its occurrences',
    'Step 3: If count > n/2, it is the majority element',
    'Step 4: Print majority element or "No majority element"'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [3, 3, 4, 2, 3, 3, 3]',
      execution: [
        'i=0: element 3, count=5, 5 > 7/2? YES',
        'Majority element = 3, break'
      ],
      output: 'Majority element: 3'
    },
    {
      input: 'n = 6, arr = [1, 2, 3, 1, 2, 3]',
      execution: [
        'Check each element:',
        '1 appears 2 times, 2 > 6/2? NO',
        'No element appears more than 3 times'
      ],
      output: 'No majority element'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
3 3 4 2 3 3 3
Majority element: 3`
};
