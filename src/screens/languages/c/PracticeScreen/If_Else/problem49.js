// Problem 49: Eligibility for loan: salary + cibil + age + job type rules combined

export const ifElseProblem49 = {
  id: 'loan_eligibility',
  title: 'Problem 49: Eligibility for Loan (Salary + CIBIL + Age + Job Type)',
  description: 'Check loan eligibility based on multiple conditions',
  
  cProgram: `#include <stdio.h>

int main() {
    float salary;
    int cibil_score, age;
    char job_type;
    
    printf("Enter monthly salary: ");
    scanf("%f", &salary);
    
    printf("Enter CIBIL score: ");
    scanf("%d", &cibil_score);
    
    printf("Enter age: ");
    scanf("%d", &age);
    
    printf("Enter job type (S/W): ");
    scanf(" %c", &job_type);
    
    if (salary >= 30000 && cibil_score >= 700 && age >= 21 && age <= 60 &&
        (job_type == 'S' || job_type == 'W')) {
        
        printf("\\nLOAN APPLICATION STATUS: APPROVED\\n");
        printf("Salary: Rs. %.2f\\n", salary);
        printf("CIBIL Score: %d\\n", cibil_score);
        printf("Age: %d\\n", age);
        printf("Job Type: %c\\n", job_type);
        printf("Congratulations! You are eligible for a loan.\\n");
    }
    else {
        printf("\\nLOAN APPLICATION STATUS: REJECTED\\n");
        printf("Required Criteria:\\n");
        printf("- Salary >= Rs. 30000\\n");
        printf("- CIBIL Score >= 700\\n");
        printf("- Age >= 21 and Age <= 60\\n");
        printf("- Job Type: S (Salaried) or W (Self-employed)\\n");
        
        if (salary < 30000) {
            printf("❌ Salary is less than required (%.2f < 30000)\\n", salary);
        }
        if (cibil_score < 700) {
            printf("❌ CIBIL Score is low (%d < 700)\\n", cibil_score);
        }
        if (age < 21 || age > 60) {
            printf("❌ Age is out of range (%d)\\n", age);
        }
        if (job_type != 'S' && job_type != 'W') {
            printf("❌ Invalid job type '%c'\\n", job_type);
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: salary, cibil_score, age, job_type',
    'Step 3: Input all four parameters from user',
    'Step 4: Check all eligibility conditions combined using AND:',
    '   - salary >= 30000',
    '   - cibil_score >= 700',
    '   - age >= 21 AND age <= 60',
    '   - job_type is S or W',
    'Step 5: If all conditions true, print "APPROVED" with details',
    'Step 6: Else print "REJECTED" with specific failures',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'salary=40000, CIBIL=750, age=35, job=S',
      execution: [
        'Check: 40000>=30000? TRUE',
        'Check: 750>=700? TRUE',
        'Check: 35>=21 && 35<=60? TRUE',
        'Check: S==S? TRUE',
        'All TRUE → APPROVED'
      ],
      output: 'LOAN APPLICATION STATUS: APPROVED\nSalary: Rs. 40000.00\nCIBIL Score: 750\nAge: 35\nJob Type: S\nCongratulations! You are eligible for a loan.'
    }
  ],

  output: `Enter monthly salary: 40000
Enter CIBIL score: 750
Enter age: 35
Enter job type (S/W): S

LOAN APPLICATION STATUS: APPROVED
Salary: Rs. 40000.00
CIBIL Score: 750
Age: 35
Job Type: S
Congratulations! You are eligible for a loan.`
};
