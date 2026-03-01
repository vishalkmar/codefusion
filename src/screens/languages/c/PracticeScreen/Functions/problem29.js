export const functionProblem29 = {
  id: 'largest_in_array',
  title: 'Problem 29: Largest Element in Array',
  description: 'Function to find largest element in array',
  cProgram: `#include <stdio.h>
int findLargest(int arr[], int n) {
    int max = arr[0];
    for(int i = 1; i < n; i++)
        if(arr[i] > max) max = arr[i];
    return max;
}
int main() {
    int arr[] = {3,7,2,9,5};
    printf("Largest: %d\\n", findLargest(arr, 5));
    return 0;
}`,
  stepByStep: ['Define findLargest(arr, n)', 'Initialize max with first element', 'Loop from 1 to n-1', 'Compare each element with max', 'Update max if larger element found', 'Return max'],
  dryRun: [{input: '[3,7,2,9,5]', execution: ['max=3', 'max=7 (7>3)', 'max=7 (2<7)', 'max=9 (9>7)', 'max=9 (5<9)'], output: 'Largest: 9'}],
  output: 'Largest element value'
};
