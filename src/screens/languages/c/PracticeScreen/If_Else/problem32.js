// Problem 32: ATM notes count (if amount divisible by 100, else invalid)

export const ifElseProblem32 = {
  id: 'atm_notes_count',
  title: 'Problem 32: ATM Notes Count (If Amount Divisible by 100)',
  description: 'Calculate number of 100 rupee notes for ATM withdrawal',
  
  cProgram: `#include <stdio.h>

int main() {
    int amount;
    
    printf("Enter amount to withdraw: ");
    scanf("%d", &amount);
    
    if (amount % 100 == 0) {
        int notes = amount / 100;
        printf("Number of 100 rupee notes: %d\\n", notes);
        printf("Withdrawal successful\\n");
    }
    else {
        printf("Amount not divisible by 100\\n");
        printf("Withdrawal FAILED - Enter amount in multiples of 100\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare integer variable amount',
    'Step 3: Input amount from user',
    'Step 4: Check if amount is divisible by 100',
    'Step 5: If yes, calculate notes = amount / 100',
    'Step 6: Print number of notes and success message',
    'Step 7: If no, print failure message and guidance',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'amount = 500',
      execution: [
        'Check: 500 % 100 == 0?',
        'Result: TRUE',
        'notes = 500 / 100 = 5',
        'Print success message'
      ],
      output: 'Number of 100 rupee notes: 5\nWithdrawal successful'
    },
    {
      input: 'amount = 550',
      execution: [
        'Check: 550 % 100 == 0?',
        'Result: FALSE',
        'Print failure message'
      ],
      output: 'Amount not divisible by 100\nWithdrawal FAILED - Enter amount in multiples of 100'
    }
  ],

  output: `Enter amount to withdraw: 500
Number of 100 rupee notes: 5
Withdrawal successful

Enter amount to withdraw: 550
Amount not divisible by 100
Withdrawal FAILED - Enter amount in multiples of 100`
};
