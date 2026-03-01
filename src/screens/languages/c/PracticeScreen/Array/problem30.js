// Problem 30: Separate Even and Odd Elements

export const arrayProblem30 = {
  id: 'separate_even_odd',
  title: 'Problem 30: Separate Even and Odd Elements',
  description: 'Separate even and odd elements (even first, then odd)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, count = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] % 2 == 0) {
            int temp = arr[i];
            for(int j = i; j > count; j--) {
                arr[j] = arr[j-1];
            }
            arr[count] = temp;
            count++;
        }
    }
    
    printf("Array after separating even and odd:\\n");
    for(i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Initialize count = 0',
    'Step 3: For each element:',
    '   a. If even, shift it to position count',
    '   b. Shift elements between count and i to the right',
    '   c. Place even element at count position',
    '   d. Increment count',
    'Step 4: Print modified array'
  ],

  dryRun: [
    {
      input: 'n = 6, arr = [1, 2, 3, 4, 5, 6]',
      execution: [
        'i=0: 1 is odd, skip',
        'i=1: 2 is even, move to front, arr=[2,1,3,4,5,6], count=1',
        'i=2: 3 is odd, skip',
        'i=3: 4 is even, move to pos 1, arr=[2,4,1,3,5,6], count=2',
        'i=4: 5 is odd, skip',
        'i=5: 6 is even, move to pos 2, arr=[2,4,6,1,3,5], count=3'
      ],
      output: 'Array after separating even and odd:\n2 4 6 1 3 5'
    }
  ],

  output: `Enter number of elements: 6
Enter 6 elements:
1 2 3 4 5 6
Array after separating even and odd:
2 4 6 1 3 5`
};
