// Problem 4: Find Highest Marks

export const structProblem4 = {
  id: 'struct_highest_marks',
  title: 'Problem 4: Find Highest Marks',
  description: 'Find student with highest marks from array',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student students[3];
    int i, maxIndex = 0;
    
    printf("Enter details for 3 students:\\n\\n");
    
    for(i = 0; i < 3; i++) {
        printf("Student %d:\\n", i + 1);
        printf("Enter roll number: ");
        scanf("%d", &students[i].roll);
        
        printf("Enter name: ");
        scanf("%s", students[i].name);
        
        printf("Enter marks: ");
        scanf("%f", &students[i].marks);
        printf("\\n");
    }
    
    for(i = 1; i < 3; i++) {
        if(students[i].marks > students[maxIndex].marks) {
            maxIndex = i;
        }
    }
    
    printf("=== Highest Marks ===\\n");
    printf("Roll: %d\\n", students[maxIndex].roll);
    printf("Name: %s\\n", students[maxIndex].name);
    printf("Marks: %.2f\\n", students[maxIndex].marks);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Declare array of 3 structures and maxIndex',
    'Step 4: Use for loop to input data for each student',
    'Step 5: Initialize maxIndex to 0',
    'Step 6: Use another for loop starting from i=1',
    'Step 7: Compare marks: if(students[i].marks > students[maxIndex].marks)',
    'Step 8: Update maxIndex when higher marks found',
    'Step 9: Display student with highest marks',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Student marks: 85, 90, 78',
      execution: [
        'maxIndex = 0 (marks=85)',
        'i=1: 90 > 85, maxIndex = 1',
        'i=2: 78 < 90, no change',
        'maxIndex = 1 (student with 90 marks)'
      ],
      output: 'Highest mark: 90'
    }
  ],

  output: `Enter details for 3 students:

Student 1:
Enter roll number: 101
Enter name: John
Enter marks: 85

Student 2:
Enter roll number: 102
Enter name: Sarah
Enter marks: 90

Student 3:
Enter roll number: 103
Enter name: Mike
Enter marks: 78

=== Highest Marks ===
Roll: 102
Name: Sarah
Marks: 90.00`
};
