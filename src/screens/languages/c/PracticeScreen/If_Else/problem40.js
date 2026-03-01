// Problem 40: Days in month (month number input, Feb depends on leap year)

export const ifElseProblem40 = {
  id: 'days_in_month',
  title: 'Problem 40: Days in Month (Month Number Input, Feb Depends on Leap Year)',
  description: 'Determine number of days in a month considering leap year for February',
  
  cProgram: `#include <stdio.h>

int main() {
    int month, year, days;
    
    printf("Enter month number (1-12): ");
    scanf("%d", &month);
    
    printf("Enter year: ");
    scanf("%d", &year);
    
    if (month == 2) {
        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
            days = 29;
            printf("February %d has 29 days (Leap Year)\\n", year);
        }
        else {
            days = 28;
            printf("February %d has 28 days\\n", year);
        }
    }
    else if (month == 4 || month == 6 || month == 9 || month == 11) {
        days = 30;
        printf("Month %d has 30 days\\n", month);
    }
    else if (month >= 1 && month <= 12) {
        days = 31;
        printf("Month %d has 31 days\\n", month);
    }
    else {
        printf("Invalid month number\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: month, year, days',
    'Step 3: Input month number and year',
    'Step 4: Check if month is February',
    'Step 5: If Feb, check if year is leap year',
    '   - Leap year: (divisible by 4 AND not by 100) OR divisible by 400',
    'Step 6: If leap year, days = 29, else days = 28',
    'Step 7: Check if month is 30-day month (4,6,9,11)',
    'Step 8: Else if month 1-12, days = 31',
    'Step 9: Print number of days'
  ],

  dryRun: [
    {
      input: 'month=2, year=2020',
      execution: [
        'Check: 2 == 2? TRUE',
        'Check leap: (2020%4==0 && 2020%100!=0)?',
        'TRUE && TRUE = TRUE',
        'days = 29',
        'Print: "February 2020 has 29 days"'
      ],
      output: 'February 2020 has 29 days (Leap Year)'
    }
  ],

  output: `Enter month number (1-12): 2
Enter year: 2020
February 2020 has 29 days (Leap Year)`
};
