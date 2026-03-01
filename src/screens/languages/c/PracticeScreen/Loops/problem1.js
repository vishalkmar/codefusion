// Problem 1: Print 1 to 100

export const loopProblem1 = {
  id: 'loop_1_to_100',
  title: 'Problem 1: Print 1 to 100',
  description: 'Print all numbers from 1 to 100 using a loop',
  
  cProgram: `#include <stdio.h>

int main() {
    int i;
    
    for(i = 1; i <= 100; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variable i',
    'Step 3: Use for loop starting from i=1',
    'Step 4: Continue loop while i <= 100',
    'Step 5: Print each number with space',
    'Step 6: Increment i by 1 after each iteration',
    'Step 7: Print newline after loop completes',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'No input required',
      execution: [
        'i=1: print 1',
        'i=2: print 2',
        'i=3: print 3',
        '...',
        'i=99: print 99',
        'i=100: print 100',
        'i=101: exit loop'
      ],
      output: '1 2 3 4 5 ... 99 100'
    }
  ],

  output: `1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100`
};
