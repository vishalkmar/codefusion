// Problem 6: Count Even and Odd Numbers

export const arrayProblem6 = {
  id: 'count_even_odd',
  title: 'Problem 6: Count Even and Odd Numbers',
  description: 'Count how many even and odd numbers are in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, even_count = 0, odd_count = 0;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        if(arr[i] % 2 == 0)
            even_count++;
        else
            odd_count++;
    }
    
    printf("Even numbers: %d\\n", even_count);
    printf("Odd numbers: %d\\n", odd_count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, even_count=0, odd_count=0',
    'Step 2: Input size and array elements',
    'Step 3: Loop through all elements',
    'Step 4: Check if element % 2 == 0 (even)',
    'Step 5: Increment even_count if true',
    'Step 6: Otherwise increment odd_count',
    'Step 7: Print both counts'
  ],

  dryRun: [
    {
      input: 'n = 6, arr = [2, 5, 8, 3, 10, 7]',
      execution: [
        'i=0: 2%2=0 (EVEN), even_count=1',
        'i=1: 5%2=1 (ODD), odd_count=1',
        'i=2: 8%2=0 (EVEN), even_count=2',
        'i=3: 3%2=1 (ODD), odd_count=2',
        'i=4: 10%2=0 (EVEN), even_count=3',
        'i=5: 7%2=1 (ODD), odd_count=3'
      ],
      output: 'Even numbers: 3\nOdd numbers: 3'
    }
  ],

  output: `Enter number of elements: 6
Enter 6 elements:
2 5 8 3 10 7
Even numbers: 3
Odd numbers: 3`
};
