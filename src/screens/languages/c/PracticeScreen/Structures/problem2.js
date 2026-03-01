// Problem 2: Employee Record

export const structProblem2 = {
  id: 'struct_employee_record',
  title: 'Problem 2: Employee Record',
  description: 'Create a structure to store employee information',
  
  cProgram: `#include <stdio.h>

struct Employee {
    int empId;
    char name[50];
    char department[30];
    double salary;
    int yearsOfService;
};

int main() {
    struct Employee emp;
    
    printf("Enter Employee ID: ");
    scanf("%d", &emp.empId);
    
    printf("Enter Name: ");
    scanf("%s", emp.name);
    
    printf("Enter Department: ");
    scanf("%s", emp.department);
    
    printf("Enter Salary: ");
    scanf("%lf", &emp.salary);
    
    printf("Enter Years of Service: ");
    scanf("%d", &emp.yearsOfService);
    
    printf("\\n=== Employee Record ===\\n");
    printf("ID: %d\\n", emp.empId);
    printf("Name: %s\\n", emp.name);
    printf("Department: %s\\n", emp.department);
    printf("Salary: Rs. %.2f\\n", emp.salary);
    printf("Years of Service: %d\\n", emp.yearsOfService);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Employee with members:',
    '  - empId (integer)',
    '  - name (string)',
    '  - department (string)',
    '  - salary (double)',
    '  - yearsOfService (integer)',
    'Step 3: Declare variable emp of type struct Employee',
    'Step 4: Input all employee details',
    'Step 5: Display complete employee record',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'empId=1001, name=Alice, dept=HR, salary=50000, years=5',
      execution: [
        'emp.empId = 1001',
        'emp.name = "Alice"',
        'emp.department = "HR"',
        'emp.salary = 50000',
        'emp.yearsOfService = 5'
      ],
      output: 'Employee record created and displayed'
    }
  ],

  output: `Enter Employee ID: 1001
Enter Name: Alice
Enter Department: HR
Enter Salary: 50000
Enter Years of Service: 5

=== Employee Record ===
ID: 1001
Name: Alice
Department: HR
Salary: Rs. 50000.00
Years of Service: 5`
};
