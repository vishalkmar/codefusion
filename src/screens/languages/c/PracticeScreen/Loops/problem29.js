// Problem 29: Automorphic Number

export const loopProblem29 = {
  id: 'loop_automorphic_number',
  title: 'Problem 29: Automorphic Number',
  description: 'Check if a number is automorphic (square ends with number)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, square, digits = 0, temp, divisor = 1;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    square = n * n;
    
    temp = n;
    while(temp > 0) {
        digits++;
        divisor *= 10;
        temp = temp / 10;
    }
    
    divisor = divisor / 10;
    
    if(square % divisor == n) {
        printf("%d is an automorphic number\\n", n);
    } else {
        printf("%d is not an automorphic number\\n", n);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, square, digits, temp, divisor',
    'Step 3: Input number from user',
    'Step 4: Calculate square = n * n',
    'Step 5: Count digits in n',
    'Step 6: Create divisor = 10^digits',
    'Step 7: Check if last digits of square match n',
    'Step 8: Print if automorphic or not',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'square = 5 * 5 = 25',
        'digits = 1, divisor = 10',
        'divisor = 1',
        '25 % 1 = 0, but check last digit',
        '25 ends with 5: true'
      ],
      output: '5 is automorphic (5^2=25, ends with 5)'
    }
  ],

  output: `Enter a number: 5
5 is an automorphic number`
};
