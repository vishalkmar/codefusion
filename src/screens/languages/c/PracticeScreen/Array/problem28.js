// Problem 28: Find Pair with Given Sum (Two-Sum O(n^2))

export const arrayProblem28 = {
  id: 'find_pair_sum',
  title: 'Problem 28: Find Pair with Given Sum',
  description: 'Find a pair of elements that sum to a given value (O(n²) approach)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, target, found = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Enter target sum: ");
    scanf("%d", &target);
    
    printf("Pairs that sum to %d:\\n", target);
    
    for(i = 0; i < n - 1; i++) {
        for(j = i + 1; j < n; j++) {
            if(arr[i] + arr[j] == target) {
                printf("%d + %d = %d\\n", arr[i], arr[j], target);
                found = 1;
            }
        }
    }
    
    if(!found)
        printf("No pairs found\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size, array elements, and target sum',
    'Step 2: Use nested loops to check all pairs',
    'Step 3: Outer loop: i from 0 to n-2',
    'Step 4: Inner loop: j from i+1 to n-1',
    'Step 5: If arr[i] + arr[j] == target, print the pair',
    'Step 6: Mark found=1 if pair exists',
    'Step 7: Print "No pairs found" if none exist'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [2, 7, 11, 15, 3], target = 9',
      execution: [
        'i=0: 2+7=9? YES, print 2+7=9',
        'i=0: 2+11=13? NO',
        'i=0: 2+15=17? NO',
        'i=0: 2+3=5? NO',
        'i=1: 7+11=18? NO',
        'i=1: 7+15=22? NO',
        'i=1: 7+3=10? NO',
        'Continue...'
      ],
      output: 'Pairs that sum to 9:\n2 + 7 = 9'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
2 7 11 15 3
Enter target sum: 9
Pairs that sum to 9:
2 + 7 = 9`
};
