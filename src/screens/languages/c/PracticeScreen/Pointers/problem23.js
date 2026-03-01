export const pointerProblem23 = {
  id: 'array_max_pointer',
  title: 'Problem 23: Maximum Element in Array Using Pointers',
  description: 'Find maximum element using pointers only',
  cProgram: `#include <stdio.h>
int main() {
    int arr[] = {3, 7, 2, 9, 5, 1, 8};
    int *ptr = arr;
    int max = *ptr;
    for(int i = 1; i < 7; i++)
        if(*(ptr + i) > max)
            max = *(ptr + i);
    printf("Maximum: %d\\n", max);
    return 0;
}`,
  stepByStep: ['Create pointer to array', 'Initialize max with first element', 'Compare each element', 'Update max if larger found'],
  dryRun: [{input: 'No input', execution: ['max=3', 'Compare all: 7>3, 9>7'], output: 'Maximum: 9'}],
  output: 'Maximum value'
};
