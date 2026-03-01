export const pointerProblem24 = {
  id: 'array_reverse_pointer',
  title: 'Problem 24: Reverse Array Using Two Pointers',
  description: 'Reverse an array using two pointers (start/end swap)',
  cProgram: `#include <stdio.h>
int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int *start = arr;
    int *end = arr + 4;
    printf("Original: ");
    for(int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n");
    while(start < end) {
        int temp = *start;
        *start = *end;
        *end = temp;
        start++;
        end--;
    }
    printf("Reversed: ");
    for(int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
  stepByStep: ['Create two pointers at start and end', 'Swap elements using pointers', 'Move pointers towards center', 'Continue until pointers meet'],
  dryRun: [{input: 'No input', execution: ['Swap 1,5 then 2,4 then meet'], output: 'Original: 1 2 3 4 5\nReversed: 5 4 3 2 1'}],
  output: 'Reversed array'
};
