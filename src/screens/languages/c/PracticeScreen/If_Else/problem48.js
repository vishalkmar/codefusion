// Problem 48: Student result: 5 subjects → fail if any < 33; else grade by average

export const ifElseProblem48 = {
  id: 'student_result',
  title: 'Problem 48: Student Result (5 Subjects) - Fail if Any < 33; Else Grade',
  description: 'Determine pass/fail and grade based on 5 subject marks',
  
  cProgram: `#include <stdio.h>

int main() {
    int marks1, marks2, marks3, marks4, marks5;
    float average;
    char grade;
    int fail = 0;
    
    printf("Enter marks for 5 subjects (0-100 each):\\n");
    printf("Subject 1: ");
    scanf("%d", &marks1);
    printf("Subject 2: ");
    scanf("%d", &marks2);
    printf("Subject 3: ");
    scanf("%d", &marks3);
    printf("Subject 4: ");
    scanf("%d", &marks4);
    printf("Subject 5: ");
    scanf("%d", &marks5);
    
    if (marks1 < 33 || marks2 < 33 || marks3 < 33 || marks4 < 33 || marks5 < 33) {
        printf("\\nRESULT: FAIL\\n");
        printf("Reason: Any subject marks < 33\\n");
    }
    else {
        average = (marks1 + marks2 + marks3 + marks4 + marks5) / 5.0;
        
        if (average >= 90) {
            grade = 'A';
        }
        else if (average >= 80) {
            grade = 'B';
        }
        else if (average >= 70) {
            grade = 'C';
        }
        else if (average >= 60) {
            grade = 'D';
        }
        else {
            grade = 'E';
        }
        
        printf("\\nRESULT: PASS\\n");
        printf("Average Marks: %.2f\\n", average);
        printf("Grade: %c\\n", grade);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for 5 subject marks, average, grade',
    'Step 3: Input marks for all 5 subjects',
    'Step 4: Check if any subject < 33',
    'Step 5: If yes, print "RESULT: FAIL" and exit',
    'Step 6: If no, calculate average = (sum of all marks) / 5',
    'Step 7: Determine grade based on average:',
    '   - >= 90: A, >= 80: B, >= 70: C, >= 60: D, else E',
    'Step 8: Print "RESULT: PASS" with average and grade',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'marks=[80, 75, 85, 70, 90]',
      execution: [
        'Check: Any < 33? NO',
        'average = (80+75+85+70+90)/5 = 80',
        'Check: 80 >= 80? TRUE',
        'grade = B',
        'Print: PASS with grade B'
      ],
      output: 'RESULT: PASS\nAverage Marks: 80.00\nGrade: B'
    }
  ],

  output: `Enter marks for 5 subjects (0-100 each):
Subject 1: 80
Subject 2: 75
Subject 3: 85
Subject 4: 70
Subject 5: 90

RESULT: PASS
Average Marks: 80.00
Grade: B`
};
