// Problem 19: Check pass/fail (marks >= 33)

export const ifElseProblem19 = {
  id: 'pass_fail_check',
  title: 'Problem 19: Check Pass/Fail (marks >= 33)',
  description: 'Determine if a student has passed or failed based on marks',
  
  cProgram: `#include <stdio.h>

int main() {
    int marks;
    
    printf("Enter marks obtained: ");
    scanf("%d", &marks);
    
    if (marks >= 33) {
        printf("PASS (marks: %d)\\n", marks);
    }
    else {
        printf("FAIL (marks: %d)\\n", marks);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable marks',
    'Step 3: Input marks from user',
    'Step 4: Check if marks >= 33 (passing condition)',
    'Step 5: If true, print "PASS" with marks',
    'Step 6: Else print "FAIL" with marks',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'marks = 50',
      execution: [
        'Check: 50 >= 33?',
        'Result: TRUE',
        'Print: "PASS (marks: 50)"'
      ],
      output: 'PASS (marks: 50)'
    },
    {
      input: 'marks = 20',
      execution: [
        'Check: 20 >= 33?',
        'Result: FALSE',
        'Print: "FAIL (marks: 20)"'
      ],
      output: 'FAIL (marks: 20)'
    }
  ],

  output: `Enter marks obtained: 50
PASS (marks: 50)

Enter marks obtained: 20
FAIL (marks: 20)`
};
