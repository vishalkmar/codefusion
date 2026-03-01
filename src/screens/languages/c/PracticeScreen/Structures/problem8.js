// Problem 8: Calculate Average Marks

export const structProblem8 = {
  id: 'struct_average_marks',
  title: 'Problem 8: Calculate Average Marks',
  description: 'Calculate and display average marks of students',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student students[3];
    int i;
    float sum = 0, average;
    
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
        sum += students[i].marks;
    }
    
    average = sum / 3;
    
    printf("\\n=== Class Statistics ===\\n");
    printf("Total Marks: %.2f\\n", sum);
    printf("Average Marks: %.2f\\n", average);
    
    printf("\\nStudents above average:\\n");
    for(i = 0; i < 3; i++) {
        if(students[i].marks > average) {
            printf("%s - %.2f\\n", students[i].name, students[i].marks);
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Declare array of structures, sum, and average',
    'Step 4: Input details for all students',
    'Step 5: Use for loop to calculate total sum',
    'Step 6: Calculate average = sum / number of students',
    'Step 7: Display total and average marks',
    'Step 8: Use another for loop to find above-average students',
    'Step 9: Display names of above-average students',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Marks: 85, 90, 78',
      execution: [
        'sum = 85 + 90 + 78 = 253',
        'average = 253 / 3 = 84.33',
        'Check 85 > 84.33: yes, display John',
        'Check 90 > 84.33: yes, display Sarah',
        'Check 78 > 84.33: no'
      ],
      output: 'Average and above-average students'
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

=== Class Statistics ===
Total Marks: 253.00
Average Marks: 84.33

Students above average:
John - 85.00
Sarah - 90.00`
};
