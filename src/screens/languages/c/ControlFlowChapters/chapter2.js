// Chapter 2: if-else Statement - Decision Making and Flow Control

export const controlFlowChapter2 = {
  id: 'if_else_statement',
  title: 'Chapter 2: if-else Statement - Decision Making, Flow Control, Conditional Execution',
  info: `The if-else statement is the fundamental conditional structure in C that allows your program to make decisions and execute different code based on conditions. It enables branching in program flow.

BASIC if STATEMENT:
if (condition) {
    // Code executes if condition is true
}

if-else STATEMENT:
if (condition) {
    // Code executes if condition is true
} else {
    // Code executes if condition is false
}

HOW IT WORKS:
1. Evaluate the condition inside parentheses
2. If condition is true (non-zero), execute if-block
3. If condition is false (zero), execute else-block (if present)
4. Only ONE block executes, never both
5. After completion, execution continues after if-else

CONDITION EXPRESSIONS:
- Comparison operators: >, <, >=, <=, ==, !=
- Logical operators: && (AND), || (OR), ! (NOT)
- Simple expressions: (x > 5), (age >= 18), (balance == 0)
- Complex expressions: (x > 5 && x < 10), (status == 0 || status == 1)

TRUTH VALUES IN C:
- Non-zero integer = TRUE (true condition)
- Zero = FALSE (false condition)
- Any variable can be used as condition: if (x) means if (x != 0)

IMPORTANT POINTS:
- Always use {} braces for if/else bodies (even single statements)
- Use meaningful variable names in conditions
- Avoid assigning values in conditions: if (x = 5) BAD, use if (x == 5) GOOD
- else is optional, if-alone is valid
- Code inside if/else blocks must be valid C statements`,

  useCases: [
    { case: 'User Authentication', example: 'Check if entered password matches stored password' },
    { case: 'Validation', example: 'Validate user input before processing (age > 0, email contains @)' },
    { case: 'Error Handling', example: 'Check if file operations succeeded, handle errors appropriately' },
    { case: 'Student Grading', example: 'Assign letter grades based on numeric scores (>90=A, >80=B)' },
    { case: 'Access Control', example: 'Check user role/permissions before allowing certain actions' },
    { case: 'Payment Processing', example: 'Verify sufficient balance before completing transaction' }
  ],

  features: [
    { feature: 'Boolean Conditions', example: 'if (age >= 18) evaluates boolean expression' },
    { feature: 'Comparison Operators', example: 'Use ==, !=, <, >, <=, >= to compare values' },
    { feature: 'Logical Operators', example: 'Combine conditions with && (AND), || (OR), ! (NOT)' },
    { feature: 'Optional else Clause', example: 'else block is optional, only executes if if condition is false' },
    { feature: 'Flexible Conditions', example: 'Any non-zero value treated as true, zero as false' },
    { feature: 'Nested Conditions', example: 'if statements inside if/else blocks for complex logic' }
  ],

  tricks: [
    {
      trick: 'Always use braces {} even for single statements',
      description: 'Prevents bugs when adding more code later. Code without braces only protects next line.',
      example: `// DANGEROUS - no braces:
if (balance > 0)
    printf("Fund available\\n");
    debit_amount();  // This ALWAYS runs! Not part of if!

// CORRECT - with braces:
if (balance > 0) {
    printf("Fund available\\n");
    debit_amount();  // Only runs if balance > 0
}

// The difference:
// Without braces: only printf is conditional, debit_amount always executes
// With braces: both statements are conditional as intended`
    },
    {
      trick: 'Use == for comparison, = is assignment',
      description: 'One of the most common C mistakes. = assigns value, == compares values.',
      example: `// WRONG - uses assignment (=):
if (age = 18) {  // Sets age to 18, then checks if != 0 (always true!)
    printf("Age verified\\n");
}
// Result: age is now 18, condition always true

// CORRECT - uses comparison (==):
if (age == 18) {  // Checks if age equals 18
    printf("Age is exactly 18\\n");
}

// In if condition: (age = 18) is assignment returning 18
// 18 is non-zero, so condition is TRUE always!
// This is a silent bug - program runs but logic is wrong`
    },
    {
      trick: 'Remember: zero is false, non-zero is true',
      description: 'In C, any integer can be a condition. 0 means false, anything else means true.',
      example: `int status = 0;
int count = 5;
int result = -1;

if (status)   // False! (status == 0)
    printf("Won't print\\n");

if (count)    // True! (count == 5, non-zero)
    printf("Prints\\n");  // This executes

if (result)   // True! (result == -1, non-zero)
    printf("Prints\\n");  // This executes too

if (!count)   // False! (NOT 5 = NOT true = false)
    printf("Won't print\\n");

// Useful for checking if pointer is NULL:
if (ptr)      // True if ptr is non-null
if (!ptr)     // True if ptr is NULL`
    },
    {
      trick: 'Use logical operators to combine conditions efficiently',
      description: '&& (AND) and || (OR) combine multiple conditions. Use (parentheses) for clarity.',
      example: `int age = 25;
int score = 85;
int attempts = 0;

// AND operator (&&) - ALL conditions must be true:
if (age >= 18 && score >= 80) {
    printf("Qualified\\n");  // Prints: age is 25 AND score is 85
}

// OR operator (||) - ANY condition can be true:
if (age < 18 || score < 50) {
    printf("Need support\\n");  // Doesn't print: both false
}

// Complex with parentheses:
if ((age >= 18 && score >= 80) || attempts < 3) {
    printf("Can proceed\\n");  // Prints: first part true
}

// NOT operator (!) - reverses truth value:
if (!(attempts >= 5)) {  // If attempts is NOT >= 5
    printf("Retries available\\n");  // Prints: attempts is 0
}`
    },
    {
      trick: 'Check ranges with compound conditions for validation',
      description: 'Validate that values are within acceptable ranges using AND operator.',
      example: `int temperature = 25;
int humidity = 65;

// Check if temperature is between 20 and 30:
if (temperature >= 20 && temperature <= 30) {
    printf("Comfortable temperature\\n");  // Prints
}

// Check if humidity is in safe zone (40-70%):
if (humidity >= 40 && humidity <= 70) {
    printf("Safe humidity level\\n");  // Prints
} else if (humidity < 40) {
    printf("Too dry\\n");
} else {
    printf("Too humid\\n");
}

// Real validation example (password):
if (len >= 8 && len <= 20 && has_digit && has_letter) {
    printf("Password valid\\n");
} else {
    printf("Password does not meet requirements\\n");
}`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Student Grading System',
      code: `#include <stdio.h>

int main() {
    printf("=== Student Grading System ===\\n");
    
    int score = 85;
    
    if (score >= 90) {
        printf("Grade: A (Excellent)\\n");
    } else if (score >= 80) {
        printf("Grade: B (Good)\\n");
    } else if (score >= 70) {
        printf("Grade: C (Average)\\n");
    } else if (score >= 60) {
        printf("Grade: D (Passing)\\n");
    } else {
        printf("Grade: F (Failing)\\n");
    }
    
    // Also check if passed
    if (score >= 60) {
        printf("Status: PASSED\\n");
    } else {
        printf("Status: FAILED\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Multiple if-else structure for grading thresholds',
        'Score 85 matches condition (score >= 80)',
        'First matching condition executes, others skipped',
        'Second if-else is independent check for pass/fail'
      ],
      output: `=== Student Grading System ===
Grade: B (Good)
Status: PASSED`
    },

    {
      example: 'Example 2: Bank Account Withdrawal with Balance Check',
      code: `#include <stdio.h>

int main() {
    printf("=== Bank Account System ===\\n");
    
    double balance = 500.00;
    double withdrawal = 200.00;
    
    printf("Current balance: $%.2f\\n", balance);
    printf("Withdrawal amount: $%.2f\\n", withdrawal);
    
    if (withdrawal > 0) {
        if (withdrawal <= balance) {
            balance -= withdrawal;
            printf("Withdrawal successful!\\n");
            printf("New balance: $%.2f\\n", balance);
        } else {
            printf("ERROR: Insufficient funds!\\n");
            printf("Cannot withdraw $%.2f from $%.2f\\n", withdrawal, balance);
        }
    } else {
        printf("ERROR: Invalid withdrawal amount\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Outer if validates withdrawal is positive',
        'Inner if checks if sufficient balance exists',
        'Nested conditions prevent overdraft',
        'Appropriate messages for each scenario'
      ],
      output: `=== Bank Account System ===
Current balance: $500.00
Withdrawal amount: $200.00
Withdrawal successful!
New balance: $300.00`
    },

    {
      example: 'Example 3: Login Authentication System',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("=== Login System ===\\n");
    
    char username[50] = "admin";
    char password[50] = "secure123";
    int login_attempts = 2;
    
    char input_user[50];
    char input_pass[50];
    
    printf("Username: ");
    scanf("%s", input_user);
    printf("Password: ");
    scanf("%s", input_pass);
    
    if (strcmp(input_user, username) == 0) {
        if (strcmp(input_pass, password) == 0) {
            printf("Login successful!\\n");
            printf("Welcome, %s\\n", username);
        } else {
            printf("ERROR: Wrong password\\n");
            printf("Attempts remaining: %d\\n", login_attempts - 1);
        }
    } else {
        printf("ERROR: User not found\\n");
    }
    
    return 0;
}`,
      explanation: [
        'strcmp compares strings (returns 0 if equal)',
        'First condition checks if username matches',
        'Second condition checks if password matches',
        'Only if both match does login succeed'
      ],
      output: `=== Login System ===
Username: admin
Password: secure123
Login successful!
Welcome, admin`
    },

    {
      example: 'Example 4: Eligibility Check with Multiple Conditions',
      code: `#include <stdio.h>

int main() {
    printf("=== Job Application Eligibility ===\\n");
    
    int age = 28;
    int years_experience = 5;
    int education_level = 3; // 1=High School, 2=Bachelor, 3=Master, 4=PhD
    int background_check = 1; // 1=Passed, 0=Failed
    
    printf("Age: %d\\n", age);
    printf("Experience: %d years\\n", years_experience);
    printf("Education: Level %d\\n", education_level);
    printf("Background Check: %s\\n", background_check ? "Passed" : "Failed");
    printf("\\n");
    
    if (age >= 21 && age <= 65) {
        if (years_experience >= 3) {
            if (education_level >= 2) {
                if (background_check == 1) {
                    printf("✓ ELIGIBLE for position\\n");
                } else {
                    printf("✗ Background check failed\\n");
                }
            } else {
                printf("✗ Insufficient education level\\n");
            }
        } else {
            printf("✗ Insufficient experience (need 3+ years)\\n");
        }
    } else {
        printf("✗ Age outside acceptable range\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Multiple nested if statements for complex eligibility',
        'All conditions must be true to reach success message',
        'Each failed condition provides specific feedback',
        'Demonstrates practical real-world validation'
      ],
      output: `=== Job Application Eligibility ===
Age: 28
Experience: 5 years
Education: Level 3
Background Check: Passed

✓ ELIGIBLE for position`
    }
  ],

  realWorldApplications: `if-else statements are everywhere in real applications. Web servers check HTTP request methods (GET, POST, etc.). ATMs verify PIN and check balance before dispensing cash. Email clients check if sender is in contacts (show name) or not (show email). E-commerce sites check if user is logged in before showing account page. IoT temperature sensors activate heating if temp < threshold, cooling if temp > threshold. Mobile apps check if permission granted before accessing camera or location. Airlines check if passenger age < 2 (free), 2-12 (child rate), or 12+ (adult rate). Security systems check multiple conditions: armed?, motion detected?, entry point broken? Database queries check data type before processing. Game logic checks if player has enough mana before allowing spell cast. The if-else foundation enables all decision-making in software.`
};
