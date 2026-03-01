// Problem 12: Date Structure

export const structProblem12 = {
  id: 'struct_date',
  title: 'Problem 12: Date Structure',
  description: 'Create and display date structure',
  
  cProgram: `#include <stdio.h>

struct Date {
    int day;
    int month;
    int year;
};

int main() {
    struct Date d1;
    
    printf("Enter Date Information:\\n");
    printf("Day: ");
    scanf("%d", &d1.day);
    
    printf("Month: ");
    scanf("%d", &d1.month);
    
    printf("Year: ");
    scanf("%d", &d1.year);
    
    printf("\\n=== Date Information ===\\n");
    printf("Date: %02d/%02d/%04d\\n", d1.day, d1.month, d1.year);
    
    printf("\\nAlternative formats:\\n");
    printf("DD-MM-YYYY: %02d-%02d-%04d\\n", d1.day, d1.month, d1.year);
    printf("Day=%d, Month=%d, Year=%d\\n", d1.day, d1.month, d1.year);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Date with day, month, year',
    'Step 3: Declare variable d1 of type struct Date',
    'Step 4: Input day from user',
    'Step 5: Input month from user',
    'Step 6: Input year from user',
    'Step 7: Display date in multiple formats',
    'Step 8: Use format specifiers:',
    '  - %02d for 2-digit day/month with leading zero',
    '  - %04d for 4-digit year'
  ],

  dryRun: [
    {
      input: 'day=15, month=3, year=2024',
      execution: [
        'd1.day = 15',
        'd1.month = 3',
        'd1.year = 2024'
      ],
      output: 'Date displayed in various formats'
    }
  ],

  output: `Enter Date Information:
Day: 15
Month: 3
Year: 2024

=== Date Information ===
Date: 15/03/2024

Alternative formats:
DD-MM-YYYY: 15-03-2024
Day=15, Month=3, Year=2024`
};
