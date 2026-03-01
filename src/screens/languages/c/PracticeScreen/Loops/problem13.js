// Problem 13: LCM (Least Common Multiple)

export const loopProblem13 = {
  id: 'loop_lcm',
  title: 'Problem 13: LCM (Least Common Multiple)',
  description: 'Find the LCM of two numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int a, b, x, y, lcm;
    
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    
    x = a;
    y = b;
    
    while(a != b) {
        if(a > b) {
            a = a - b;
        } else {
            b = b - a;
        }
    }
    
    lcm = (x * y) / a;
    printf("LCM: %d\\n", lcm);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables a, b, x, y, lcm',
    'Step 3: Input two numbers from user',
    'Step 4: Store copies in x and y',
    'Step 5: Use subtraction method until a == b',
    'Step 6: The final value of a is GCD',
    'Step 7: Calculate LCM = (x * y) / GCD',
    'Step 8: Print the LCM',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'a = 12, b = 18',
      execution: [
        'x=12, y=18, a=12, b=18',
        'a!=b: b>a, b=18-12=6',
        'a!=b: a>b, a=12-6=6',
        'a==b: exit loop, GCD=6',
        'lcm = (12*18)/6 = 216/6 = 36'
      ],
      output: 'LCM: 36'
    }
  ],

  output: `Enter two numbers: 12 18
LCM: 36`
};
