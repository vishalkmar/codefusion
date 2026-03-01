// Problem 50: Menu-based system using if-else only (no switch): 1) even/odd 2) max 3) leap year 4) grade

export const ifElseProblem50 = {
  id: 'menu_system',
  title: 'Problem 50: Menu-Based System Using If-Else Only',
  description: 'Menu-driven program for multiple operations: even/odd, max, leap year, grade',
  
  cProgram: `#include <stdio.h>

int main() {
    int choice;
    
    printf("\\n----- MENU -----\\n");
    printf("1. Check Even/Odd\\n");
    printf("2. Find Maximum of Two Numbers\\n");
    printf("3. Check Leap Year\\n");
    printf("4. Assign Grade Based on Marks\\n");
    printf("\\nEnter your choice (1-4): ");
    scanf("%d", &choice);
    
    if (choice == 1) {
        int number;
        printf("Enter a number: ");
        scanf("%d", &number);
        
        if (number % 2 == 0) {
            printf("%d is EVEN\\n", number);
        }
        else {
            printf("%d is ODD\\n", number);
        }
    }
    else if (choice == 2) {
        int num1, num2;
        printf("Enter first number: ");
        scanf("%d", &num1);
        printf("Enter second number: ");
        scanf("%d", &num2);
        
        if (num1 > num2) {
            printf("Maximum: %d\\n", num1);
        }
        else if (num2 > num1) {
            printf("Maximum: %d\\n", num2);
        }
        else {
            printf("Both numbers are equal\\n");
        }
    }
    else if (choice == 3) {
        int year;
        printf("Enter a year: ");
        scanf("%d", &year);
        
        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
            printf("%d is a LEAP YEAR\\n", year);
        }
        else {
            printf("%d is NOT a leap year\\n", year);
        }
    }
    else if (choice == 4) {
        int marks;
        printf("Enter marks (0-100): ");
        scanf("%d", &marks);
        
        if (marks >= 90) {
            printf("Grade: A\\n");
        }
        else if (marks >= 80) {
            printf("Grade: B\\n");
        }
        else if (marks >= 70) {
            printf("Grade: C\\n");
        }
        else if (marks >= 60) {
            printf("Grade: D\\n");
        }
        else if (marks >= 33) {
            printf("Grade: E\\n");
        }
        else {
            printf("Grade: F (FAIL)\\n");
        }
    }
    else {
        printf("Invalid choice! Please enter 1, 2, 3, or 4\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Display menu with 4 options',
    'Step 3: Input user choice',
    'Step 4: Use nested if-else for each choice:',
    'Choice 1: Even/Odd - Check number % 2',
    'Choice 2: Max of Two - Compare and print larger',
    'Choice 3: Leap Year - Apply leap year logic',
    'Choice 4: Grade - Assign grade based on marks',
    'Step 5: If invalid choice, print error message',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'choice=1, number=7',
      execution: [
        'Check: choice == 1? TRUE',
        'Execute choice 1 block',
        'Check: 7 % 2 == 0? FALSE',
        'Print: "7 is ODD"'
      ],
      output: 'Choice 1: 7 is ODD'
    },
    {
      input: 'choice=4, marks=85',
      execution: [
        'Check: choice == 4? TRUE (after checking 1,2,3)',
        'Execute choice 4 block',
        'Check: 85 >= 80? TRUE',
        'Print: "Grade: B"'
      ],
      output: 'Choice 4: Grade: B'
    }
  ],

  output: `----- MENU -----
1. Check Even/Odd
2. Find Maximum of Two Numbers
3. Check Leap Year
4. Assign Grade Based on Marks

Enter your choice (1-4): 1
Enter a number: 7
7 is ODD

----- MENU -----
1. Check Even/Odd
2. Find Maximum of Two Numbers
3. Check Leap Year
4. Assign Grade Based on Marks

Enter your choice (1-4): 4
Enter marks (0-100): 85
Grade: B`
};
