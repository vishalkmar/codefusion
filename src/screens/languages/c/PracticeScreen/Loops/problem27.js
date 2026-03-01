// Problem 27: Strong Number

export const loopProblem27 = {
  id: 'loop_strong_number',
  title: 'Problem 27: Strong Number',
  description: 'Check if a number is a strong number (sum of factorials)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, original, sum = 0, digit, fact;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    original = n;
    
    while(n > 0) {
        digit = n % 10;
        fact = 1;
        for(int i = 1; i <= digit; i++) {
            fact *= i;
        }
        sum += fact;
        n = n / 10;
    }
    
    if(sum == original) {
        printf("%d is a strong number\\n", original);
    } else {
        printf("%d is not a strong number\\n", original);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, original, sum, digit, fact',
    'Step 3: Initialize sum to 0',
    'Step 4: Input number from user',
    'Step 5: Store original number',
    'Step 6: Use while loop to extract digits',
    'Step 7: For each digit, calculate its factorial',
    'Step 8: Add factorial to sum',
    'Step 9: Compare sum with original',
    'Step 10: Print if strong or not'
  ],

  dryRun: [
    {
      input: 'n = 145',
      execution: [
        'digit=5: 5!=120, sum=120',
        'digit=4: 4!=24, sum=144',
        'digit=1: 1!=1, sum=145',
        '145 == 145: true'
      ],
      output: '145 is a strong number (1!+4!+5!=145)'
    }
  ],

  output: `Enter a number: 145
145 is a strong number`
};
