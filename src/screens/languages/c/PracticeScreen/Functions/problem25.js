export const functionProblem25 = {
  id: 'sort_array_func',
  title: 'Problem 25: Sort Array using Function',
  description: 'Function to sort array in ascending order using bubble sort',
  cProgram: `#include <stdio.h>
void sortArray(int arr[], int n) {
    for(int i = 0; i < n-1; i++)
        for(int j = 0; j < n-1-i; j++)
            if(arr[j] > arr[j+1]) {
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
}
int main() {
    int arr[] = {5,2,8,1,9};
    int n = 5;
    sortArray(arr, n);
    for(int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
  stepByStep: ['Define sortArray(arr, n)', 'Implement bubble sort logic', 'Compare adjacent elements', 'Swap if first is greater than second', 'Repeat until sorted'],
  dryRun: [{input: '[5,2,8,1,9]', execution: ['Pass 1: 2,5,8,1,9', 'Pass 2: 2,5,1,8,9', 'Pass 3: 2,1,5,8,9', 'Pass 4: 1,2,5,8,9'], output: '1 2 5 8 9'}],
  output: 'Sorted array in ascending order'
};
