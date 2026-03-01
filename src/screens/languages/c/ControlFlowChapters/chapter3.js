// Chapter 3: Nested if and else-if Ladder - Complex Decision Trees

export const controlFlowChapter3 = {
  id: 'nested_if_else_if_ladder',
  title: 'Chapter 3: Nested if and else-if Ladder - Complex Decision Trees, Multiple Conditions, Chaining',
  info: `Nested if statements and else-if ladders allow you to handle multiple related conditions in a structured way. This chapter covers decision trees with more than two branches.

NESTED if-else:
if (condition1) {
    if (condition2) {
        // Both condition1 AND condition2 are true
    } else {
        // condition1 true, but condition2 false
    }
} else {
    // condition1 is false
}

else-if LADDER (PREFERRED FOR MUTUALLY EXCLUSIVE CONDITIONS):
if (condition1) {
    // executes if condition1 is true
} else if (condition2) {
    // executes if condition1 is false AND condition2 is true
} else if (condition3) {
    // executes if condition1 and condition2 are false, condition3 is true
} else {
    // executes if all above conditions are false
}

KEY DIFFERENCES:
- else-if ladder: exactly ONE block executes (mutually exclusive)
- Nested if: MULTIPLE blocks can execute (sequential checks)

WHEN TO USE else-if LADDER:
- Choosing ONE outcome from MANY options
- Grading system (A, B, C, D, F - exactly one grade)
- Menu selection (1=Add, 2=Delete, 3=Modify)
- Single direction in decision tree

WHEN TO USE NESTED if:
- Multiple INDEPENDENT conditions
- Need to verify preconditions before main logic
- Different validation levels

COMMON PATTERNS:
1. Simple else-if: 2-5 conditions, final else for fallback
2. Ranges in else-if: score >= 90, score >= 80, score >= 70
3. Nested with compound logic: (x > 0 && x < 10) checks range
4. Guards/validators: check main condition, then handle sub-cases`,

  useCases: [
    { case: 'Letter Grade Assignment', example: 'Score 95+ = A, 85+ = B, 75+ = C, else = F' },
    { case: 'Menu Navigation System', example: '1=Login, 2=Register, 3=Exit - choose one path' },
    { case: 'Age Group Classification', example: 'Child if < 13, Teen if 13-19, Adult if 20-65, Senior if > 65' },
    { case: 'Error Code Handling', example: 'Code 0=Success, 1=FileNotFound, 2=PermissionDenied, 3=Unknown' },
    { case: 'Traffic Light Control', example: 'Speed < 20=Stop, < 40=Slow, < 60=Proceed, else=Reduce' },
    { case: 'Insurance Premium Calculation', example: 'Age 18-25=High, 26-55=Medium, 56+=Very High rate' }
  ],

  features: [
    { feature: 'Else-if Chain', example: 'Multiple conditions checked sequentially until one matches' },
    { feature: 'Mutual Exclusion', example: 'Only ONE else-if block executes, others skipped' },
    { feature: 'Nested Scope', example: 'Inner if statements have access to outer if block variables' },
    { feature: 'Range Checking', example: 'Use <= and >= to check if value falls in specific range' },
    { feature: 'Default Fallback', example: 'Final else block catches all cases not handled by previous conditions' },
    { feature: 'Short-circuit Evaluation', example: 'Conditions evaluated top to bottom, stops at first true condition' }
  ],

  tricks: [
    {
      trick: 'Order your else-if conditions from most specific to least specific',
      description: 'Place conditions that are more likely or need priority first to avoid being skipped.',
      example: `int temperature = 25;

// WRONG ORDER - generic first:
if (temperature > 0) {           // MATCHES!
    printf("Above zero\\n");     // Prints this
} else if (temperature > 20) {   // Never reached (already matched above)
    printf("Warm\\n");           // Doesn't print
} else if (temperature > 15) {   // Never reached
    printf("Cool\\n");           // Doesn't print
}

// CORRECT ORDER - specific to generic:
if (temperature > 20) {          // True! (25 > 20)
    printf("Warm\\n");           // Prints this
} else if (temperature > 15) {
    printf("Cool\\n");           // Doesn't execute
} else if (temperature > 0) {
    printf("Above zero\\n");     // Doesn't execute
} else {
    printf("Below zero\\n");
}

// KEY: First matching condition wins, others not checked`
    },
    {
      trick: 'Use else-if for ranges with <= operator',
      description: 'When checking ranges, use <= to set upper limit and > for lower limit properly.',
      example: `int score = 85;

// WRONG - overlapping ranges:
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80) {  // Both >= 90 AND >= 80 would match if checked
    printf("B\\n");
}

// CORRECT - non-overlapping ranges:
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80 && score < 90) {  // Clear boundaries
    printf("B\\n");
} else if (score >= 70 && score < 80) {
    printf("C\\n");
}

// EVEN BETTER - use separate conditions:
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80) {  // Implicitly < 90 because else-if
    printf("B\\n");        // (if >= 90, would have matched above)
} else if (score >= 70) {
    printf("C\\n");
}`
    },
    {
      trick: 'Combine conditions with logical operators for complex ranges',
      description: 'Test multiple conditions in one else-if using && and || operators.',
      example: `int month = 3;
int day = 15;
int hour = 10;

// Simple weather determination:
if (month >= 6 && month <= 8) {
    printf("Summer\\n");
} else if (month >= 3 && month <= 5) {
    printf("Spring\\n");
} else if (month >= 9 && month <= 11) {
    printf("Fall\\n");
} else {
    printf("Winter\\n");  // Prints: month is 3
}

// Business hours check (Mon-Fri, 9am-5pm):
int day_of_week = 3;  // 1=Monday, 7=Sunday
if ((day_of_week >= 1 && day_of_week <= 5) && (hour >= 9 && hour <= 17)) {
    printf("During business hours\\n");
} else if (day_of_week >= 6) {
    printf("Weekend\\n");
} else {
    printf("Outside business hours\\n");  // Prints`
    },
    {
      trick: 'Place input validation as first nested level',
      description: 'Check if data is valid before making decisions that depend on it.',
      example: `int user_input = -5;

// GOOD PATTERN - Validate first:
if (user_input >= 0) {  // First check: is input valid?
    if (user_input <= 100) {  // Then check: is it in range?
        if (user_input >= 90) {
            printf("Excellent\\n");
        } else if (user_input >= 80) {
            printf("Good\\n");
        } else {
            printf("Acceptable\\n");
        }
    } else {
        printf("Value too high\\n");
    }
} else {
    printf("ERROR: Negative value not allowed\\n");  // Prints
}

// This prevents processing invalid data in nested conditions`
    },
    {
      trick: 'Use NOT operator (!) to reverse conditions and reduce nesting',
      description: 'Instead of nesting, check for error conditions first and return.',
      example: `int account_balance = 50;
int withdrawal = 100;

// NESTED (hard to follow):
if (account_balance > 0) {
    if (withdrawal > 0) {
        if (withdrawal <= account_balance) {
            account_balance -= withdrawal;
            printf("Success: withdrawn $%d\\n", withdrawal);
        } else {
            printf("ERROR: Insufficient funds\\n");
        }
    } else {
        printf("ERROR: Invalid amount\\n");
    }
} else {
    printf("ERROR: No account\\n");
}

// FLATTER (guard clauses - exits early):
if (account_balance <= 0) {
    printf("ERROR: No account\\n");
    return;
}
if (withdrawal <= 0) {
    printf("ERROR: Invalid amount\\n");
    return;
}
if (withdrawal > account_balance) {
    printf("ERROR: Insufficient funds\\n");
    return;
}
// If we reach here, all checks passed:
account_balance -= withdrawal;
printf("Success: withdrawn $%d\\n", withdrawal);  // Prints: ERROR`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Grade Assignment with else-if Ladder',
      code: `#include <stdio.h>

int main() {
    printf("=== Grade Assignment System ===\\n");
    
    int scores[] = {95, 87, 72, 61, 45};
    int num_students = 5;
    
    for (int i = 0; i < num_students; i++) {
        int score = scores[i];
        char grade;
        
        if (score >= 90) {
            grade = 'A';
        } else if (score >= 80) {
            grade = 'B';
        } else if (score >= 70) {
            grade = 'C';
        } else if (score >= 60) {
            grade = 'D';
        } else {
            grade = 'F';
        }
        
        printf("Score %d -> Grade %c\\n", score, grade);
    }
    
    return 0;
}`,
      explanation: [
        'else-if ladder checks conditions sequentially',
        'Score 95 matches (>= 90), assigns A',
        'First matching condition executes, others skipped',
        'Loop processes multiple scores with same logic'
      ],
      output: `=== Grade Assignment System ===
Score 95 -> Grade A
Score 87 -> Grade B
Score 72 -> Grade C
Score 61 -> Grade D
Score 45 -> Grade F`
    },

    {
      example: 'Example 2: Nested if with Input Validation',
      code: `#include <stdio.h>

int main() {
    printf("=== Employee Bonus Calculation ===\\n");
    
    int salary = 50000;
    int tenure = 5;
    double bonus_rate = 0.0;
    
    printf("Salary: $%d, Tenure: %d years\\n\\n", salary, tenure);
    
    if (salary > 0) {  // Validate: positive salary
        if (tenure > 0) {  // Validate: positive tenure
            if (tenure >= 10) {
                bonus_rate = 0.20;  // 20%
            } else if (tenure >= 5) {
                bonus_rate = 0.15;  // 15%
            } else if (tenure >= 3) {
                bonus_rate = 0.10;  // 10%
            } else {
                bonus_rate = 0.05;  // 5%
            }
            
            double bonus = salary * bonus_rate;
            printf("Bonus Rate: %.0f%%\\n", bonus_rate * 100);
            printf("Bonus Amount: $%.2f\\n", bonus);
            printf("Total: $%.2f\\n", salary + bonus);
        } else {
            printf("ERROR: Invalid tenure\\n");
        }
    } else {
        printf("ERROR: Invalid salary\\n");
    }
    
    return 0;
}`,
      explanation: [
        'First level validates salary is positive',
        'Second level validates tenure is positive',
        'Third level uses else-if ladder for tenure ranges',
        'Data only processed if all validations pass'
      ],
      output: `=== Employee Bonus Calculation ===
Salary: $50000, Tenure: 5 years

Bonus Rate: 15%
Bonus Amount: $7500.00
Total: $57500.00`
    },

    {
      example: 'Example 3: Complex Menu System with else-if',
      code: `#include <stdio.h>

int main() {
    printf("=== Bank Menu System ===\\n");
    
    double balance = 1000.0;
    int choice = 2;
    double amount = 200.0;
    
    printf("Current Balance: $%.2f\\n", balance);
    printf("\\n1. Check Balance\\n");
    printf("2. Withdraw Cash\\n");
    printf("3. Deposit\\n");
    printf("4. Exit\\n");
    printf("\\nSelect option: %d\\n\\n", choice);
    
    if (choice == 1) {
        printf("Your balance: $%.2f\\n", balance);
    } else if (choice == 2) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            printf("Withdrawal successful!\\n");
            printf("Withdrawn: $%.2f\\n", amount);
            printf("New balance: $%.2f\\n", balance);
        } else if (amount > balance) {
            printf("ERROR: Insufficient funds\\n");
        } else {
            printf("ERROR: Invalid amount\\n");
        }
    } else if (choice == 3) {
        if (amount > 0) {
            balance += amount;
            printf("Deposit successful!\\n");
            printf("Deposited: $%.2f\\n", amount);
            printf("New balance: $%.2f\\n", balance);
        } else {
            printf("ERROR: Invalid amount\\n");
        }
    } else if (choice == 4) {
        printf("Thank you for banking with us!\\n");
    } else {
        printf("ERROR: Invalid option\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Main else-if ladder routes based on menu choice',
        'Choice 2 has nested if statements for withdrawal logic',
        'Each menu option is mutually exclusive',
        'Demonstrates real-world menu navigation'
      ],
      output: `=== Bank Menu System ===
Current Balance: $1000.00

1. Check Balance
2. Withdraw Cash
3. Deposit
4. Exit

Select option: 2

Withdrawal successful!
Withdrawn: $200.00
New balance: $800.00`
    },

    {
      example: 'Example 4: Shipping Cost Calculator with Nested Ranges',
      code: `#include <stdio.h>

int main() {
    printf("=== Shipping Cost Calculator ===\\n");
    
    double weight = 15.5;  // pounds
    int distance = 350;    // miles
    double cost = 0.0;
    
    printf("Package Weight: %.1f lbs\\n", weight);
    printf("Distance: %d miles\\n\\n", distance);
    
    // First: determine base rate by distance
    if (distance <= 100) {
        if (weight <= 5) {
            cost = 5.99;
        } else if (weight <= 10) {
            cost = 7.99;
        } else {
            cost = 9.99;
        }
    } else if (distance <= 500) {  // 101-500 miles
        if (weight <= 5) {
            cost = 8.99;
        } else if (weight <= 10) {
            cost = 11.99;
        } else {
            cost = 14.99;
        }
    } else {  // > 500 miles
        if (weight <= 5) {
            cost = 12.99;
        } else if (weight <= 10) {
            cost = 16.99;
        } else {
            cost = 19.99;
        }
    }
    
    double tax = cost * 0.08;
    double total = cost + tax;
    
    printf("Base Cost: $%.2f\\n", cost);
    printf("Tax (8%%): $%.2f\\n", tax);
    printf("Total: $%.2f\\n", total);
    
    return 0;
}`,
      explanation: [
        'Outer else-if ladder determines distance tier',
        'Inner else-if ladder determines weight tier',
        'Two-dimensional decision tree (distance × weight)',
        'Practical real-world pricing calculation'
      ],
      output: `=== Shipping Cost Calculator ===
Package Weight: 15.5 lbs
Distance: 350 miles

Base Cost: $14.99
Tax (8%): $1.20
Total: $16.19`
    }
  ],

  realWorldApplications: `Complex decision trees using nested if and else-if ladders are fundamental to software logic. Insurance companies use them to calculate premiums based on age, health, smoking status, and coverage type. E-commerce sites route shipping costs based on weight and destination. Tax calculators use them to determine tax brackets and deductions based on income and filing status. Video game AI uses nested decisions: if player detected, if player in range, if weapon loaded, fire. Medical diagnostic systems use them: if symptoms present, if lab results show X, if duration > Y days, diagnosis Z. Programming compilers use them to parse code and determine token types. Mobile apps use them for permission requests: if permission already granted, if user denied before, if first request. Manufacturing systems use nested logic to control assembly lines based on multiple sensors. Recommendation engines use them to filter products by price range, rating, category, and availability simultaneously.`
};
