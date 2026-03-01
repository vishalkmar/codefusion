export const basicProblem9 = {
  id: 'leap_year_check',
  title: 'Problem 9: Check Leap Year',
  description: 'Input a year and check if it is a leap year or not',
  cProgram: `#include <stdio.h>
int main() {
    int year;
    printf("Enter a year: ");
    scanf("%d", &year);
    if((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        printf("Leap year\\n");
    else
        printf("Not a leap year\\n");
    return 0;
}`,
  stepByStep: ['Read year', 'Check if (year % 4 == 0 && year % 100 != 0)', 'Check if (year % 400 == 0)', 'If either condition true, leap year'],
  dryRun: [{input: '2020', execution: ['2020 % 4 = 0 && 2020 % 100 = 20 (not 0)', '(0 and true) = true'], output: 'Leap year'}],
  output: 'Leap year status'
};
