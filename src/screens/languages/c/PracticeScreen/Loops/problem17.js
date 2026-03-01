// Problem 17: Remove All Zeros from Number

export const loopProblem17 = {
  id: 'loop_remove_zeros',
  title: 'Problem 17: Remove All Zeros from Number',
  description: 'Remove all zero digits from a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, new_num = 0, multiplier = 1, digit;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        digit = n % 10;
        if(digit != 0) {
            new_num = digit * multiplier + new_num;
            multiplier *= 10;
        }
        n = n / 10;
    }
    
    printf("Number after removing zeros: %d\\n", new_num);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, new_num, multiplier, digit',
    'Step 3: Initialize new_num to 0, multiplier to 1',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using n % 10',
    'Step 7: If digit is not 0, add it to new_num',
    'Step 8: Update multiplier by multiplying by 10',
    'Step 9: Remove digit using n / 10',
    'Step 10: Print new number'
  ],

  dryRun: [
    {
      input: 'n = 10203',
      execution: [
        'n=10203: digit=3, new_num=3, multiplier=10, n=1020',
        'n=1020: digit=0, skip, n=102',
        'n=102: digit=2, new_num=23, multiplier=100, n=10',
        'n=10: digit=0, skip, n=1',
        'n=1: digit=1, new_num=123, multiplier=1000, n=0'
      ],
      output: '123'
    }
  ],

  output: `Enter a number: 10203
Number after removing zeros: 123`
};
