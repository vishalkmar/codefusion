// Problem 29: Largest among 4 numbers

export const ifElseProblem29 = {
  id: 'largest_4_numbers',
  title: 'Problem 29: Largest Among 4 Numbers',
  description: 'Find and display the largest among four given numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int num1, num2, num3, num4, largest;
    
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    printf("Enter third number: ");
    scanf("%d", &num3);
    
    printf("Enter fourth number: ");
    scanf("%d", &num4);
    
    if (num1 > num2 && num1 > num3 && num1 > num4) {
        largest = num1;
    }
    else if (num2 > num1 && num2 > num3 && num2 > num4) {
        largest = num2;
    }
    else if (num3 > num1 && num3 > num2 && num3 > num4) {
        largest = num3;
    }
    else {
        largest = num4;
    }
    
    printf("Largest number is: %d\\n", largest);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare five integer variables: num1, num2, num3, num4, largest',
    'Step 3: Input four numbers from user',
    'Step 4: Compare num1 with all others',
    'Step 5: If num1 is greatest, set largest = num1',
    'Step 6: Else compare num2 with remaining numbers',
    'Step 7: Else compare num3 with num2 and num4',
    'Step 8: Else largest = num4',
    'Step 9: Print the largest number'
  ],

  dryRun: [
    {
      input: 'num1=10, num2=20, num3=5, num4=15',
      execution: [
        'Check: 10>20 && 10>5 && 10>15? FALSE',
        'Check: 20>10 && 20>5 && 20>15? TRUE',
        'largest = 20'
      ],
      output: 'Largest number is: 20'
    }
  ],

  output: `Enter first number: 10
Enter second number: 20
Enter third number: 5
Enter fourth number: 15
Largest number is: 20`
};
