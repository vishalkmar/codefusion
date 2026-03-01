// Problem 5: Search Student by Roll Number

export const structProblem5 = {
  id: 'struct_search_by_roll',
  title: 'Problem 5: Search Student by Roll Number',
  description: 'Search for student using roll number',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student students[3];
    int i, searchRoll, found = 0;
    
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
    
    printf("Enter roll number to search: ");
    scanf("%d", &searchRoll);
    
    for(i = 0; i < 3; i++) {
        if(students[i].roll == searchRoll) {
            printf("\\n=== Student Found ===\\n");
            printf("Roll: %d\\n", students[i].roll);
            printf("Name: %s\\n", students[i].name);
            printf("Marks: %.2f\\n", students[i].marks);
            found = 1;
            break;
        }
    }
    
    if(!found) {
        printf("\\nStudent not found!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Declare array of structures and searchRoll variable',
    'Step 4: Input details for all students',
    'Step 5: Input roll number to search',
    'Step 6: Use for loop to search through array',
    'Step 7: Compare each student roll with searchRoll',
    'Step 8: If match found, display record and set found=1',
    'Step 9: If not found after loop, display message',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Students stored, search roll=102',
      execution: [
        'i=0: students[0].roll(101) != 102',
        'i=1: students[1].roll(102) == 102, found=1',
        'Display student record and break'
      ],
      output: 'Student with roll 102 found'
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

Enter roll number to search: 102

=== Student Found ===
Roll: 102
Name: Sarah
Marks: 90.00`
};
