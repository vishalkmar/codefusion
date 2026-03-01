export const pointerProblem6 = {
  id: 'null_pointer_check',
  title: 'Problem 6: Check NULL Pointer',
  description: 'Check if a pointer is NULL or not',
  cProgram: `#include <stdio.h>
int main() {
    int num = 50;
    int *ptr1 = &num;
    int *ptr2 = NULL;
    if(ptr1 != NULL)
        printf("ptr1 is valid\\n");
    else
        printf("ptr1 is NULL\\n");
    if(ptr2 == NULL)
        printf("ptr2 is NULL\\n");
    else
        printf("ptr2 is valid\\n");
    return 0;
}`,
  stepByStep: ['Create valid pointer ptr1', 'Create NULL pointer ptr2', 'Check ptr1 != NULL', 'Check ptr2 == NULL'],
  dryRun: [{input: 'No input', execution: ['ptr1 assigned', 'ptr2 = NULL'], output: 'ptr1 is valid\nptr2 is NULL'}],
  output: 'NULL check results'
};
