// Problem 4: Season Finder

export const switchCaseProblem4 = {
  id: 'season_finder',
  title: 'Problem 4: Find Season from Month',
  description: 'Determine season (Winter, Spring, Summer, Fall) from month number',
  
  cProgram: `#include <stdio.h>

int main() {
    int month;
    char season[20];
    
    printf("Enter month number (1-12): ");
    scanf("%d", &month);
    
    switch(month) {
        case 12:
        case 1:
        case 2:
            printf("Season: Winter\\n");
            break;
        case 3:
        case 4:
        case 5:
            printf("Season: Spring\\n");
            break;
        case 6:
        case 7:
        case 8:
            printf("Season: Summer\\n");
            break;
        case 9:
        case 10:
        case 11:
            printf("Season: Fall\\n");
            break;
        default:
            printf("Invalid month!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variable: month (int)',
    'Step 3: Input month number from user',
    'Step 4: Use switch-case with fall-through for seasons:',
    '   - Cases 12,1,2: Winter (multiple cases same action)',
    '   - Cases 3,4,5: Spring',
    '   - Cases 6,7,8: Summer',
    '   - Cases 9,10,11: Fall',
    '   - Default: Invalid month',
    'Step 5: Print the season',
    'Step 6: Return 0'
  ],

  dryRun: [
    {
      input: 'month = 1',
      execution: [
        'Check: month == 12? FALSE',
        'Check: month == 1? TRUE (fall-through from 12)',
        'Execute case 1:',
        'Continue to case 2 (no break)',
        'Check: month == 2? FALSE',
        'Condition matches, print Winter and break'
      ],
      output: 'Season: Winter'
    },
    {
      input: 'month = 7',
      execution: [
        'Check cases 1-5 (all FALSE)',
        'Check: month == 6? FALSE',
        'Check: month == 7? TRUE (fall-through from 6)',
        'Print Summer and break'
      ],
      output: 'Season: Summer'
    }
  ],

  output: `Enter month number (1-12): 1
Season: Winter

Enter month number (1-12): 7
Season: Summer`
};
