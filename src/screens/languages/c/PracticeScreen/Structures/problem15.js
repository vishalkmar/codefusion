// Problem 15: Student Management Menu System

export const structProblem15 = {
  id: 'struct_student_management',
  title: 'Problem 15: Student Management Menu System',
  description: 'Create menu-driven student management system',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

struct Student students[3];
int studentCount = 0;

void addStudent() {
    if(studentCount < 3) {
        printf("Enter roll number: ");
        scanf("%d", &students[studentCount].roll);
        
        printf("Enter name: ");
        scanf("%s", students[studentCount].name);
        
        printf("Enter marks: ");
        scanf("%f", &students[studentCount].marks);
        
        studentCount++;
        printf("Student added successfully!\\n");
    } else {
        printf("Cannot add more students!\\n");
    }
}

void displayAll() {
    if(studentCount == 0) {
        printf("No students to display!\\n");
        return;
    }
    
    printf("\\n=== All Students ===\\n");
    for(int i = 0; i < studentCount; i++) {
        printf("\\nStudent %d:\\n", i + 1);
        printf("Roll: %d\\n", students[i].roll);
        printf("Name: %s\\n", students[i].name);
        printf("Marks: %.2f\\n", students[i].marks);
    }
}

int main() {
    int choice;
    
    do {
        printf("\\n=== Student Management System ===\\n");
        printf("1. Add Student\\n");
        printf("2. Display All\\n");
        printf("3. Exit\\n");
        printf("Enter choice: ");
        scanf("%d", &choice);
        
        switch(choice) {
            case 1:
                addStudent();
                break;
            case 2:
                displayAll();
                break;
            case 3:
                printf("Thank you!\\n");
                break;
            default:
                printf("Invalid choice!\\n");
        }
    } while(choice != 3);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Create global array of students and studentCount',
    'Step 4: Create addStudent() function',
    'Step 5: Create displayAll() function',
    'Step 6: In main, create menu-driven interface',
    'Step 7: Use do-while loop for continuous menu',
    'Step 8: Use switch for different operations',
    'Step 9: Handle input and validation',
    'Step 10: Exit on choice 3'
  ],

  dryRun: [
    {
      input: 'Add 2 students, then display',
      execution: [
        'Display menu',
        'Read choice: 1, add student',
        'Read choice: 1, add another student',
        'Read choice: 2, display all students'
      ],
      output: 'Menu system adds and displays students'
    }
  ],

  output: `=== Student Management System ===
1. Add Student
2. Display All
3. Exit
Enter choice: 1
Enter roll number: 101
Enter name: John
Enter marks: 85
Student added successfully!

=== Student Management System ===
Enter choice: 1
Enter roll number: 102
Enter name: Sarah
Enter marks: 90
Student added successfully!

=== Student Management System ===
Enter choice: 2

=== All Students ===

Student 1:
Roll: 101
Name: John
Marks: 85.00

Student 2:
Roll: 102
Name: Sarah
Marks: 90.00`
};
