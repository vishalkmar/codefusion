export const basicProblem5 = {
  id: 'voting_eligibility',
  title: 'Problem 5: Check Voting Eligibility',
  description: 'Input age and check if person is eligible to vote (18+)',
  cProgram: `#include <stdio.h>
int main() {
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    if(age >= 18)
        printf("Eligible to vote\\n");
    else
        printf("Not eligible to vote\\n");
    return 0;
}`,
  stepByStep: ['Read age from user', 'Check if age >= 18', 'If true, eligible to vote', 'Otherwise, not eligible'],
  dryRun: [{input: '25', execution: ['25 >= 18 is true'], output: 'Eligible to vote'}],
  output: 'Voting eligibility status'
};
