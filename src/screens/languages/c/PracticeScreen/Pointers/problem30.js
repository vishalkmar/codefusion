export const pointerProblem30 = {
  id: 'malloc_basic',
  title: 'Problem 30: Dynamic Memory Allocation with malloc',
  description: 'Use malloc to allocate, check NULL, store, print, then free',
  cProgram: `#include <stdio.h>
#include <stdlib.h>
int main() {
    int *ptr = (int*)malloc(sizeof(int));
    if(ptr == NULL)
        printf("Memory allocation failed\\n");
    else {
        printf("Enter a number: ");
        scanf("%d", ptr);
        printf("Value: %d\\n", *ptr);
        free(ptr);
        ptr = NULL;
        printf("Memory freed successfully\\n");
    }
    return 0;
}`,
  stepByStep: ['Allocate memory using malloc', 'Check if allocation successful', 'Use allocated memory', 'Free memory using free()', 'Set pointer to NULL'],
  dryRun: [{input: '25', execution: ['malloc allocates 4 bytes', 'Store 25', 'Print 25', 'free releases memory'], output: 'Enter a number: 25\nValue: 25\nMemory freed successfully'}],
  output: 'Dynamic allocation demo'
};
