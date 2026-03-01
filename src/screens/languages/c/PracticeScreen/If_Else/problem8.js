// Problem 8: Check two numbers are equal or not

export const ifElseProblem8 = {
  id: 'equal_check',
  title: 'Problem 8: Check Two Numbers are Equal or Not',
  description: 'Check whether two given numbers are equal',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    if (num1 == num2) {
        printf("Numbers are EQUAL\\n");
    }
    else {
        printf("Numbers are NOT EQUAL\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variables num1 and num2',
    'Step 3: Input first number from user',
    'Step 4: Input second number from user',
    'Step 5: Use equality operator (==) to compare',
    'Step 6: If num1 == num2, print "Numbers are EQUAL"',
    'Step 7: Otherwise print "Numbers are NOT EQUAL"',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'num1 = 10, num2 = 10',
      execution: [
        'Check: 10 == 10?',
        'Result: TRUE',
        'Print: "Numbers are EQUAL"'
      ],
      output: 'Numbers are EQUAL'
    },
    {
      input: 'num1 = 15, num2 = 25',
      execution: [
        'Check: 15 == 25?',
        'Result: FALSE',
        'Print: "Numbers are NOT EQUAL"'
      ],
      output: 'Numbers are NOT EQUAL'
    }
  ],

  output: `Enter first number: 10
Enter second number: 10
Numbers are EQUAL

Enter first number: 15
Enter second number: 25
Numbers are NOT EQUAL`
};
