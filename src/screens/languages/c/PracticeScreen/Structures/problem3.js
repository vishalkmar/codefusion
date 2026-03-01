// Problem 3: Array of Structures (Multiple Students)

export const structProblem3 = {
  id: 'struct_array_students',
  title: 'Problem 3: Array of Structures (Multiple Students)',
  description: 'Store and display information of multiple students',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student students[3];
    int i;
    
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
    
    printf("=== Student Details ===\\n");
    for(i = 0; i < 3; i++) {
        printf("\\nStudent %d:\\n", i + 1);
        printf("Roll: %d\\n", students[i].roll);
        printf("Name: %s\\n", students[i].name);
        printf("Marks: %.2f\\n", students[i].marks);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: In main, declare array of 3 structures',
    'Step 4: Use for loop to input data for each student',
    'Step 5: Access each structure using array index',
    'Step 6: Access members using array[i].member',
    'Step 7: Use another for loop to display all records',
    'Step 8: Print complete information for each student',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'Three students with roll, name, marks',
      execution: [
        'i=0: Input student 1 details',
        'i=1: Input student 2 details',
        'i=2: Input student 3 details',
        'Display all three records'
      ],
      output: 'All student records displayed'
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

=== Student Details ===
Student 1:
Roll: 101
Name: John
Marks: 85.00

Student 2:
Roll: 102
Name: Sarah
Marks: 90.00

Student 3:
Roll: 103
Name: Mike
Marks: 78.00`
};
