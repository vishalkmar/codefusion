// Problem 10: Find smallest of 3 numbers

export const ifElseProblem10 = {
  id: 'smallest_3_numbers',
  title: 'Problem 10: Find Smallest of 3 Numbers',
  description: 'Find and display the smallest among three given numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2, num3, smallest;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    printf("Enter third number: ");
    scanf("%d", &num3);
    
    if (num1 < num2 && num1 < num3) {
        smallest = num1;
    }
    else if (num2 < num1 && num2 < num3) {
        smallest = num2;
    }
    else {
        smallest = num3;
    }
    
    printf("Smallest number is: %d\\n", smallest);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare four integer variables: num1, num2, num3, smallest',
    'Step 3: Input three numbers from user',
    'Step 4: Check if num1 < num2 AND num1 < num3',
    'Step 5: If true, smallest = num1',
    'Step 6: Else check if num2 < num1 AND num2 < num3',
    'Step 7: If true, smallest = num2',
    'Step 8: Else set smallest = num3',
    'Step 9: Print the smallest number',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'num1 = 30, num2 = 15, num3 = 25',
      execution: [
        'Check: 30 < 15 && 30 < 25?',
        'Result: FALSE',
        'Check: 15 < 30 && 15 < 25?',
        'Result: TRUE',
        'Set smallest = 15',
        'Print: "Smallest number is: 15"'
      ],
      output: 'Smallest number is: 15'
    },
    {
      input: 'num1 = 5, num2 = 50, num3 = 20',
      execution: [
        'Check: 5 < 50 && 5 < 20?',
        'Result: TRUE',
        'Set smallest = 5',
        'Print: "Smallest number is: 5"'
      ],
      output: 'Smallest number is: 5'
    }
  ],

  output: `Enter first number: 30
Enter second number: 15
Enter third number: 25
Smallest number is: 15

Enter first number: 5
Enter second number: 50
Enter third number: 20
Smallest number is: 5`
};
