export const pointerProblem22 = {
  id: 'array_sum_pointer',
  title: 'Problem 22: Sum of Array Elements Using Pointers',
  description: 'Find sum of array elements without using a[i]',
  cProgram: `#include <stdio.h>
int main() {
    int arr[] = {5, 10, 15, 20, 25};
    int *ptr = arr;
    int sum = 0;
    for(int i = 0; i < 5; i++)
        sum += *(ptr + i);
    printf("Sum: %d\\n", sum);
    return 0;
}`,
  stepByStep: ['Create pointer to array', 'Loop using pointer arithmetic', 'Add each element to sum', 'Print total'],
  dryRun: [{input: 'No input', execution: ['Sum = 5+10+15+20+25 = 75'], output: 'Sum: 75'}],
  output: 'Array sum'
};
