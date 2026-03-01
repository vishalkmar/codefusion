export const basicProblem24 = {
  id: 'next_prev_number',
  title: 'Problem 24: Next and Previous Number',
  description: 'Input a number and print next number and previous number',
  cProgram: `#include <stdio.h>
int main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    printf("Previous: %d\\n", num - 1);
    printf("Current: %d\\n", num);
    printf("Next: %d\\n", num + 1);
    return 0;
}`,
  stepByStep: ['Read a number', 'Calculate previous = num - 1', 'Print current = num', 'Calculate next = num + 1'],
  dryRun: [{input: '50', execution: ['Previous = 50 - 1 = 49', 'Current = 50', 'Next = 50 + 1 = 51'], output: 'Previous: 49\nCurrent: 50\nNext: 51'}],
  output: 'Previous and next numbers'
};
