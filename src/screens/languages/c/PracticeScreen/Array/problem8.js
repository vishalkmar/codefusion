// Problem 8: Search an Element (Linear Search)

export const arrayProblem8 = {
  id: 'linear_search',
  title: 'Problem 8: Search an Element (Linear Search)',
  description: 'Find position of an element in array using linear search',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, search, found = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Enter element to search: ");
    scanf("%d", &search);
    
    for(i = 0; i < n; i++) {
        if(arr[i] == search) {
            printf("Element found at index %d\\n", i);
            found = 1;
            break;
        }
    }
    
    if(!found)
        printf("Element not found!\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, search, found=0',
    'Step 2: Input size and array elements',
    'Step 3: Input element to search',
    'Step 4: Loop through array from start',
    'Step 5: Compare each element with search value',
    'Step 6: If match found, print index and set found=1, break',
    'Step 7: If not found after loop, print "not found"'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 25, 30, 45, 50], search = 30',
      execution: [
        'i=0: 10 == 30? NO',
        'i=1: 25 == 30? NO',
        'i=2: 30 == 30? YES',
        'Print: Found at index 2, break'
      ],
      output: 'Element found at index 2'
    },
    {
      input: 'search = 99',
      execution: [
        'Loop through all elements',
        'No match found',
        'found remains 0'
      ],
      output: 'Element not found!'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 25 30 45 50
Enter element to search: 30
Element found at index 2`
};
