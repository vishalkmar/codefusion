// Problem 11: Check a year is leap year or not

export const ifElseProblem11 = {
  id: 'leap_year_check',
  title: 'Problem 11: Check A Year is Leap Year or Not',
  description: 'Determine whether a given year is a leap year using divisibility rules',
  
  cProgram: `#include <stdio.h>

int main() {
    int year;
    
    printf("Enter a year: ");
    scanf("%d", &year);
    
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
        printf("%d is a LEAP YEAR\\n", year);
    }
    else {
        printf("%d is NOT a LEAP YEAR\\n", year);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable year',
    'Step 3: Input year from user',
    'Step 4: Check leap year condition using AND/OR operators',
    'Step 5: Condition: (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)',
    'Step 6: If divisible by 4 AND NOT divisible by 100, it is leap year',
    'Step 7: OR if divisible by 400, it is leap year',
    'Step 8: If true, print "is a LEAP YEAR"',
    'Step 9: Else print "is NOT a LEAP YEAR"',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'year = 2020',
      execution: [
        'Check: (2020 % 4 == 0 && 2020 % 100 != 0) || (2020 % 400 == 0)?',
        '2020 % 4 = 0 (TRUE)',
        '2020 % 100 = 20 (!=0, TRUE)',
        'TRUE && TRUE = TRUE',
        'Print: "2020 is a LEAP YEAR"'
      ],
      output: '2020 is a LEAP YEAR'
    },
    {
      input: 'year = 1900',
      execution: [
        'Check: (1900 % 4 == 0 && 1900 % 100 != 0) || (1900 % 400 == 0)?',
        '1900 % 4 = 0 (TRUE)',
        '1900 % 100 = 0 (FALSE)',
        'TRUE && FALSE = FALSE',
        '1900 % 400 = 300 (FALSE)',
        'FALSE || FALSE = FALSE',
        'Print: "1900 is NOT a LEAP YEAR"'
      ],
      output: '1900 is NOT a LEAP YEAR'
    }
  ],

  output: `Enter a year: 2020
2020 is a LEAP YEAR

Enter a year: 1900
1900 is NOT a LEAP YEAR`
};
