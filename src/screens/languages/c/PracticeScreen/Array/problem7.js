// Problem 7: Count Positive, Negative, and Zeros

export const arrayProblem7 = {
  id: 'count_pos_neg_zero',
  title: 'Problem 7: Count Positive, Negative, and Zeros',
  description: 'Count positive, negative numbers and zeros in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    int pos_count = 0, neg_count = 0, zero_count = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] > 0)
            pos_count++;
        else if(arr[i] < 0)
            neg_count++;
        else
            zero_count++;
    }
    
    printf("Positive: %d\\n", pos_count);
    printf("Negative: %d\\n", neg_count);
    printf("Zeros: %d\\n", zero_count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, pos_count=0, neg_count=0, zero_count=0',
    'Step 2: Input size and array elements',
    'Step 3: Loop through each element',
    'Step 4: If element > 0, increment pos_count',
    'Step 5: Else if element < 0, increment neg_count',
    'Step 6: Else increment zero_count',
    'Step 7: Print all three counts'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [5, -3, 0, 8, -1, 0, 2]',
      execution: [
        'i=0: 5 > 0? YES, pos_count=1',
        'i=1: -3 < 0? YES, neg_count=1',
        'i=2: 0 = 0? YES, zero_count=1',
        'i=3: 8 > 0? YES, pos_count=2',
        'i=4: -1 < 0? YES, neg_count=2',
        'i=5: 0 = 0? YES, zero_count=2',
        'i=6: 2 > 0? YES, pos_count=3'
      ],
      output: 'Positive: 3\nNegative: 2\nZeros: 2'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
5 -3 0 8 -1 0 2
Positive: 3
Negative: 2
Zeros: 2`
};
