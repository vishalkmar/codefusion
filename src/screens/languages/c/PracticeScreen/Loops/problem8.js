// Problem 8: Armstrong Number

export const loopProblem8 = {
  id: 'loop_armstrong_number',
  title: 'Problem 8: Armstrong Number',
  description: 'Check if a number is an Armstrong number',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    int n, original, sum = 0, remainder, digits = 0, temp;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    original = n;
    temp = n;
    
    while(temp > 0) {
        digits++;
        temp = temp / 10;
    }
    
    temp = n;
    while(temp > 0) {
        remainder = temp % 10;
        sum += pow(remainder, digits);
        temp = temp / 10;
    }
    
    if(sum == original) {
        printf("%d is an Armstrong number\\n", original);
    } else {
        printf("%d is not an Armstrong number\\n", original);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h libraries',
    'Step 2: Declare variables n, original, sum, remainder, digits, temp',
    'Step 3: Initialize sum to 0, digits to 0',
    'Step 4: Input value of n from user',
    'Step 5: Store n in original',
    'Step 6: Count total digits in n',
    'Step 7: For each digit, calculate digit^digits',
    'Step 8: Add each result to sum',
    'Step 9: Compare sum with original',
    'Step 10: Print if Armstrong or not'
  ],

  dryRun: [
    {
      input: 'n = 153',
      execution: [
        'original = 153, temp = 153',
        'Count digits: digits = 3',
        'Extract digits and calculate: 1^3 + 5^3 + 3^3',
        '1^3 = 1, sum = 1',
        '5^3 = 125, sum = 126',
        '3^3 = 27, sum = 153',
        '153 == 153: true'
      ],
      output: '153 is an Armstrong number'
    }
  ],

  output: `Enter a number: 153
153 is an Armstrong number`
};
