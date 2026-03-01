// Problem 6: Sort Students by Marks

export const structProblem6 = {
  id: 'struct_sort_by_marks',
  title: 'Problem 6: Sort Students by Marks',
  description: 'Sort students in descending order of marks',
  
  cProgram: `#include <stdio.h>
#include <string.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student students[3], temp;
    int i, j;
    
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
    
    for(i = 0; i < 3; i++) {
        for(j = i + 1; j < 3; j++) {
            if(students[i].marks < students[j].marks) {
                temp = students[i];
                students[i] = students[j];
                students[j] = temp;
            }
        }
    }
    
    printf("\\n=== Students Sorted by Marks (Descending) ===\\n");
    for(i = 0; i < 3; i++) {
        printf("\\nRoll: %d\\n", students[i].roll);
        printf("Name: %s\\n", students[i].name);
        printf("Marks: %.2f\\n", students[i].marks);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and string.h',
    'Step 2: Define struct Student',
    'Step 3: Declare array of structures and temp variable',
    'Step 4: Input details for all students',
    'Step 5: Use nested for loop for bubble sort',
    'Step 6: Compare marks of adjacent students',
    'Step 7: If first is less than second, swap entire records',
    'Step 8: After sorting, display all records',
    'Step 9: Records displayed in descending order of marks',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Marks: 85, 90, 78',
      execution: [
        'Compare 85 and 90: swap (90->first)',
        'Compare 90 and 78: no swap',
        'Compare 90 and 85: no swap',
        'Compare 85 and 78: swap (85->first)',
        'Final order: 90, 85, 78'
      ],
      output: 'Students sorted in descending order'
    }
  ],

  output: `Enter details for 3 students:

=== Students Sorted by Marks (Descending) ===

Roll: 102
Name: Sarah
Marks: 90.00

Roll: 101
Name: John
Marks: 85.00

Roll: 103
Name: Mike
Marks: 78.00`
};
