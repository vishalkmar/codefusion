// Problem 3: Month Name from Number

export const switchCaseProblem3 = {
  id: 'month_name_finder',
  title: 'Problem 3: Find Month Name from Number',
  description: 'Convert month number (1-12) to month name using switch-case',
  
  cProgram: `#include <stdio.h>

int main() {
    int month;
    
    printf("Enter month number (1-12): ");
    scanf("%d", &month);
    
    switch(month) {
        case 1:
            printf("Month: January\\n");
            break;
        case 2:
            printf("Month: February\\n");
            break;
        case 3:
            printf("Month: March\\n");
            break;
        case 4:
            printf("Month: April\\n");
            break;
        case 5:
            printf("Month: May\\n");
            break;
        case 6:
            printf("Month: June\\n");
            break;
        case 7:
            printf("Month: July\\n");
            break;
        case 8:
            printf("Month: August\\n");
            break;
        case 9:
            printf("Month: September\\n");
            break;
        case 10:
            printf("Month: October\\n");
            break;
        case 11:
            printf("Month: November\\n");
            break;
        case 12:
            printf("Month: December\\n");
            break;
        default:
            printf("Invalid month number!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variable: month (int)',
    'Step 3: Prompt user to enter month number (1-12)',
    'Step 4: Use switch-case to map month numbers to names:',
    '   - Cases 1-12: Print corresponding month name',
    '   - Default: Print "Invalid month number!"',
    'Step 5: Each case prints the month and breaks',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'month = 1',
      execution: [
        'Check: month == 1? TRUE',
        'Execute case 1:',
        'Print: "January"',
        'Break'
      ],
      output: 'Month: January'
    },
    {
      input: 'month = 12',
      execution: [
        'Iterate through cases 1-11 (all FALSE)',
        'Check: month == 12? TRUE',
        'Execute case 12:',
        'Print: "December"'
      ],
      output: 'Month: December'
    }
  ],

  output: `Enter month number (1-12): 1
Month: January

Enter month number (1-12): 12
Month: December`
};
