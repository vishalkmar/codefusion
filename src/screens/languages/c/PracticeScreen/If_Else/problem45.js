// Problem 45: Validate time (HH:MM:SS) and print valid/invalid

export const ifElseProblem45 = {
  id: 'time_validation',
  title: 'Problem 45: Validate Time (HH:MM:SS) and Print Valid/Invalid',
  description: 'Validate time in 24-hour format and check for valid hours, minutes, seconds',
  
  cProgram: `#include <stdio.h>

int main() {
    int hours, minutes, seconds;
    
    printf("Enter time (HH MM SS): ");
    scanf("%d %d %d", &hours, &minutes, &seconds);
    
    if (hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60 && seconds >= 0 && seconds < 60) {
        printf("TIME IS VALID\\n");
        printf("Time: %02d:%02d:%02d\\n", hours, minutes, seconds);
    }
    else {
        printf("TIME IS INVALID\\n");
        printf("Valid ranges- HH: 0-23, MM: 0-59, SS: 0-59\\n");
        
        if (hours < 0 || hours >= 24) {
            printf("Invalid hours: %d\\n", hours);
        }
        if (minutes < 0 || minutes >= 60) {
            printf("Invalid minutes: %d\\n", minutes);
        }
        if (seconds < 0 || seconds >= 60) {
            printf("Invalid seconds: %d\\n", seconds);
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables for hours, minutes, seconds',
    'Step 3: Input time in HH MM SS format',
    'Step 4: Check validity using conditions:',
    '   - Hours: 0-23',
    '   - Minutes: 0-59',
    '   - Seconds: 0-59',
    'Step 5: If all valid, print "TIME IS VALID" with formatted time',
    'Step 6: Else print "TIME IS INVALID" and specific invalid components',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'hours=14, minutes=30, seconds=45',
      execution: [
        'Check: 14>=0 && 14<24 && 30>=0 && 30<60 && 45>=0 && 45<60?',
        'Result: TRUE',
        'Print: "TIME IS VALID"'
      ],
      output: 'TIME IS VALID\nTime: 14:30:45'
    }
  ],

  output: `Enter time (HH MM SS): 14 30 45
TIME IS VALID
Time: 14:30:45`
};
