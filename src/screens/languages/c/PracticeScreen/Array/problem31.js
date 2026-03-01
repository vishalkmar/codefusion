// Problem 31: Find Missing Number from 1..n

export const arrayProblem31 = {
  id: 'find_missing_number',
  title: 'Problem 31: Find Missing Number from 1..n',
  description: 'Find missing number in array of size n-1 containing numbers from 1 to n',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    long long sum = 0, expected_sum = 0;
    
    printf("Enter n (array has n-1 elements): ");
    scanf("%d", &n);
    
    int arr[n-1];
    
    printf("Enter %d elements (should be from 1 to %d):\\n", n-1, n);
    for(i = 0; i < n - 1; i++) {
        scanf("%d", &arr[i]);
        sum += arr[i];
    }
    
    expected_sum = (long long)n * (n + 1) / 2;
    
    int missing = expected_sum - sum;
    
    printf("Missing number: %d\\n", missing);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input n (total numbers should be 1 to n)',
    'Step 2: Read n-1 elements (one is missing)',
    'Step 3: Calculate sum of array elements',
    'Step 4: Calculate expected sum: n*(n+1)/2',
    'Step 5: Missing number = expected_sum - actual_sum',
    'Step 6: Print missing number'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [1, 2, 4, 5] (missing 3)',
      execution: [
        'sum = 1 + 2 + 4 + 5 = 12',
        'expected_sum = 5*6/2 = 15',
        'missing = 15 - 12 = 3'
      ],
      output: 'Missing number: 3'
    }
  ],

  output: `Enter n (array has n-1 elements): 5
Enter 4 elements (should be from 1 to 5):
1 2 4 5
Missing number: 3`
};
