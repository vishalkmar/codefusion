// Problem 33: Decimal to Binary

export const loopProblem33 = {
  id: 'loop_decimal_to_binary',
  title: 'Problem 33: Decimal to Binary',
  description: 'Convert a decimal number to binary',
  
  cProgram: `#include <stdio.h>

int main() {
    int decimal, binary = 0, i = 1, remainder;
    
    printf("Enter decimal number: ");
    scanf("%d", &decimal);
    
    int temp = decimal;
    while(temp > 0) {
        remainder = temp % 2;
        binary = binary + remainder * i;
        i = i * 10;
        temp = temp / 2;
    }
    
    printf("Binary: %d\\n", binary);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables decimal, binary, i, remainder',
    'Step 3: Initialize binary to 0, i to 1',
    'Step 4: Input decimal number from user',
    'Step 5: Use while loop while decimal > 0',
    'Step 6: Get remainder using % 2',
    'Step 7: Add remainder*i to binary',
    'Step 8: Multiply i by 10 for next position',
    'Step 9: Divide decimal by 2',
    'Step 10: Print binary value'
  ],

  dryRun: [
    {
      input: 'decimal = 13',
      execution: [
        '13%2=1, binary=1, i=10, temp=6',
        '6%2=0, binary=1, i=100, temp=3',
        '3%2=1, binary=101, i=1000, temp=1',
        '1%2=1, binary=1101, i=10000, temp=0'
      ],
      output: '13 (decimal) = 1101 (binary)'
    }
  ],

  output: `Enter decimal number: 13
Binary: 1101`
};
