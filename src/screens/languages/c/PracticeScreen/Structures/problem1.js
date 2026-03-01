// Problem 1: Store and Display Student Information

export const structProblem1 = {
  id: 'struct_student_info',
  title: 'Problem 1: Store and Display Student Information',
  description: 'Create a structure to store and display student information',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
    char grade;
};

int main() {
    struct Student s1;
    
    printf("Enter roll number: ");
    scanf("%d", &s1.roll);
    
    printf("Enter name: ");
    scanf("%s", s1.name);
    
    printf("Enter marks: ");
    scanf("%f", &s1.marks);
    
    printf("Enter grade: ");
    scanf(" %c", &s1.grade);
    
    printf("\\n=== Student Information ===\\n");
    printf("Roll: %d\\n", s1.roll);
    printf("Name: %s\\n", s1.name);
    printf("Marks: %.2f\\n", s1.marks);
    printf("Grade: %c\\n", s1.grade);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student with members:',
    '  - roll (integer)',
    '  - name (character array)',
    '  - marks (float)',
    '  - grade (character)',
    'Step 3: In main, declare variable s1 of type struct Student',
    'Step 4: Input values for all members',
    'Step 5: Access members using dot operator (.)',
    'Step 6: Display all stored information',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'roll=101, name=John, marks=85.5, grade=B',
      execution: [
        's1.roll = 101',
        's1.name = "John"',
        's1.marks = 85.5',
        's1.grade = "B"'
      ],
      output: 'Student information displayed'
    }
  ],

  output: `Enter roll number: 101
Enter name: John
Enter marks: 85.5
Enter grade: B

=== Student Information ===
Roll: 101
Name: John
Marks: 85.50
Grade: B`
};
