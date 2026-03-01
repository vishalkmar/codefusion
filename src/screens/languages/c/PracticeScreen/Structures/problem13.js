// Problem 13: Compare Dates

export const structProblem13 = {
  id: 'struct_compare_dates',
  title: 'Problem 13: Compare Dates',
  description: 'Compare two dates and determine which is earlier',
  
  cProgram: `#include <stdio.h>

struct Date {
    int day;
    int month;
    int year;
};

int main() {
    struct Date d1, d2;
    
    printf("Enter First Date:\\n");
    printf("Day: ");
    scanf("%d", &d1.day);
    printf("Month: ");
    scanf("%d", &d1.month);
    printf("Year: ");
    scanf("%d", &d1.year);
    
    printf("\\nEnter Second Date:\\n");
    printf("Day: ");
    scanf("%d", &d2.day);
    printf("Month: ");
    scanf("%d", &d2.month);
    printf("Year: ");
    scanf("%d", &d2.year);
    
    printf("\\n=== Date Comparison ===\\n");
    printf("Date 1: %02d/%02d/%04d\\n", d1.day, d1.month, d1.year);
    printf("Date 2: %02d/%02d/%04d\\n", d2.day, d2.month, d2.year);
    
    if(d1.year < d2.year) {
        printf("\\nDate 1 is earlier\\n");
    } else if(d1.year > d2.year) {
        printf("\\nDate 2 is earlier\\n");
    } else {
        if(d1.month < d2.month) {
            printf("\\nDate 1 is earlier\\n");
        } else if(d1.month > d2.month) {
            printf("\\nDate 2 is earlier\\n");
        } else {
            if(d1.day < d2.day) {
                printf("\\nDate 1 is earlier\\n");
            } else if(d1.day > d2.day) {
                printf("\\nDate 2 is earlier\\n");
            } else {
                printf("\\nBoth dates are same\\n");
            }
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Date',
    'Step 3: Declare two date variables d1 and d2',
    'Step 4: Input first date',
    'Step 5: Input second date',
    'Step 6: Compare years first',
    'Step 7: If years equal, compare months',
    'Step 8: If months equal, compare days',
    'Step 9: Display which date is earlier',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'd1=15/3/2024, d2=20/5/2023',
      execution: [
        'Compare years: 2024 > 2023',
        'Date 2 is earlier (2023 < 2024)'
      ],
      output: 'Date 2 is earlier'
    }
  ],

  output: `Enter First Date:
Day: 15
Month: 3
Year: 2024

Enter Second Date:
Day: 20
Month: 5
Year: 2023

=== Date Comparison ===
Date 1: 15/03/2024
Date 2: 20/05/2023

Date 2 is earlier`
};
