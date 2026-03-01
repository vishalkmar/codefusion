// Problem 6: Days in Month Finder

export const switchCaseProblem6 = {
  id: 'days_in_month',
  title: 'Problem 6: Find Days in Month',
  description: 'Determine number of days in a given month (ignoring leap year)',
  
  cProgram: `#include <stdio.h>

int main() {
    int month, days;
    
    printf("Enter month number (1-12): ");
    scanf("%d", &month);
    
    switch(month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            days = 31;
            break;
        case 4:
        case 6:
        case 9:
        case 11:
            days = 30;
            break;
        case 2:
            days = 28;
            break;
        default:
            days = 0;
            printf("Invalid month!\\n");
    }
    
    if(days != 0)
        printf("Month %d has %d days\\n", month, days);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: month, days',
    'Step 3: Input month number from user',
    'Step 4: Use switch-case to determine days:',
    '   - Cases 1,3,5,7,8,10,12: 31 days (fall-through)',
    '   - Cases 4,6,9,11: 30 days',
    '   - Case 2: 28 days (February)',
    '   - Default: 0 days (invalid month)',
    'Step 5: Print the number of days if valid',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'month = 1',
      execution: [
        'Check case 1? TRUE',
        'Fall-through multiple cases',
        'Set days = 31',
        'Check: days != 0? TRUE',
        'Print: Month 1 has 31 days'
      ],
      output: 'Month 1 has 31 days'
    },
    {
      input: 'month = 2',
      execution: [
        'Check cases 1,3,5,7,8,10,12 (all FALSE)',
        'Check cases 4,6,9,11 (all FALSE)',
        'Check case 2? TRUE',
        'Set days = 28',
        'Print: Month 2 has 28 days'
      ],
      output: 'Month 2 has 28 days'
    }
  ],

  output: `Enter month number (1-12): 1
Month 1 has 31 days

Enter month number (1-12): 2
Month 2 has 28 days

Enter month number (1-12): 4
Month 4 has 30 days`
};
