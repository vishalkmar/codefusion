// Problem 19: Remove All Duplicate Elements (Keep Unique)

export const arrayProblem19 = {
  id: 'remove_duplicates',
  title: 'Problem 19: Remove All Duplicate Elements',
  description: 'Remove duplicate elements and keep only unique elements',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, k, duplicate;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n], temp[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    k = 0;
    for(i = 0; i < n; i++) {
        duplicate = 0;
        for(j = 0; j < k; j++) {
            if(arr[i] == temp[j]) {
                duplicate = 1;
                break;
            }
        }
        if(!duplicate) {
            temp[k] = arr[i];
            k++;
        }
    }
    
    printf("Array with unique elements:\\n");
    for(i = 0; i < k; i++)
        printf("%d ", temp[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare arrays: arr (original), temp (unique)',
    'Step 2: Input size and elements of arr',
    'Step 3: Initialize k=0 (count of unique elements)',
    'Step 4: For each element in arr:',
    '   a. Check if already in temp array',
    '   b. If not found, add to temp and increment k',
    'Step 5: Print temp array with k unique elements'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [1, 2, 2, 3, 1, 4, 3]',
      execution: [
        'i=0: 1 not in temp, add temp[0]=1, k=1',
        'i=1: 2 not in temp, add temp[1]=2, k=2',
        'i=2: 2 in temp, skip',
        'i=3: 3 not in temp, add temp[2]=3, k=3',
        'i=4: 1 in temp, skip',
        'i=5: 4 not in temp, add temp[3]=4, k=4',
        'i=6: 3 in temp, skip'
      ],
      output: 'Array with unique elements:\n1 2 3 4'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
1 2 2 3 1 4 3
Array with unique elements:
1 2 3 4`
};
