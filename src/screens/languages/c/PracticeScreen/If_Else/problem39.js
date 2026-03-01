// Problem 39: Compare dates: which date is earlier (dd/mm/yyyy)

export const ifElseProblem39 = {
  id: 'compare_dates',
  title: 'Problem 39: Compare Dates: Which Date is Earlier (dd/mm/yyyy)',
  description: 'Compare two dates and determine which one is earlier',
  
  cProgram: `#include <stdio.h>

int main() {
    int day1, month1, year1, day2, month2, year2;
    
    printf("Enter first date (dd mm yyyy): ");
    scanf("%d %d %d", &day1, &month1, &year1);
    
    printf("Enter second date (dd mm yyyy): ");
    scanf("%d %d %d", &day2, &month2, &year2);
    
    if (year1 < year2) {
        printf("First date is EARLIER\\n");
    }
    else if (year1 > year2) {
        printf("Second date is EARLIER\\n");
    }
    else {
        if (month1 < month2) {
            printf("First date is EARLIER\\n");
        }
        else if (month1 > month2) {
            printf("Second date is EARLIER\\n");
        }
        else {
            if (day1 < day2) {
                printf("First date is EARLIER\\n");
            }
            else if (day1 > day2) {
                printf("Second date is EARLIER\\n");
            }
            else {
                printf("Both dates are SAME\\n");
            }
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for two dates (day, month, year)',
    'Step 3: Input first date (dd mm yyyy format)',
    'Step 4: Input second date (dd mm yyyy format)',
    'Step 5: Compare years first',
    'Step 6: If years are same, compare months',
    'Step 7: If months are same, compare days',
    'Step 8: Print which date is earlier',
    'Step 9: Handle case when dates are same'
  ],

  dryRun: [
    {
      input: 'Date1: 15 3 2020, Date2: 25 5 2020',
      execution: [
        'Check: 2020 < 2020? FALSE',
        'Check: 2020 > 2020? FALSE',
        'Years are same, compare months',
        'Check: 3 < 5? TRUE',
        'Print: "First date is EARLIER"'
      ],
      output: 'First date is EARLIER'
    }
  ],

  output: `Enter first date (dd mm yyyy): 15 3 2020
Enter second date (dd mm yyyy): 25 5 2020
First date is EARLIER`
};
