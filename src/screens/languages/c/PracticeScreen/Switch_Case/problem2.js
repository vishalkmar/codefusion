// Problem 2: Day Name from Number

export const switchCaseProblem2 = {
  id: 'day_name_finder',
  title: 'Problem 2: Find Day Name from Number',
  description: 'Convert a number (1-7) to corresponding day name using switch-case',
  
  cProgram: `#include <stdio.h>

int main() {
    int day;
    
    printf("Enter day number (1-7): ");
    scanf("%d", &day);
    
    switch(day) {
        case 1:
            printf("Day: Monday\\n");
            break;
        case 2:
            printf("Day: Tuesday\\n");
            break;
        case 3:
            printf("Day: Wednesday\\n");
            break;
        case 4:
            printf("Day: Thursday\\n");
            break;
        case 5:
            printf("Day: Friday\\n");
            break;
        case 6:
            printf("Day: Saturday\\n");
            break;
        case 7:
            printf("Day: Sunday\\n");
            break;
        default:
            printf("Invalid day number!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variable: day (int)',
    'Step 3: Prompt user to enter day number (1-7)',
    'Step 4: Use switch-case to match day number:',
    '   - Case 1: Print "Monday"',
    '   - Case 2: Print "Tuesday"',
    '   - Case 3: Print "Wednesday"',
    '   - Case 4: Print "Thursday"',
    '   - Case 5: Print "Friday"',
    '   - Case 6: Print "Saturday"',
    '   - Case 7: Print "Sunday"',
    '   - Default: Print "Invalid day number!"',
    'Step 5: Return 0'
  ],

  dryRun: [
    {
      input: 'day = 1',
      execution: [
        'Check: day == 1? TRUE',
        'Execute case 1:',
        'Print: "Monday"',
        'Break'
      ],
      output: 'Day: Monday'
    },
    {
      input: 'day = 5',
      execution: [
        'Check: day == 1? FALSE',
        'Check: day == 2? FALSE',
        'Check: day == 3? FALSE',
        'Check: day == 4? FALSE',
        'Check: day == 5? TRUE',
        'Execute case 5:',
        'Print: "Friday"'
      ],
      output: 'Day: Friday'
    }
  ],

  output: `Enter day number (1-7): 1
Day: Monday

Enter day number (1-7): 5
Day: Friday`
};
