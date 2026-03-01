export const pointerProblem25 = {
  id: 'count_even_odd',
  title: 'Problem 25: Count Even and Odd Elements',
  description: 'Count even and odd elements using pointers',
  cProgram: `#include <stdio.h>
int main() {
    int arr[] = {1, 2, 3, 4, 5, 6, 7, 8};
    int *ptr = arr;
    int even = 0, odd = 0;
    for(int i = 0; i < 8; i++) {
        if(*(ptr + i) % 2 == 0)
            even++;
        else
            odd++;
    }
    printf("Even: %d\\n", even);
    printf("Odd: %d\\n", odd);
    return 0;
}`,
  stepByStep: ['Create pointer to array', 'Loop through array', 'Check if element is even or odd', 'Count each type'],
  dryRun: [{input: 'No input', execution: ['Even: 2,4,6,8 = 4', 'Odd: 1,3,5,7 = 4'], output: 'Even: 4\nOdd: 4'}],
  output: 'Even and odd counts'
};
