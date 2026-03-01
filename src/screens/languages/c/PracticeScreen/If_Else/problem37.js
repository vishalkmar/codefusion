// Problem 37: Admission eligibility (marks in PCM + total percentage conditions)

export const ifElseProblem37 = {
  id: 'admission_eligibility',
  title: 'Problem 37: Admission Eligibility (Marks in PCM + Total Percentage)',
  description: 'Check admission eligibility based on PCM marks and total percentage',
  
  cProgram: `#include <stdio.h>

int main() {
    float physics, chemistry, maths, total, percentage;
    
    printf("Enter Physics marks: ");
    scanf("%f", &physics);
    
    printf("Enter Chemistry marks: ");
    scanf("%f", &chemistry);
    
    printf("Enter Maths marks: ");
    scanf("%f", &maths);
    
    total = physics + chemistry + maths;
    percentage = (total / 300) * 100;
    
    if (physics >= 40 && chemistry >= 40 && maths >= 40 && percentage >= 60) {
        printf("\\nADMISSION ELIGIBLE\\n");
        printf("Total Marks: %.2f/300\\n", total);
        printf("Percentage: %.2f%%\\n", percentage);
    }
    else {
        printf("\\nADMISSION NOT ELIGIBLE\\n");
        printf("Eligibility: PCM >= 40 each, Total percentage >= 60\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for physics, chemistry, maths, total, percentage',
    'Step 3: Input marks for all three subjects',
    'Step 4: Calculate total = physics + chemistry + maths',
    'Step 5: Calculate percentage = (total / 300) * 100',
    'Step 6: Check eligibility conditions:',
    '   - Physics >= 40',
    '   - Chemistry >= 40',
    '   - Maths >= 40',
    '   - Percentage >= 60',
    'Step 7: If all conditions true, print "ADMISSION ELIGIBLE"',
    'Step 8: Else print "ADMISSION NOT ELIGIBLE"'
  ],

  dryRun: [
    {
      input: 'Physics=70, Chemistry=65, Maths=75',
      execution: [
        'total = 70 + 65 + 75 = 210',
        'percentage = (210/300)*100 = 70%',
        'Check: 70>=40 && 65>=40 && 75>=40 && 70>=60?',
        'Result: TRUE',
        'Print: "ADMISSION ELIGIBLE"'
      ],
      output: 'ADMISSION ELIGIBLE\nTotal Marks: 210.00/300\nPercentage: 70.00%'
    }
  ],

  output: `Enter Physics marks: 70
Enter Chemistry marks: 65
Enter Maths marks: 75

ADMISSION ELIGIBLE
Total Marks: 210.00/300
Percentage: 70.00%`
};
