// Problem 11: Update Employee Salary

export const structProblem11 = {
  id: 'struct_update_salary',
  title: 'Problem 11: Update Employee Salary',
  description: 'Modify employee salary through pointer',
  
  cProgram: `#include <stdio.h>

struct Employee {
    int empId;
    char name[50];
    double salary;
    int experience;
};

void updateSalary(struct Employee *emp) {
    double increment;
    
    if(emp->experience < 2) {
        increment = emp->salary * 0.05;
    } else if(emp->experience < 5) {
        increment = emp->salary * 0.10;
    } else {
        increment = emp->salary * 0.15;
    }
    
    emp->salary += increment;
    printf("Increment given: Rs. %.2f\\n", increment);
}

int main() {
    struct Employee emp;
    
    printf("Enter Employee Information:\\n");
    printf("Employee ID: ");
    scanf("%d", &emp.empId);
    
    printf("Name: ");
    scanf("%s", emp.name);
    
    printf("Current Salary: ");
    scanf("%lf", &emp.salary);
    
    printf("Experience (years): ");
    scanf("%d", &emp.experience);
    
    printf("\\n=== Before Update ===\\n");
    printf("ID: %d, Name: %s, Salary: Rs. %.2f\\n", 
           emp.empId, emp.name, emp.salary);
    
    updateSalary(&emp);
    
    printf("\\n=== After Update ===\\n");
    printf("ID: %d, Name: %s, Salary: Rs. %.2f\\n",
           emp.empId, emp.name, emp.salary);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Employee',
    'Step 3: Create function updateSalary taking pointer parameter',
    'Step 4: In function, calculate increment based on experience',
    'Step 5: If experience < 2: 5% increment',
    'Step 6: If experience < 5: 10% increment',
    'Step 7: Otherwise: 15% increment',
    'Step 8: Update salary: emp->salary += increment',
    'Step 9: In main, input employee data',
    'Step 10: Call updateSalary passing address'
  ],

  dryRun: [
    {
      input: 'Salary=50000, experience=3',
      execution: [
        'Experience 3 < 5: increment = 50000 * 0.10 = 5000',
        'emp->salary = 50000 + 5000 = 55000',
        'Display before and after'
      ],
      output: 'Salary updated based on experience'
    }
  ],

  output: `Enter Employee Information:
Employee ID: 1001
Name: Alice
Current Salary: 50000
Experience (years): 3

=== Before Update ===
ID: 1001, Name: Alice, Salary: Rs. 50000.00
Increment given: Rs. 5000.00

=== After Update ===
ID: 1001, Name: Alice, Salary: Rs. 55000.00`
};
