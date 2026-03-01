// Problem 10: Pointer to Structure

export const structProblem10 = {
  id: 'struct_pointer',
  title: 'Problem 10: Pointer to Structure',
  description: 'Use pointer to access structure members',
  
  cProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[50];
    float marks;
};

int main() {
    struct Student s1;
    struct Student *ptr = &s1;
    
    printf("Enter Student Information:\\n");
    printf("Roll number: ");
    scanf("%d", &ptr->roll);
    
    printf("Name: ");
    scanf("%s", ptr->name);
    
    printf("Marks: ");
    scanf("%f", &ptr->marks);
    
    printf("\\n=== Student Information (Using Pointer) ===\\n");
    printf("Roll: %d\\n", ptr->roll);
    printf("Name: %s\\n", ptr->name);
    printf("Marks: %.2f\\n", ptr->marks);
    
    printf("\\nAlternative access using dot operator:\\n");
    printf("Roll: %d\\n", s1.roll);
    printf("Name: %s\\n", s1.name);
    printf("Marks: %.2f\\n", s1.marks);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Student',
    'Step 3: Declare struct variable s1',
    'Step 4: Declare pointer ptr pointing to s1: ptr = &s1',
    'Step 5: Access members using arrow operator (->)',
    'Step 6: Input data using ptr->member',
    'Step 7: Display data using ptr->member',
    'Step 8: Arrow operator (->) is used with pointers',
    'Step 9: Dot operator (.) is used with variables',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'roll=101, name=John, marks=85',
      execution: [
        'ptr = &s1 (pointer to s1)',
        'ptr->roll = 101',
        'ptr->name = "John"',
        'ptr->marks = 85.0',
        'Display using pointer and variable'
      ],
      output: 'Both methods access same data'
    }
  ],

  output: `Enter Student Information:
Roll number: 101
Name: John
Marks: 85

=== Student Information (Using Pointer) ===
Roll: 101
Name: John
Marks: 85.00

Alternative access using dot operator:
Roll: 101
Name: John
Marks: 85.00`
};
