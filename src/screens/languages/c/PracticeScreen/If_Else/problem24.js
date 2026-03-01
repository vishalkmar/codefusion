// Problem 24: Calculate gross salary (HRA/DA rules by basic salary range)

export const ifElseProblem24 = {
  id: 'gross_salary_calc',
  title: 'Problem 24: Calculate Gross Salary (HRA/DA by Basic Salary Range)',
  description: 'Calculate gross salary including HRA and DA based on salary slabs',
  
  cProgram: `#include <stdio.h>

int main() {
    float basic, hra, da, gross;
    
    printf("Enter basic salary: ");
    scanf("%f", &basic);
    
    if (basic < 10000) {
        hra = basic * 0.20;
        da = basic * 0.80;
    }
    else if (basic >= 10000 && basic < 20000) {
        hra = basic * 0.25;
        da = basic * 0.90;
    }
    else {
        hra = basic * 0.30;
        da = basic * 1.00;
    }
    
    gross = basic + hra + da;
    
    printf("Basic Salary: Rs. %.2f\\n", basic);
    printf("HRA: Rs. %.2f\\n", hra);
    printf("DA: Rs. %.2f\\n", da);
    printf("Gross Salary: Rs. %.2f\\n", gross);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare float variables: basic, hra, da, gross',
    'Step 3: Input basic salary from user',
    'Step 4: Determine HRA and DA based on basic salary ranges:',
    '   - <10000: HRA=20%, DA=80%',
    '   - 10000-20000: HRA=25%, DA=90%',
    '   - >20000: HRA=30%, DA=100%',
    'Step 5: Calculate gross salary = basic + hra + da',
    'Step 6: Print all salary components'
  ],

  dryRun: [
    {
      input: 'basic = 15000',
      execution: [
        'Check: 15000 < 10000? FALSE',
        'Check: 15000 >= 10000 && 15000 < 20000? TRUE',
        'hra = 15000 * 0.25 = 3750',
        'da = 15000 * 0.90 = 13500',
        'gross = 15000 + 3750 + 13500 = 32250'
      ],
      output: 'Basic Salary: Rs. 15000.00\nHRA: Rs. 3750.00\nDA: Rs. 13500.00\nGross Salary: Rs. 32250.00'
    }
  ],

  output: `Enter basic salary: 15000
Basic Salary: Rs. 15000.00
HRA: Rs. 3750.00
DA: Rs. 13500.00
Gross Salary: Rs. 32250.00`
};
