// Problem 7: Nested Structure (Student with Address)

export const structProblem7 = {
  id: 'struct_nested_structures',
  title: 'Problem 7: Nested Structure (Student with Address)',
  description: 'Create nested structures for student and address',
  
  cProgram: `#include <stdio.h>

struct Address {
    char street[50];
    char city[30];
    int zipCode;
};

struct Student {
    int roll;
    char name[50];
    struct Address address;
    float marks;
};

int main() {
    struct Student s1;
    
    printf("Enter Student Information:\\n");
    printf("Roll number: ");
    scanf("%d", &s1.roll);
    
    printf("Name: ");
    scanf("%s", s1.name);
    
    printf("Marks: ");
    scanf("%f", &s1.marks);
    
    printf("\\nEnter Address Information:\\n");
    printf("Street: ");
    scanf("%s", s1.address.street);
    
    printf("City: ");
    scanf("%s", s1.address.city);
    
    printf("Zip Code: ");
    scanf("%d", &s1.address.zipCode);
    
    printf("\\n=== Student and Address Information ===\\n");
    printf("Roll: %d\\n", s1.roll);
    printf("Name: %s\\n", s1.name);
    printf("Marks: %.2f\\n", s1.marks);
    printf("Street: %s\\n", s1.address.street);
    printf("City: %s\\n", s1.address.city);
    printf("Zip Code: %d\\n", s1.address.zipCode);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Address with street, city, zipCode',
    'Step 3: Define struct Student containing:',
    '  - Simple members: roll, name, marks',
    '  - Nested struct: Address',
    'Step 4: Declare variable s1 of type struct Student',
    'Step 5: Input student information',
    'Step 6: Input address information',
    'Step 7: Access nested structure using s1.address.member',
    'Step 8: Display complete information',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'roll=101, name=John, marks=85.5, street=Main St, city=NYC, zip=10001',
      execution: [
        's1.roll = 101',
        's1.name = "John"',
        's1.marks = 85.5',
        's1.address.street = "Main St"',
        's1.address.city = "NYC"',
        's1.address.zipCode = 10001'
      ],
      output: 'Student with address information'
    }
  ],

  output: `Enter Student Information:
Roll number: 101
Name: John
Marks: 85.5

Enter Address Information:
Street: Main St
City: NYC
Zip Code: 10001

=== Student and Address Information ===
Roll: 101
Name: John
Marks: 85.50
Street: Main St
City: NYC
Zip Code: 10001`
};
