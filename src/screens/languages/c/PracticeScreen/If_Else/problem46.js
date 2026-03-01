// Problem 46: Validate date (dd/mm/yyyy) including leap year February

export const ifElseProblem46 = {
  id: 'date_validation',
  title: 'Problem 46: Validate Date (dd/mm/yyyy) Including Leap Year February',
  description: 'Validate date considering all months and leap year for February',
  
  cProgram: `#include <stdio.h>

int main() {
    int day, month, year;
    int valid = 1;
    
    printf("Enter date (DD MM YYYY): ");
    scanf("%d %d %d", &day, &month, &year);
    
    if (month < 1 || month > 12) {
        printf("DATE IS INVALID\\n");
        printf("Invalid month: %d (should be 1-12)\\n", month);
        return 0;
    }
    
    int max_days;
    if (month == 2) {
        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
            max_days = 29;
        }
        else {
            max_days = 28;
        }
    }
    else if (month == 4 || month == 6 || month == 9 || month == 11) {
        max_days = 30;
    }
    else {
        max_days = 31;
    }
    
    if (day < 1 || day > max_days) {
        printf("DATE IS INVALID\\n");
        printf("Invalid day: %d (should be 1-%d for month %d)\\n", day, max_days, month);
    }
    else {
        printf("DATE IS VALID\\n");
        printf("Date: %02d/%02d/%04d\\n", day, month, year);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for day, month, year, and valid flag',
    'Step 3: Input date in DD MM YYYY format',
    'Step 4: Validate month (1-12)',
    'Step 5: Determine max days based on month:',
    '   - February: 28 or 29 (check leap year)',
    '   - April, June, September, November: 30 days',
    '   - Others: 31 days',
    'Step 6: Validate day based on max_days',
    'Step 7: Print "VALID" or "INVALID" with reasons',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'day=29, month=2, year=2020',
      execution: [
        'Check: month valid? YES (valid 1-12)',
        'Check leap: (2020%4==0 && 2020%100!=0)? TRUE',
        'max_days = 29',
        'Check: 29 in range 1-29? YES',
        'Print: "DATE IS VALID"'
      ],
      output: 'DATE IS VALID\nDate: 29/02/2020'
    }
  ],

  output: `Enter date (DD MM YYYY): 29 2 2020
DATE IS VALID
Date: 29/02/2020`
};
