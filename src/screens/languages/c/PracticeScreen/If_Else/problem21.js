// Problem 21: Grade system (A/B/C/D/F) based on marks ranges

export const ifElseProblem21 = {
  id: 'grade_system',
  title: 'Problem 21: Grade System (A/B/C/D/F) Based on Marks Ranges',
  description: 'Assign grades based on marks obtained by student',
  
  cProgram: `#include <stdio.h>

int main() {
    int marks;
    
    printf("Enter marks (0-100): ");
    scanf("%d", &marks);
    
    if (marks >= 90) {
        printf("Grade: A (Excellent)\\n");
    }
    else if (marks >= 80) {
        printf("Grade: B (Very Good)\\n");
    }
    else if (marks >= 70) {
        printf("Grade: C (Good)\\n");
    }
    else if (marks >= 60) {
        printf("Grade: D (Satisfactory)\\n");
    }
    else if (marks >= 33) {
        printf("Grade: E (Pass)\\n");
    }
    else {
        printf("Grade: F (Fail)\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable marks',
    'Step 3: Input marks from user (0-100)',
    'Step 4: Check if marks >= 90, grade = A',
    'Step 5: Check if marks >= 80, grade = B',
    'Step 6: Check if marks >= 70, grade = C',
    'Step 7: Check if marks >= 60, grade = D',
    'Step 8: Check if marks >= 33, grade = E',
    'Step 9: Else grade = F',
    'Step 10: Print grade with description'
  ],

  dryRun: [
    {
      input: 'marks = 95',
      execution: [
        'Check: 95 >= 90?',
        'Result: TRUE',
        'Print: "Grade: A (Excellent)"'
      ],
      output: 'Grade: A (Excellent)'
    },
    {
      input: 'marks = 75',
      execution: [
        'Check: 75 >= 90? FALSE',
        'Check: 75 >= 80? FALSE',
        'Check: 75 >= 70? TRUE',
        'Print: "Grade: C (Good)"'
      ],
      output: 'Grade: C (Good)'
    }
  ],

  output: `Enter marks (0-100): 95
Grade: A (Excellent)

Enter marks (0-100): 75
Grade: C (Good)`
};
