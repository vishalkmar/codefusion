// Chapter 5: Ternary Operator - Conditional Expression

export const operatorsChapter5 = {
  id: 'ternary_operator',
  title: 'Chapter 5: Ternary Operator - Compact Conditional Expression',
  info: `The ternary operator (?:) is the only operator that takes three operands. It provides a compact way to express simple if-else logic as an expression.

SYNTAX: condition ? value_if_true : value_if_false

How it works:
1. Evaluate condition
2. If condition is true (non-zero): return and use value_if_true
3. If condition is false (zero): return and use value_if_false

The result can be:
- Assigned to a variable
- Printed directly
- Used in expressions
- Passed as function argument

Example:
int age = 20;
int ticket_price = (age >= 18) ? 150 : 50;
// age >= 18 is true, so ticket_price = 150

COMPARISON WITH IF-ELSE:

If-Else (Statement):
if (condition) {
    x = value1;
} else {
    x = value2;
}

Ternary (Expression):
x = condition ? value1 : value2;

Key difference: Ternary returns a VALUE, if-else is a STATEMENT

WHEN TO USE TERNARY:
✓ Simple one-line decisions
✓ Assigning values based on condition
✓ Short, readable expressions
✗ Complex multi-line logic (use if-else instead)
✗ Multiple statements (impossible with ternary)

NESTING TERNARY:
Can nest ternary operators:
int grade = score >= 90 ? 'A' : 
            score >= 80 ? 'B' :
            score >= 70 ? 'C' :
            score >= 60 ? 'D' : 'F';

But avoid deep nesting - becomes unreadable quickly!

TYPE COMPATIBILITY:
Both branches must be compatible types or castable
int x = (condition) ? 5 : 3.14;  // float becomes int
char c = (condition) ? 'Y' : 'N';  // both must be char`,

  useCases: [
    { case: 'Min/Max Calculation', example: 'int min = (a < b) ? a : b;' },
    { case: 'Sign Determination', example: 'int sign = (x >= 0) ? 1 : -1;' },
    { case: 'Default Values', example: 'int val = (user_input) ? user_input : default_val;' },
    { case: 'Boolean Output', example: 'printf("%s", (x > 0) ? "positive" : "negative");' },
    { case: 'Formatting', example: 'printf("%d %s", num, (num == 1) ? "item" : "items");' },
    { case: 'Function Arguments', example: 'func(condition ? arg1 : arg2);' }
  ],

  features: [
    { feature: 'Conditional Expression', example: 'Inline if-else logic' },
    { feature: 'Returns Value', example: 'Can be assigned or used in expressions' },
    { feature: 'Type Compatibility', example: 'Both branches must be compatible' },
    { feature: 'Short Syntax', example: 'One-liner instead of if-else block' },
    { feature: 'Nesting', example: 'Can chain multiple ternary operators' },
    { feature: 'Operator Precedence', example: 'Lower precedence than most operators' }
  ],

  tricks: [
    {
      trick: 'Use ternary for simple decisions, if-else for complex logic',
      description: 'Readability is the key - don\'t nest too deep',
      example: `// GOOD: Simple ternary
int abs_val = (x < 0) ? -x : x;
int max = (a > b) ? a : b;
char status = (active) ? 'Y' : 'N';

// ACCEPTABLE: One level of nesting
int grade = score >= 80 ? 'A' : score >= 70 ? 'B' : 'C';

// TOO NESTED (Unreadable!):
int result = (a > 0) ? (b > 0 ? (c > 0 ? 1 : 2) : 3) : 4;
// Use if-else instead!

int result;
if (a > 0) {
    if (b > 0) {
        result = (c > 0) ? 1 : 2;
    } else {
        result = 3;
    }
} else {
    result = 4;
}

// RULE: If you can't read it in one glance, use if-else

// Good real-world example:
int discount = (customer_type == PREMIUM) ? 20 : 
               (customer_type == STANDARD) ? 10 : 0;`
    },

    {
      trick: 'Type compatibility in both branches',
      description: 'Both values must be same or compatible type',
      example: `// COMPATIBLE: int and int
int x = (condition) ? 10 : 20;

// COMPATIBLE: int and float (implicit conversion)
float f = (condition) ? 10 : 3.14;
// Result: 10.0 or 3.14 (both converted to float)

// TRAP: Different incompatible types
// int x = (condition) ? "text" : 42;  // WRONG! string vs int

// COMPATIBLE: char pointers
char *msg = (success) ? "Success!" : "Failed";

// COMPATIBLE: Must match in meaningful way
int val = (condition) ? 100 : (int)'A';  // Cast for compatibility

// Type of returned value matters:
// ?: returns type of "larger" value in type hierarchy
int result = (cond) ? 5 : 3.14;  // Returns float, assigned to int
// If assigning to int, 3.14 becomes 3

// For safety, be explicit:
int value = (condition) ? 10 : (int)3.14;  // Make intent clear`
    },

    {
      trick: 'Use ternary in printf for smarter formatting',
      description: 'Compact way to format output conditionally',
      example: `int count = 5;

// BASIC: Use ternary in format string output
printf("You have %d %s\\n", count, (count == 1) ? "item" : "items");
// Output: "You have 5 items"

// SIGN INDICATION:
int num = -42;
printf("%s%d\\n", (num >= 0) ? "+" : "", num);
// Output: "-42" (negative doesn't need sign)

// PASS/FAIL STATUS:
int score = 75;
printf("Status: %s\\n", (score >= 60) ? "PASS" : "FAIL");

// YES/NO ANSWERS:
int is_available = 1;
printf("Available: %s\\n", (is_available) ? "Yes" : "No");

// BOOLEAN REPRESENTATION:
int flag = 1;
printf("Flag: %s\\n", (flag) ? "true" : "false");

// RANGE INDICATION:
int age = 25;
printf("Category: %s\\n", 
    (age < 18) ? "Minor" : 
    (age < 65) ? "Adult" : "Senior");

// PLURAL/SINGULAR:
int files = 3;
printf("Processing %d %s...\\n", files, 
    (files == 1) ? "file" : "files");`
    },

    {
      trick: 'Ternary shows intent more clearly than if-else for value selection',
      description: 'Use when selecting between two values',
      example: `// Less clear intent (mutation):
int max;
if (a > b) {
    max = a;
} else {
    max = b;
}
// Reader must scan both branches to understand

// Clearer intent (functional style):
int max = (a > b) ? a : b;
// Immediately obvious: selecting larger value

// EXAMPLE: Absolute value
// Less clear:
int abs_val;
if (x < 0) {
    abs_val = -x;
} else {
    abs_val = x;
}

// Clearer:
int abs_val = (x < 0) ? -x : x;

// EXAMPLE: Default value
// Less clear:
int value;
if (user_provided) {
    value = user_input;
} else {
    value = DEFAULT;
}

// Clearer:
int value = (user_provided) ? user_input : DEFAULT;

// In function calls, ternary shows intent:
print_result((success) ? result : error_code);
process((is_active) ? data : NULL);`
    },

    {
      trick: 'Avoid using ternary for side effects',
      description: 'Ternary expressions shouldn\'t modify state',
      example: `// DON'T: Side effects in ternary
int x;
// int result = (condition) ? (x = 5) : (x = 10);
// This works but is confusing!

// BETTER: Separate assignment
int x = (condition) ? 5 : 10;

// DON'T: Multiple side effects
// int y = (condition) ? (i++, a = 5) : (j--, b = 10);
// Uses comma operator - very confusing!

// BETTER: Use if-else for complex logic
if (condition) {
    i++;
    a = 5;
} else {
    j--;
    b = 10;
}

// Function calls as side effects - OK in ternary:
(error_found) ? printf("Error\\n") : printf("Success\\n");
// This is acceptable (though can be improved)

// Better:
printf("%s\\n", (error_found) ? "Error" : "Success");`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Min/Max and Basic Ternary Usage',
      code: `#include <stdio.h>

int main() {
    printf("=== Ternary Operator Examples ===\\n\\n");
    
    int a = 15, b = 23;
    int x = -5;
    
    // EXAMPLE 1: Find maximum
    int max = (a > b) ? a : b;
    printf("Max of %d and %d: %d\\n", a, b, max);
    
    // EXAMPLE 2: Find minimum
    int min = (a < b) ? a : b;
    printf("Min of %d and %d: %d\\n", a, b, min);
    
    // EXAMPLE 3: Absolute value
    int abs_x = (x < 0) ? -x : x;
    printf("Absolute value of %d: %d\\n", x, abs_x);
    
    // EXAMPLE 4: Sign determination
    int sign = (x >= 0) ? 1 : -1;
    printf("Sign of %d: %d\\n", x, sign);
    
    // EXAMPLE 5: Check even/odd
    int num = 42;
    char *parity = (num % 2 == 0) ? "even" : "odd";
    printf("%d is %s\\n", num, parity);
    
    printf("\\n");
    
    // EXAMPLE 6: Chaining ternary (single level nesting)
    int score = 78;
    char grade = (score >= 90) ? 'A' :
                 (score >= 80) ? 'B' :
                 (score >= 70) ? 'C' :
                 (score >= 60) ? 'D' : 'F';
    printf("Score %d = Grade %c\\n", score, grade);
    
    return 0;
}`,
      explanation: [
        'Shows basic ternary syntax',
        'Demonstrates min/max use case',
        'Absolute value calculation',
        'Sign determination',
        'Chained ternary for grading'
      ],
      output: `=== Ternary Operator Examples ===

Max of 15 and 23: 23
Min of 15 and 23: 15
Absolute value of -5: 5
Sign of -5: -1
42 is even
Score 78 = Grade C`
    },

    {
      example: 'Example 2: Discount Calculator with Ternary',
      code: `#include <stdio.h>

int main() {
    printf("=== Discount Calculator ===\\n\\n");
    
    float purchase_amount;
    printf("Enter purchase amount: $");
    scanf("%f", &purchase_amount);
    
    // Determine discount based on amount
    float discount_percent = (purchase_amount >= 1000) ? 20 :
                             (purchase_amount >= 500) ? 15 :
                             (purchase_amount >= 100) ? 10 : 0;
    
    float discount_amount = purchase_amount * discount_percent / 100;
    float final_price = purchase_amount - discount_amount;
    
    printf("\\n--- Billing ---\\n");
    printf("Original Price: $%.2f\\n", purchase_amount);
    printf("Discount Rate: %.0f%%\\n", discount_percent);
    printf("Discount Amount: $%.2f\\n", discount_amount);
    printf("Final Price: $%.2f\\n", final_price);
    
    // Additional message based on savings
    char *message = (discount_amount > 0) ? 
        "Great savings!" : "No discount applicable";
    printf("\\nMessage: %s\\n", message);
    
    return 0;
}`,
      explanation: [
        'Nested ternary for tier-based calculation',
        'Each tier has different discount',
        'Readable structure with indentation',
        'Conditional message at end',
        'Real-world e-commerce example'
      ],
      output: `=== Discount Calculator ===

Enter purchase amount: $750

--- Billing ---
Original Price: $750.00
Discount Rate: 15%
Discount Amount: $112.50
Final Price: $637.50

Message: Great savings!`
    },

    {
      example: 'Example 3: Age-Based Eligibility Checker',
      code: `#include <stdio.h>

int main() {
    printf("=== Age-Based Eligibility ===\\n\\n");
    
    int age;
    printf("Enter age: ");
    scanf("%d", &age);
    
    printf("\\n--- Eligibility ---\\n");
    
    // Categorize age
    char *category = (age < 18) ? "Minor" :
                     (age < 65) ? "Adult" : "Senior";
    printf("Category: %s\\n", category);
    
    // Can drive
    char *can_drive = (age >= 16) ? "Yes" : "No";
    printf("Can drive: %s\\n", can_drive);
    
    // Can vote
    char *can_vote = (age >= 18) ? "Yes" : "No";
    printf("Can vote: %s\\n", can_vote);
    
    // Discount eligibility
    char *has_discount = (age < 12 || age >= 60) ? "Yes" : "No";
    printf("Eligible for discount: %s\\n", has_discount);
    
    // Discount amount
    float discount = (age < 12) ? 0.25 :
                     (age >= 60) ? 0.30 : 0.0;
    printf("Discount: %.0f%%\\n", discount * 100);
    
    // Ticket price (base 100)
    float ticket_price = 100 * (1 - discount);
    printf("Ticket price: $%.2f\\n", ticket_price);
    
    return 0;
}`,
      explanation: [
        'Multiple ternary expressions',
        'Each expression serves specific purpose',
        'Categorization logic',
        'Eligibility checks',
        'Real-world ticketing system'
      ],
      output: `=== Age-Based Eligibility ===

Enter age: 25

--- Eligibility ---
Category: Adult
Can drive: Yes
Can vote: Yes
Eligible for discount: No
Discount: 0%
Ticket price: $100.00`
    },

    {
      example: 'Example 4: Display Formatting with Ternary',
      code: `#include <stdio.h>

int main() {
    printf("=== Smart Output Formatting ===\\n\\n");
    
    int inventory[] = {5, 1, 15, 0, 3};
    char *items[] = {"apples", "book", "pens", "milk", "pens"};
    int n = 5;
    
    printf("Inventory List:\\n\\n");
    
    for (int i = 0; i < n; i++) {
        int qty = inventory[i];
        char *item = items[i];
        
        // Use ternary for smart formatting
        printf("%s: %d %s ",
               item,
               qty,
               (qty == 1) ? "unit" : "units");  // Singular/plural
        
        // Stock status
        printf("[%s]\\n",
               (qty == 0) ? "OUT OF STOCK" :
               (qty < 5) ? "LOW STOCK" :
               (qty < 10) ? "MEDIUM" : "WELL STOCKED");
    }
    
    printf("\\n");
    
    // Summary
    int total_items = 0;
    for (int i = 0; i < n; i++) {
        total_items += inventory[i];
    }
    
    printf("Total items: %d\\n", total_items);
    printf("Status: %s\\n", 
           (total_items > 20) ? "Excellent stock" :
           (total_items > 10) ? "Good stock" :
           (total_items > 0) ? "Low stock" : "Empty");
    
    return 0;
}`,
      explanation: [
        'Ternary for singular/plural forms',
        'Stock status categorization',
        'Smart formatting based on values',
        'Summary calculation with conditional',
        'Real inventory management display'
      ],
      output: `=== Smart Output Formatting ===

Inventory List:

apples: 5 units [MEDIUM]
book: 1 unit [LOW STOCK]
pens: 15 units [WELL STOCKED]
milk: 0 units [OUT OF STOCK]
pens: 3 units [LOW STOCK]

Total items: 24
Status: Excellent stock`
    }
  ],

  realWorldApplications: `The ternary operator appears everywhere in production code. Web frameworks use it for conditional CSS classes. JavaScript (which all developers know) uses ?: extensively. Banks use it for transaction categorization (debit vs credit). Game engines use it for UI text (singular vs plural items). The key is knowing when to use it vs if-else - simple value selection = ternary, complex logic = if-else. Many junior developers overuse ternary because it looks compact, leading to unreadable nested ternaries. Senior developers use ternary sparingly and clearly. The example of "qty == 1 ? 'unit' : 'units'" is a pattern so common it's idiomatic - every programmer recognizes it immediately. That's when ternary is perfect: when the logic is instantly understandable to another programmer at a glance.`
};
