// Problem 3: Find Average of Elements

export const arrayProblem3 = {
  id: 'array_average',
  title: 'Problem 3: Find Average of Elements',
  description: 'Calculate the average of all elements in an array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    float avg;
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    for(i = 0; i < n; i++) {
        sum += arr[i];
    }
    
    avg = (float)sum / n;
    
    printf("Average: %.2f\\n", avg);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare variables: n, i, sum=0, avg',
    'Step 2: Input size and array elements',
    'Step 3: Calculate sum of all elements',
    'Step 4: Divide sum by number of elements',
    'Step 5: Cast to float for decimal result',
    'Step 6: Print average with 2 decimal places',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5, arr = [10, 20, 30, 40, 50]',
      execution: [
        'sum = 10+20+30+40+50 = 150',
        'avg = 150/5 = 30.00'
      ],
      output: 'Average: 30.00'
    }
  ],

  output: `Enter number of elements: 5
Enter 5 elements:
10 20 30 40 50
Average: 30.00`
};
