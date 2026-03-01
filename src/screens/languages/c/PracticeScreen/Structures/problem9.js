// Problem 9: Structure as Function Argument

export const structProblem9 = {
  id: 'struct_as_function_arg',
  title: 'Problem 9: Structure as Function Argument',
  description: 'Pass structure to function for processing',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

void displayStudent(struct Student s) {
    printf("Roll: %d\\n", s.roll);
    printf("Name: %s\\n", s.name);
    printf("Marks: %.2f\\n", s.marks);
    
    if(s.marks >= 80) {
        printf("Grade: A\\n");
    } else if(s.marks >= 70) {
        printf("Grade: B\\n");
    } else {
        printf("Grade: C\\n");
    }
}

int main() {
    struct Student s1;
    
    printf("Enter Student Information:\\n");
    printf("Roll number: ");
    scanf("%d", &s1.roll);
    
    printf("Name: ");
    scanf("%s", s1.name);
    
    printf("Marks: ");
    scanf("%f", &s1.marks);
    
    printf("\\n=== Student Information with Grade ===\\n");
    displayStudent(s1);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Create function displayStudent that takes struct as parameter',
    'Step 4: In function, display all member values',
    'Step 5: Calculate and display grade based on marks',
    'Step 6: In main, declare variable and input data',
    'Step 7: Call displayStudent function passing structure',
    'Step 8: Structure is passed by value (copy)',
    'Step 9: Function displays information and grade',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'roll=101, name=John, marks=85',
      execution: [
        'In main: s1 initialized with data',
        'Call: displayStudent(s1)',
        'In function: Compare 85 >= 80',
        'Display: Grade = A'
      ],
      output: 'Student info with calculated grade'
    }
  ],

  output: `Enter Student Information:
Roll number: 101
Name: John
Marks: 85

=== Student Information with Grade ===
Roll: 101
Name: John
Marks: 85.00
Grade: A`
};
