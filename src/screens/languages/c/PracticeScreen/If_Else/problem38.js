// Problem 38: Insurance eligibility (age + health + income conditions)

export const ifElseProblem38 = {
  id: 'insurance_eligibility',
  title: 'Problem 38: Insurance Eligibility (Age + Health + Income Conditions)',
  description: 'Check insurance eligibility based on age, health, and income',
  
  cProgram: `#include <stdio.h>

int main() {
    int age;
    int health_score;
    float income;
    
    printf("Enter age: ");
    scanf("%d", &age);
    
    printf("Enter health score (out of 100): ");
    scanf("%d", &health_score);
    
    printf("Enter annual income: ");
    scanf("%f", &income);
    
    if (age >= 18 && age <= 65 && health_score >= 70 && income >= 200000) {
        printf("\\nINSURANCE ELIGIBLE\\n");
        printf("Age: %d, Health Score: %d, Income: Rs. %.2f\\n", age, health_score, income);
    }
    else {
        printf("\\nINSURANCE NOT ELIGIBLE\\n");
        printf("Requirements: Age 18-65, Health >= 70, Income >= 200000\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: age (int), health_score (int), income (float)',
    'Step 3: Input age, health score, and annual income',
    'Step 4: Check eligibility conditions:',
    '   - Age >= 18 AND Age <= 65',
    '   - Health score >= 70',
    '   - Income >= 200000',
    'Step 5: If all conditions true, print "INSURANCE ELIGIBLE"',
    'Step 6: Else print "INSURANCE NOT ELIGIBLE" with requirements'
  ],

  dryRun: [
    {
      input: 'age=35, health_score=85, income=300000',
      execution: [
        'Check: 35>=18 && 35<=65 && 85>=70 && 300000>=200000?',
        'TRUE && TRUE && TRUE && TRUE = TRUE',
        'Print: "INSURANCE ELIGIBLE"'
      ],
      output: 'INSURANCE ELIGIBLE\nAge: 35, Health Score: 85, Income: Rs. 300000.00'
    }
  ],

  output: `Enter age: 35
Enter health score (out of 100): 85
Enter annual income: 300000

INSURANCE ELIGIBLE
Age: 35, Health Score: 85, Income: Rs. 300000.00`
};
