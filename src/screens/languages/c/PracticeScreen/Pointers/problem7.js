export const pointerProblem7 = {
  id: 'safe_null_dereference',
  title: 'Problem 7: Safe NULL Pointer Handling',
  description: 'Assign NULL and avoid dereferencing (safe check)',
  cProgram: `#include <stdio.h>
int main() {
    int num = 30;
    int *ptr = &num;
    printf("Value: %d\\n", *ptr);
    ptr = NULL;
    if(ptr != NULL)
        printf("Value: %d\\n", *ptr);
    else
        printf("Cannot dereference NULL pointer\\n");
    return 0;
}`,
  stepByStep: ['Create valid pointer with value', 'Print dereferenced value', 'Set pointer to NULL', 'Check before dereferencing', 'Safe handling prevents crash'],
  dryRun: [{input: 'No input', execution: ['First print: 30', 'ptr = NULL', 'Check: ptr != NULL is false'], output: 'Value: 30\nCannot dereference NULL pointer'}],
  output: 'Safe NULL handling'
};
