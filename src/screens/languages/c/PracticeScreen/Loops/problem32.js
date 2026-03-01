// Problem 32: Binary to Decimal

export const loopProblem32 = {
  id: 'loop_binary_to_decimal',
  title: 'Problem 32: Binary to Decimal',
  description: 'Convert a binary number to decimal',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    long binary, decimal = 0;
    int digit, i = 0;
    
    printf("Enter binary number: ");
    scanf("%ld", &binary);
    
    long temp = binary;
    while(temp > 0) {
        digit = temp % 10;
        decimal += digit * pow(2, i);
        temp = temp / 10;
        i++;
    }
    
    printf("Decimal: %ld\\n", decimal);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h libraries',
    'Step 2: Declare variables binary, decimal, digit, i',
    'Step 3: Initialize decimal to 0, i to 0',
    'Step 4: Input binary number from user',
    'Step 5: Use while loop while binary > 0',
    'Step 6: Extract last digit (0 or 1)',
    'Step 7: Multiply digit by 2^i and add to decimal',
    'Step 8: Remove last digit using / 10',
    'Step 9: Increment i for next power',
    'Step 10: Print decimal value'
  ],

  dryRun: [
    {
      input: 'binary = 1101',
      execution: [
        'i=0: digit=1, decimal=1*2^0=1',
        'i=1: digit=0, decimal=1+0*2^1=1',
        'i=2: digit=1, decimal=1+1*2^2=5',
        'i=3: digit=1, decimal=5+1*2^3=13'
      ],
      output: '1101 (binary) = 13 (decimal)'
    }
  ],

  output: `Enter binary number: 1101
Decimal: 13`
};
