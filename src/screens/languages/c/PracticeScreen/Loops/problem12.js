// Problem 12: GCD (Greatest Common Divisor)

export const loopProblem12 = {
  id: 'loop_gcd',
  title: 'Problem 12: GCD (Greatest Common Divisor)',
  description: 'Find the GCD of two numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int a, b, temp, gcd;
    
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    
    while(b != 0) {
        temp = b;
        b = a % b;
        a = temp;
    }
    
    gcd = a;
    printf("GCD: %d\\n", gcd);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables a, b, temp, gcd',
    'Step 3: Input two numbers from user',
    'Step 4: Use Euclidean algorithm with while loop',
    'Step 5: While b != 0:',
    'Step 6:   Store b in temp',
    'Step 7:   Set b = a % b',
    'Step 8:   Set a = temp',
    'Step 9: When loop ends, a contains GCD',
    'Step 10: Print GCD'
  ],

  dryRun: [
    {
      input: 'a = 48, b = 18',
      execution: [
        'a=48, b=18',
        'temp=18, b=48%18=12, a=18',
        'temp=12, b=18%12=6, a=12',
        'temp=6, b=12%6=0, a=6',
        'b=0: exit loop',
        'gcd = 6'
      ],
      output: 'GCD: 6'
    }
  ],

  output: `Enter two numbers: 48 18
GCD: 6`
};
