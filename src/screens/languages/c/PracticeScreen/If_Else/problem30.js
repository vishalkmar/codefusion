// Problem 30: Second largest among 3 numbers

export const ifElseProblem30 = {
  id: 'second_largest_3numbers',
  title: 'Problem 30: Second Largest Among 3 Numbers',
  description: 'Find and display the second largest among three given numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2, num3, second_largest;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    printf("Enter third number: ");
    scanf("%d", &num3);
    
    if ((num1 >= num2 && num1 <= num3) || (num1 >= num3 && num1 <= num2)) {
        second_largest = num1;
    }
    else if ((num2 >= num1 && num2 <= num3) || (num2 >= num3 && num2 <= num1)) {
        second_largest = num2;
    }
    else {
        second_largest = num3;
    }
    
    printf("Second largest number is: %d\\n", second_largest);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare four integer variables',
    'Step 3: Input three numbers from user',
    'Step 4: Check if num1 is between num2 and num3',
    'Step 5: If yes, num1 is second largest',
    'Step 6: Else check if num2 is between num1 and num3',
    'Step 7: If yes, num2 is second largest',
    'Step 8: Else num3 is second largest',
    'Step 9: Print second largest number'
  ],

  dryRun: [
    {
      input: 'num1=20, num2=10, num3=30',
      execution: [
        'Check: (20>=10 && 20<=30) || (20>=30 && 20<=10)?',
        '(TRUE && TRUE) || (FALSE && FALSE)?',
        'TRUE',
        'second_largest = 20'
      ],
      output: 'Second largest number is: 20'
    }
  ],

  output: `Enter first number: 20
Enter second number: 10
Enter third number: 30
Second largest number is: 20`
};
