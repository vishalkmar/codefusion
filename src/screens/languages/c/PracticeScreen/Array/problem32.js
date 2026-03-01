// Problem 32: Find Element Appearing Once (Others Appear Twice)

export const arrayProblem32 = {
  id: 'element_appears_once',
  title: 'Problem 32: Find Element Appearing Once',
  description: 'Find element that appears once (all others appear exactly twice)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, result = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        result ^= arr[i];
    }
    
    printf("Element appearing once: %d\\n", result);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and array elements',
    'Step 2: Initialize result = 0',
    'Step 3: Use XOR operation on all elements',
    'Step 4: XOR property: a ^ a = 0, a ^ 0 = a',
    'Step 5: XOR of all pairs becomes 0, leaving only the single element',
    'Step 6: Print result'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [4, 2, 4, 3, 2, 8, 3]',
      execution: [
        'result = 0',
        'result = 0 ^ 4 = 4',
        'result = 4 ^ 2 = 6',
        'result = 6 ^ 4 = 2',
        'result = 2 ^ 3 = 1',
        'result = 1 ^ 2 = 3',
        'result = 3 ^ 8 = 11',
        'result = 11 ^ 3 = 8'
      ],
      output: 'Element appearing once: 8'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
4 2 4 3 2 8 3
Element appearing once: 8`
};
