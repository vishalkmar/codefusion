// Problem 18: Check a person is eligible to vote (age >= 18)

export const ifElseProblem18 = {
  id: 'vote_eligible',
  title: 'Problem 18: Check A Person is Eligible to Vote (age >= 18)',
  description: 'Determine if a person is eligible to vote based on age',
  
  cProgram: `#include <stdio.h>

int main() {
    int age;
    
    printf("Enter your age: ");
    scanf("%d", &age);
    
    if (age >= 18) {
        printf("You are ELIGIBLE to vote\\n");
    }
    else {
        printf("You are NOT eligible to vote\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable age',
    'Step 3: Input age from user',
    'Step 4: Check if age >= 18',
    'Step 5: If condition is true, print "ELIGIBLE to vote"',
    'Step 6: Else print "NOT eligible to vote"',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'age = 20',
      execution: [
        'Check: 20 >= 18?',
        'Result: TRUE',
        'Print: "You are ELIGIBLE to vote"'
      ],
      output: 'You are ELIGIBLE to vote'
    },
    {
      input: 'age = 15',
      execution: [
        'Check: 15 >= 18?',
        'Result: FALSE',
        'Print: "You are NOT eligible to vote"'
      ],
      output: 'You are NOT eligible to vote'
    },
    {
      input: 'age = 18',
      execution: [
        'Check: 18 >= 18?',
        'Result: TRUE',
        'Print: "You are ELIGIBLE to vote"'
      ],
      output: 'You are ELIGIBLE to vote'
    }
  ],

  output: `Enter your age: 20
You are ELIGIBLE to vote

Enter your age: 15
You are NOT eligible to vote

Enter your age: 18
You are ELIGIBLE to vote`
};
