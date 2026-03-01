export const functionProblem26 = {
  id: 'linear_search_func',
  title: 'Problem 26: Linear Search using Function',
  description: 'Function to perform linear search in array',
  cProgram: `#include <stdio.h>
int linearSearch(int arr[], int n, int x) {
    for(int i = 0; i < n; i++)
        if(arr[i] == x) return i;
    return -1;
}
int main() {
    int arr[] = {3,5,2,8,6};
    int n = 5, search = 8;
    int res = linearSearch(arr, n, search);
    printf(res == -1 ? "Not found\\n" : "Found at index %d\\n", res);
    return 0;
}`,
  stepByStep: ['Define linearSearch(arr, n, x)', 'Loop through each element', 'Compare with search value', 'Return index if found', 'Return -1 if not found'],
  dryRun: [{input: 'search 8 in [3,5,2,8,6]', execution: ['Iterate: i=0(3), i=1(5), i=2(2), i=3(8) found'], output: 'Found at index 3'}],
  output: 'Index of element or -1'
};
