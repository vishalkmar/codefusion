// Chapter 6: Conditional Operator (Ternary) - Inline Decision Making in Control Flow

export const controlFlowChapter6 = {
  id: 'conditional_ternary_operator',
  title: 'Chapter 6: Conditional Operator (Ternary) - Inline Expressions, When to Use, Nested Ternary',
  info: `The conditional operator (? :), also called ternary operator, is a compact way to choose between two values based on a condition. It's the only ternary operator in C.

CONDITIONAL OPERATOR SYNTAX:
condition ? value_if_true : value_if_false

How it works:
1. Evaluate condition (must be true or false)
2. If true, expression evaluates to value_if_true
3. If false, expression evaluates to value_if_false
4. Returns the selected value, not a statement

SIMPLE EXAMPLE:
int age = 20;
int price = (age >= 18) ? 15 : 10;  // Adult=$15, Child=$10
// price = 15 because age >= 18 is true

TERNARY vs if-else:
if-else: STATEMENTS (multiple lines, control flow)
ternary: EXPRESSION (single value, assignment)

if-else example:
if (score >= 60) {
    status = "PASS";
} else {
    status = "FAIL";
}

ternary equivalent:
status = (score >= 60) ? "PASS" : "FAIL";

KEY DIFFERENCES:
- ternary: returns a VALUE, can use in expressions
- if-else: executes STATEMENTS, controls flow

VALID USES:
1. Assign value: x = condition ? value1 : value2
2. Function argument: printf("%s", flag ? "yes" : "no")
3. Return value: return (x > 0) ? x : -x
4. Array access: printf("%d", arr[index ? 1 : 0])

INVALID USES:
- Can't execute statements: x ? print() : print() (NO!)
- Can't declare variables: x ? int y = 5 : int y = 10 (NO!)
- Can't use without assignment: x ? a : b; alone (pointless)

NESTED TERNARY:
Can nest for multiple conditions:
int grade = (score >= 90) ? 'A' : (score >= 80) ? 'B' : (score >= 70) ? 'C' : 'F';

BUT: Nested ternary becomes hard to read. Use if-else instead for clarity.

PRECEDENCE:
Ternary has low precedence. Always use parentheses:
int x = condition1 ? a + b : c + d;  // Clear

COMMON PITFALLS:
1. Too many nested ternary operators (unreadable)
2. Using for side effects instead of values
3. Confusion about when to use vs if-else`,

  useCases: [
    { case: 'Quick Value Assignment', example: 'Set discount based on quantity: discount = (qty > 100) ? 0.2 : 0.1' },
    { case: 'Age/Permission Checks', example: 'Display content: printf("%s", age >= 18 ? "Adult content" : "Restricted")' },
    { case: 'Min/Max Calculation', example: 'Get maximum: max = (a > b) ? a : b' },
    { case: 'Sign Determination', example: 'Get sign: sign = (num > 0) ? 1 : (num < 0) ? -1 : 0' },
    { case: 'Default Values', example: 'Use provided or default: name = input ? input : "Anonymous"' },
    { case: 'Toggle Values', example: 'Alternate states: mode = (mode == ON) ? OFF : ON' }
  ],

  features: [
    { feature: 'Expression Evaluation', example: 'Returns a value, not a statement; can use in expressions' },
    { feature: 'Compact Syntax', example: 'Single line assignment instead of 4-5 line if-else block' },
    { feature: 'Functional Style', example: 'Returns values immediately, cannot modify other state' },
    { feature: 'Composability', example: 'Results can be used in function calls, array access, etc.' },
    { feature: 'Nesting Capability', example: 'Can nest multiple ternary operators (though readability suffers)' },
    { feature: 'Low Precedence', example: 'Always use parentheses to clarify intent' }
  ],

  tricks: [
    {
      trick: 'Use ternary for value assignment, NOT for statements',
      description: 'The conditional operator returns a value. Use it to assign values, not execute code.',
      example: `int x = 10;

// WRONG - trying to execute statements:
x > 5 ? printf("Greater\\n") : printf("Less\\n");
// This compiles but is terrible practice (not using return value)

// CORRECT - use if-else for executing statements:
if (x > 5) {
    printf("Greater\\n");
} else {
    printf("Less\\n");
}

// CORRECT - use ternary to get a VALUE:
char *message = (x > 5) ? "Greater" : "Less";
printf("%s\\n", message);  // Now use the returned value

// CORRECT - use in function argument:
printf("%s\\n", (x > 5) ? "Greater" : "Less");

// CORRECT - use to assign numeric value:
int result = (x > 5) ? 100 : 50;

// KEY: Ternary should replace the VALUE part of if-else
// if (condition) value1; else value2;
// NOT replace the entire statement`
    },
    {
      trick: 'Always use parentheses around the condition',
      description: 'Makes intent clear and prevents precedence bugs.',
      example: `int a = 5, b = 10, c = 15;

// CONFUSING - no parentheses:
int max = a > b ? a : b > c ? b : c;
// Hard to parse: is it (a > b) ? a : (b > c) ? b : c
// Or: a > (b ? a : b) > c ???

// CLEAR - with parentheses:
int max = (a > b) ? a : ((b > c) ? b : c);
// Obviously: if a > b, choose a
//            else if b > c, choose b
//            else choose c

// ANOTHER EXAMPLE:
int x = 10;

// Unclear:
int result = x + 5 > 15 ? 1 : 0;
// Precedence: (x + 5) > 15 ? 1 : 0 (fine)

// Clear:
int result = ((x + 5) > 15) ? 1 : 0;`
    },
    {
      trick: 'Avoid deeply nested ternary (more than 1-2 levels)',
      description: 'Ternary becomes unreadable with heavy nesting. Use if-else instead.',
      example: `int score = 85;

// BAD - too nested (hard to follow):
char grade = (score >= 90) ? 'A' : (score >= 80) ? 'B' : (score >= 70) ? 'C' : (score >= 60) ? 'D' : 'F';

// BETTER - use if-else instead:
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

// ACCEPTABLE - simple nesting:
int category = (age < 13) ? 1 : (age < 18) ? 2 : (age < 65) ? 3 : 4;
// Child, Teen, Adult, Senior

// ACCEPTABLE - alternative readable format:
int status = (balance >= 0)      ? ACTIVE   :
             (balance > -1000)   ? WARNING  :
                                    FROZEN;`
    },
    {
      trick: 'Use ternary for min/max operations (common pattern)',
      description: 'Quick way to get minimum or maximum of two values.',
      example: `int a = 15, b = 8;
int c = 20, d = 5;

// Get maximum:
int max_ab = (a > b) ? a : b;   // Result: 15
int max_cd = (c > d) ? c : d;   // Result: 20

// Get minimum:
int min_ab = (a < b) ? a : b;   // Result: 8
int min_cd = (c < d) ? c : d;   // Result: 5

// Combine: get middle value of three:
int middle = ((a > b) ? a : b) < c ? ((a > b) ? a : b) : c;
// But this is unreadable...

int middle;
if ((a > b && a < c) || (a < b && a > c)) {
    middle = a;
} else if ((b > a && b < c) || (b < a && b > c)) {
    middle = b;
} else {
    middle = c;
}
// Much clearer

// Macro version (for min/max, common in C):
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define MIN(a, b) ((a) < (b) ? (a) : (b))`
    },
    {
      trick: 'Use for NULL pointer handling and default values',
      description: 'Compact way to check if pointer/value exists, use default if not.',
      example: `char *user_name = NULL;
char *display_name;

// Use ternary for default values:
display_name = user_name ? user_name : "Anonymous";
printf("User: %s\\n", display_name);  // Prints: User: Anonymous

// Another example with numbers:
int maybe_count = 0;
int count = maybe_count ? maybe_count : 10;  // Default to 10

// Practical: configuration with defaults
int timeout = config_timeout ? config_timeout : 30;  // Default 30 seconds

// Pointer safety:
char *buffer = data_ptr ? data_ptr : "empty";

// This is VERY common pattern in C for optional values
struct Person {
    char *name;
    int age;
};

struct Person p = {"Alice", 30};
printf("Name: %s\\n", p.name ? p.name : "Unknown");
printf("Age: %d\\n", p.age ? p.age : 18);`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Movie Ticket Price Calculator',
      code: `#include <stdio.h>

int main() {
    printf("=== Movie Ticket Pricing ===\\n");
    
    int ages[] = {8, 15, 42, 5, 65};
    int num_customers = 5;
    double total_revenue = 0;
    
    for (int i = 0; i < num_customers; i++) {
        int age = ages[i];
        
        // Ternary for ticket price based on age
        double price = (age < 5) ? 0.0 :      // Free for <5
                       (age < 13) ? 8.0 :     // Child $8
                       (age >= 65) ? 9.0 :    // Senior $9
                                     12.0;    // Adult $12
        
        char *category = (age < 5) ? "Free" :
                         (age < 13) ? "Child" :
                         (age >= 65) ? "Senior" :
                                      "Adult";
        
        total_revenue += price;
        printf("Age %d (%s): $%.2f\\n", age, category, price);
    }
    
    printf("\\nTotal Revenue: $%.2f\\n", total_revenue);
    return 0;
}`,
      explanation: [
        'First ternary nested to calculate price based on age tiers',
        'Second ternary (inline) assigns category name',
        'Multiple ternary operators cascade for range checking',
        'Results used directly in printf'
      ],
      output: `=== Movie Ticket Pricing ===
Age 8 (Child): $8.00
Age 15 (Adult): $12.00
Age 42 (Adult): $12.00
Age 5 (Child): $8.00
Age 65 (Senior): $9.00

Total Revenue: $49.00`
    },

    {
      example: 'Example 2: Exam Result with Ternary Operator',
      code: `#include <stdio.h>

int main() {
    printf("=== Exam Result System ===\\n");
    
    int test_scores[] = {95, 72, 85, 58, 91, 45};
    int num_students = 6;
    int passed = 0;
    int highest = 0;
    int lowest = 100;
    
    for (int i = 0; i < num_students; i++) {
        int score = test_scores[i];
        
        // Determine pass/fail
        int is_pass = (score >= 60) ? 1 : 0;
        passed += is_pass;
        
        // Update highest and lowest
        highest = (score > highest) ? score : highest;
        lowest = (score < lowest) ? score : lowest;
        
        // Determine grade with nested ternary
        char grade = (score >= 90) ? 'A' : (score >= 80) ? 'B' :
                     (score >= 70) ? 'C' : (score >= 60) ? 'D' : 'F';
        
        // Status message using ternary
        char *status = (is_pass) ? "PASSED" : "FAILED";
        
        printf("Score %d: Grade %c - %s\\n", score, grade, status);
    }
    
    printf("\\nPassed: %d out of %d\\n", passed, num_students);
    printf("Highest: %d\\n", highest);
    printf("Lowest: %d\\n", lowest);
    
    return 0;
}`,
      explanation: [
        'Boolean result stored in is_pass variable using ternary',
        'Min/max updated using ternary comparison',
        'Grade assigned with nested ternary chain',
        'Status string selected with ternary'
      ],
      output: `=== Exam Result System ===
Score 95: Grade A - PASSED
Score 72: Grade C - PASSED
Score 85: Grade B - PASSED
Score 58: Grade F - FAILED
Score 91: Grade A - PASSED
Score 45: Grade F - FAILED

Passed: 5 out of 6
Highest: 95
Lowest: 45`
    },

    {
      example: 'Example 3: Login System with Ternary Validation',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("=== Login Validation System ===\\n");
    
    char username[] = "admin";
    char password[] = "secure123";
    
    char input_user[] = "admin";
    char input_pass[] = "secure123";
    int login_attempts = 3;
    
    printf("Login Attempt %d\\n", login_attempts);
    
    // Check username with ternary
    int user_valid = (strcmp(input_user, username) == 0) ? 1 : 0;
    printf("Username: %s\\n", user_valid ? "✓ Valid" : "✗ Invalid");
    
    // Check password with ternary
    int pass_valid = (strcmp(input_pass, password) == 0) ? 1 : 0;
    printf("Password: %s\\n", pass_valid ? "✓ Valid" : "✗ Invalid");
    
    // Combined login status using ternary
    int login_success = (user_valid && pass_valid) ? 1 : 0;
    printf("\\nResult: %s\\n", login_success ? "LOGIN SUCCESSFUL" : "LOGIN FAILED");
    
    // Display remaining attempts using ternary
    int remaining = (login_success) ? 3 : login_attempts - 1;
    if (!login_success) {
        char *attempt_msg = (remaining > 0) ? 
            "Attempts remaining" : "Account locked";
        printf("%s: %d\\n", attempt_msg, remaining);
    }
    
    return 0;
}`,
      explanation: [
        'Validation stored as boolean using ternary',
        'Display strings selected with ternary',
        'Combines multiple ternary operations for login check',
        'Remaining attempts calculated with ternary'
      ],
      output: `=== Login Validation System ===
Login Attempt 3
Username: ✓ Valid
Password: ✓ Valid

Result: LOGIN SUCCESSFUL`
    },

    {
      example: 'Example 4: Payment Processing with Conditional Logic',
      code: `#include <stdio.h>

int main() {
    printf("=== Payment Processing System ===\\n");
    
    double purchase_amount = 450.0;
    double discount_threshold = 100.0;
    int is_member = 1;  // 1=Yes, 0=No
    
    printf("Purchase Amount: $%.2f\\n", purchase_amount);
    printf("Member: %s\\n", is_member ? "Yes" : "No");
    
    // Discount calculation with nested ternary
    double discount_rate = (is_member) ?      // If member
                            ((purchase_amount >= 500) ? 0.15 :    // 15% off
                             (purchase_amount >= 250) ? 0.10 :    // 10% off
                                                        0.05) :   // 5% off
                            ((purchase_amount >= 500) ? 0.10 :    // Non-member: 10%
                                                        0.0);     // No discount
    
    double discount = purchase_amount * discount_rate;
    double final_amount = purchase_amount - discount;
    
    printf("Discount Rate: %.0f%%\\n", discount_rate * 100);
    printf("Discount Amount: $%.2f\\n", discount);
    printf("Final Amount: $%.2f\\n", final_amount);
    
    // Tax calculation (state-dependent for example)
    double tax_rate = (final_amount >= 500) ? 0.10 : 0.08;
    double tax = final_amount * tax_rate;
    double total = final_amount + tax;
    
    printf("Tax (%.0f%%): $%.2f\\n", tax_rate * 100, tax);
    printf("\\nTotal to Pay: $%.2f\\n", total);
    
    // Payment method message
    printf("Payment Status: %s\\n", 
           (total > 0) ? "Awaiting payment" : "No charge");
    
    return 0;
}`,
      explanation: [
        'Member status determines initial discount (ternary)',
        'Amount-based tier within each membership (nested ternary)',
        'Tax rate selected based on discounted amount',
        'All calculations use ternary for conciseness'
      ],
      output: `=== Payment Processing System ===
Purchase Amount: $450.00
Member: Yes
Discount Rate: 10%
Discount Amount: $45.00
Final Amount: $405.00
Tax (8%): $32.40

Total to Pay: $437.40
Payment Status: Awaiting payment`
    }
  ],

  realWorldApplications: `The ternary operator is ubiquitous in real code because it provides clean, concise syntax for value selection. Web frameworks use it to select templates or render functions. Configuration systems use it for fallback defaults. Rendering engines use it to determine visibility (visible ? render() : skip()). Game code uses it for min/max clamping: value = (value > max) ? max : (value < min) ? min : value. Mobile apps use it for permission handling. Database libraries use it for NULL handling in queries. Graphics systems use it to select colors, shaders, or texture modes. Compilers use ternary operators extensively in code generation. Financial systems use it for fee calculations and tier selection. Machine learning frameworks use it for activation function muxing. Network protocols use it for timeout and retry logic. The ternary operator evolved into even more powerful pattern matching in modern languages, but in C it remains the foundation for inline conditional expressions, enabling functional programming patterns and cleaner code than equivalent if-else statements.`
};
