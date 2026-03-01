// Problem 9: Count Occurrences of a Given Element

export const arrayProblem9 = {
  id: 'count_occurrences',
  title: 'Problem 9: Count Occurrences of Element',
  description: 'Count how many times a specific element appears in array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, search, count = 0;
    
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
        if(arr[i] == search)
            count++;
    }
    
    printf("Element %d appears %d times\\n", search, count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, search, count=0',
    'Step 2: Input size and array elements',
    'Step 3: Input element to count',
    'Step 4: Loop through entire array',
    'Step 5: Compare each element with search value',
    'Step 6: Increment count if element matches',
    'Step 7: Print count after loop completes'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [5, 3, 5, 7, 5, 2, 5], search = 5',
      execution: [
        'i=0: arr[0]=5, 5==5? YES, count=1',
        'i=1: arr[1]=3, 3==5? NO',
        'i=2: arr[2]=5, 5==5? YES, count=2',
        'i=3: arr[3]=7, 7==5? NO',
        'i=4: arr[4]=5, 5==5? YES, count=3',
        'i=5: arr[5]=2, 2==5? NO',
        'i=6: arr[6]=5, 5==5? YES, count=4'
      ],
      output: 'Element 5 appears 4 times'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
5 3 5 7 5 2 5
Enter element to search: 5
Element 5 appears 4 times`
};
