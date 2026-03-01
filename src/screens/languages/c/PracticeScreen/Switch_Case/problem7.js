// Problem 7: Grade Menu System

export const switchCaseProblem7 = {
  id: 'grade_menu_system',
  title: 'Problem 7: Student Grade Menu System',
  description: 'Perform grade-related operations using switch-case menu',
  
  cProgram: `#include <stdio.h>

int main() {
    int choice;
    char grade;
    int marks;
    
    printf("=== Grade System Menu ===\\n");
    printf("1. Convert marks to grade\\n");
    printf("2. Show grade value\\n");
    printf("3. Exit\\n");
    printf("Enter choice: ");
    scanf("%d", &choice);
    
    switch(choice) {
        case 1:
            printf("Enter marks (0-100): ");
            scanf("%d", &marks);
            if(marks >= 90)
                printf("Grade: A\\n");
            else if(marks >= 80)
                printf("Grade: B\\n");
            else if(marks >= 70)
                printf("Grade: C\\n");
            else
                printf("Grade: F\\n");
            break;
        case 2:
            printf("Enter grade: ");
            scanf(" %c", &grade);
            switch(grade) {
                case 'A':
                    printf("Excellent!\\n");
                    break;
                case 'B':
                    printf("Very Good!\\n");
                    break;
                case 'C':
                    printf("Good!\\n");
                    break;
                default:
                    printf("Invalid grade!\\n");
            }
            break;
        case 3:
            printf("Exiting...\\n");
            break;
        default:
            printf("Invalid choice!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: choice, grade, marks',
    'Step 3: Display menu options',
    'Step 4: Input user choice',
    'Step 5: Use outer switch-case for main menu:',
    '   - Case 1: Convert marks to grade using if-else',
    '   - Case 2: Show grade value using nested switch-case',
    '   - Case 3: Exit program',
    '   - Default: Invalid choice',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'choice = 1, marks = 85',
      execution: [
        'Check: choice == 1? TRUE',
        'Execute case 1:',
        'Input marks = 85',
        'Check: 85 >= 90? FALSE',
        'Check: 85 >= 80? TRUE',
        'Print: Grade B'
      ],
      output: 'Grade: B'
    },
    {
      input: 'choice = 2, grade = "A"',
      execution: [
        'Check: choice == 1? FALSE',
        'Check: choice == 2? TRUE',
        'Execute case 2:',
        'Input grade = A',
        'Check nested switch: grade == "A"? TRUE',
        'Print: Excellent!'
      ],
      output: 'Excellent!'
    }
  ],

  output: `=== Grade System Menu ===
1. Convert marks to grade
2. Show grade value
3. Exit
Enter choice: 1
Enter marks (0-100): 85
Grade: B`
};
