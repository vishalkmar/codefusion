// Problem 6: Maximum of Two Numbers

export const functionProblem6 = {
  id: 'max_two_numbers',
  title: 'Problem 6: Maximum of Two Numbers',
  description: 'Create a function to find maximum of two numbers',
  
  cProgram: `#include <stdio.h>

void findMax(int a, int b) {
    if(a > b)
        printf("Maximum: %d\\n", a);
    else
        printf("Maximum: %d\\n", b);
}

int main() {
    int x, y;
    printf("Enter two numbers: ");
    scanf("%d %d", &x, &y);
    findMax(x, y);
    return 0;
}`,
  
  stepByStep: [
    'Define function findMax(int a, int b)',
    'Compare a and b',
    'Print the larger number',
    'Read two numbers in main()',
    'Call findMax() with both numbers'
  ],
  
  dryRun: [
    {
      input: '15 8',
      execution: [
        'x = 15, y = 8',
        'Call findMax(15, 8)',
        '15 > 8 is true',
        'Print: Maximum: 15'
      ],
      output: 'Maximum: 15'
    }
  ],
  
  output: 'The maximum of two numbers'
};
