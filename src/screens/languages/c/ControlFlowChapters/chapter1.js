// Chapter 1: if Statement

export const controlFlowChapter1 = {
  id: 'if_statement',
  title: 'Chapter 1: if Statement - Single Condition Decision',
  info: `The if statement is the most basic decision-making construct in C. It executes code only if a condition is true.

BASIC SYNTAX:

if (condition) {
    // Code executes if condition is TRUE
}

// If no braces (single statement):
if (condition)
    statement;

WHAT IS A CONDITION?

A condition is any expression that evaluates to TRUE (non-zero) or FALSE (zero).

Examples:
- x > 5           (relational)
- x == 10         (equality)
- x && y > 0      (logical)
- age             (non-zero is true)
- !error          (logical NOT)

TRUE vs FALSE:

In C, any non-zero value is TRUE, zero is FALSE.

int result = 42;
if (result) {        // True! (42 is non-zero)
    printf("Yes\\n");
}

int error = 0;
if (error) {         // False! (0 is zero)
    printf("Skipped\\n");
}

COMMON PATTERNS:

Simple check:
if (age >= 18) {
    printf("Adult\\n");
}

Flag checking:
if (is_valid) {
    process_data();
}

Range checking:
if (x > 0 && x < 100) {
    printf("In range\\n");
}

NOT condition:
if (!(x == 0)) {     // if x is not zero
    printf("Non-zero\\n");
}

CONTROL FLOW:

[Check condition]
    |
    +---> TRUE: Execute block, continue
    |
    +---> FALSE: Skip block, continue

COMMON MISTAKES:

Mistake 1: Assignment instead of comparison
if (x = 5) {        // WRONG! Assigns 5 to x
if (x == 5) {       // CORRECT! Compares

Mistake 2: Missing braces (works but risky)
if (x > 0)
    y = 5;
    z = 10;         // Always executes! Not in if block!

if (x > 0) {
    y = 5;
    z = 10;         // Correct
}

Mistake 3: Redundant comparison
if (is_valid == true) {   // Works but redundant
if (is_valid) {           // Better`,

  useCases: [
    { case: 'Age Verification', example: 'if (age >= 18)' },
    { case: 'Input Validation', example: 'if (result == 1)' },
    { case: 'Error Checking', example: 'if (error_code != 0)' },
    { case: 'Feature Toggles', example: 'if (feature_enabled)' },
    { case: 'Bounds Checking', example: 'if (index >= 0 && index < size)' },
    { case: 'State Changes', example: 'if (is_ready)' }
  ],

  features: [
    { feature: 'Condition Evaluation', example: 'Non-zero is true' },
    { feature: 'Single Block', example: 'Executes once if true' },
    { feature: 'Comparison Operators', example: '==, !=, <, >, <=, >=' },
    { feature: 'Logical Operators', example: '&&, ||, !' },
    { feature: 'Braces Optional', example: 'For single statement' },
    { feature: 'Nesting', example: 'Can nest if inside if' }
  ],

  tricks: [
    {
      trick: 'Use == for comparison, = is assignment',
      description: 'Single = assigns value, double == compares',
      example: `// WRONG - assigns instead of checks:
if (x = 5) {           // Assigns 5 to x, then checks
    printf("Yes\\n");   // Always true if 5 assigned
}

// CORRECT - compares:
if (x == 5) {          // Compares x to 5
    printf("Yes\\n");
}

// Why it matters:
int score;
if (score = 100) {     // BUG! Assigns 100
    printf("Perfect!\\n");  // Always prints
}
if (score == 100) {    // Correct comparison
    printf("Perfect!\\n");  // Only if score is 100
}

// Common in loops (intentional):
int ch;
while ((ch = getchar()) != EOF) {
    // Assignment IN condition, but intentional
}

// But in if statements, usually a mistake:
int x = 15;
if (x = 10) {          // Oops! Changed x from 15 to 10
    printf("x is 10\\n");  // Always true
}`
    },

    {
      trick: 'Always use braces, even for one statement',
      description: 'Prevents errors when adding statements',
      example: `// DANGEROUS - missing braces:
if (x > 0)
    y = 5;
    z = 10;            // Always executes! Not in if!

// Output if x <= 0:
// z is still set to 10 (bug!)

// SAFE - with braces:
if (x > 0) {
    y = 5;
    z = 10;            // Only executes if x > 0
}

// Real scenario - someone adds code:
// BEFORE (seemed OK):
if (valid)
    process();

// AFTER (someone adds print):
if (valid)
    process();
    printf("Done\\n");  // ALWAYS prints! Bug introduced!

// If always used braces from start:
if (valid) {
    process();
}
// Then person adds:
if (valid) {
    process();
    printf("Done\\n");  // Correctly inside if
}

// Professional style:
if (error) {
    handle_error();
}

if (score > 90) {
    award_bonus();
}`
    },

    {
      trick: 'Remember: zero is FALSE, non-zero is TRUE',
      description: 'Useful for checking variables, flags, return codes',
      example: `// Boolean flags:
int is_valid = 1;
if (is_valid) {        // Checks if (is_valid != 0)
    printf("Valid\\n");
}

int error_code = 0;
if (error_code) {      // False (0 is false)
    printf("Error\\n");  // Won't execute
}

// Checking non-zero:
int count = 42;
if (count) {           // True! (42 is non-zero)
    printf("Items exist\\n");
}

// Checking zero:
int zero_value = 0;
if (!zero_value) {     // True! (! makes 0 into true)
    printf("Zero detected\\n");
}

// Return codes:
int result = operation();
if (result) {          // Depends on what operation returns
    printf("Success\\n");
}

// Array length (0 means empty):
int arr[10];
int size = 0;
if (size) {            // False (0 means empty)
    printf("Array not empty\\n");
}
size = 5;              // Fill array
if (size) {            // True (5 is non-zero)
    printf("Array has items\\n");
}`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic if Conditions',
      code: `#include <stdio.h>

int main() {
    printf("=== if Statement ===\\n\\n");
    
    int age = 25;
    
    // Simple condition
    if (age >= 18) {
        printf("Age %d: You are an adult\\n\\n", age);
    }
    
    // Boolean condition
    int is_student = 1;
    if (is_student) {
        printf("You are a student\\n\\n", is_student);
    }
    
    // Compound condition
    int score = 85;
    if (score >= 80 && score <= 100) {
        printf("Score: %d - Excellent!\\n\\n", score);
    }
    
    // Checking equality
    int user_choice = 2;
    if (user_choice == 2) {
        printf("You selected option 2\\n\\n", user_choice);
    }
    
    // Greater/Less check
    int temperature = 35;
    if (temperature > 30) {
        printf("Temperature alert: %d°C is hot!\\n", temperature);
    }
    
    return 0;
}`,
      explanation: [
        'Shows basic if condition',
        'Shows boolean flag checking',
        'Shows logical AND',
        'Shows equality check',
        'Shows comparison'
      ],
      output: `=== if Statement ===

Age 25: You are an adult

You are a student

Score: 85 - Excellent!

You selected option 2

Temperature alert: 35°C is hot!`
    },

    {
      example: 'Example 2: if with Multiple Statements',
      code: `#include <stdio.h>

int main() {
    printf("=== if with Multiple Statements ===\\n\\n");
    
    int score = 95;
    
    // Multiple statements in if block
    if (score >= 90) {
        printf("Excellent score: %d\\n", score);
        printf("Awarding bonus points\\n");
        printf("Grade: A+\\n\\n");
    }
    
    int balance = 500;
    if (balance > 1000) {
        printf("Premium account\\n");
        printf("Getting premium features\\n");
    } else {
        printf("Regular account\\n");
        printf("Balance: $%d\\n\\n", balance);
    }
    
    // Nested if
    int age = 25;
    int has_license = 1;
    if (age >= 18) {
        if (has_license) {
            printf("You can drive\\n");
        }
    }
    
    return 0;
}`,
      explanation: [
        'Shows multiple statements in if block',
        'Shows braces grouping statements',
        'Shows nested if conditions'
      ],
      output: `=== if with Multiple Statements ===

Excellent score: 95
Awarding bonus points
Grade: A+

Regular account
Balance: $500

You can drive`
    },

    {
      example: 'Example 3: Validation and Range Checking',
      code: `#include <stdio.h>

int main() {
    printf("=== Validation with if ===\\n\\n");
    
    // Input validation
    int score;
    printf("Enter a score (0-100): ");
    scanf("%d", &score);
    
    if (score >= 0 && score <= 100) {
        printf("Valid score: %d\\n\\n", score);
    }
    
    // Age check
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    
    if (age >= 13) {
        printf("You meet the age requirement\\n\\n", age);
    }
    
    // Status check
    int attempts = 3;
    if (attempts <= 0) {
        printf("No attempts remaining\\n");
    } else {
        printf("Attempts left: %d\\n", attempts);
    }
    
    return 0;
}`,
      explanation: [
        'Shows range validation',
        'Shows AND condition',
        'Shows input checking'
      ],
      output: `=== Validation with if ===

Enter a score (0-100): 85
Valid score: 85

Enter your age: 20
You meet the age requirement

Attempts left: 3`
    }
  ],

  realWorldApplications: `The if statement is the foundation of all decision logic. Every program with conditional behavior uses if. Security checks use if to verify permissions. Error handling uses if to detect problems. Feature flags use if to enable/disable functionality. Understanding if deeply means understanding control flow. Most bugs involve incorrect if conditions - off-by-one errors, wrong operators, logic mistakes. This knowledge transfers to every programming language.`
};
