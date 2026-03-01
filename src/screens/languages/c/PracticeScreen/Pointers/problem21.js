export const pointerProblem21 = {
  id: 'array_print_pointer',
  title: 'Problem 21: Read and Print Array Using Pointers',
  description: 'Read array and print elements using pointer arithmetic',
  cProgram: `#include <stdio.h>
int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int *ptr = arr;
    printf("Array elements using pointer arithmetic:\\n");
    for(int i = 0; i < 5; i++)
        printf("%d ", *(ptr + i));
    printf("\\n");
    return 0;
}`,
  stepByStep: ['Declare array', 'Create pointer to first element', 'Use pointer arithmetic *(ptr+i)', 'Access each element'],
  dryRun: [{input: 'No input', execution: ['*(ptr+0)=10, *(ptr+1)=20, ...'], output: '10 20 30 40 50'}],
  output: 'Array elements'
};
