// Chapter 6: Operator Precedence and Associativity

export const operatorsChapter6 = {
  id: 'precedence_associativity',
  title: 'Chapter 6: Operator Precedence and Associativity - Understanding Evaluation Order',
  info: `When multiple operators appear in an expression, precedence determines which operator is evaluated first. Associativity determines the order when operators have the same precedence.

PRECEDENCE HIERARCHY (Highest to Lowest):

1. () [] -> . (function call, array subscript, member access)
2. ! ~ ++ -- (unary operators, NOT, bitwise complement)
3. * / % (multiplication, division, modulo)
4. + - (addition, subtraction)
5. << >> (left shift, right shift)
6. < <= > >= (relational operators)
7. == != (equality)
8. & (bitwise AND)
9. ^ (bitwise XOR)
10. | (bitwise OR)
11. && (logical AND)
12. || (logical OR)
13. ?: (ternary conditional)
14. = += -= *= /= %= (assignment)
15. , (comma operator - lowest precedence)

ASSOCIATIVITY RULES:

Left-to-Right Associative (most operators):
- a + b + c = (a + b) + c
- a - b - c = (a - b) - c
- a * b * c = (a * b) * c
- a / b / c = (a / b) / c

Right-to-Left Associative (few operators):
- a = b = c = (a = (b = c))
- ! ! x = (!(!(x)))
- a ** b ** c = a ** (b ** c)  [In languages with power operator]
- a ?: b ?: c = (a ?: (b ?: c))  [Ternary]

CRITICAL MISTAKES:

Mistake 1: Wrong precedence
- 2 + 3 * 4 = 14 (NOT 20)
- Multiplication first: 3 * 4 = 12, THEN 2 + 12 = 14

Mistake 2: Shifting wrong
- a << 2 + 1 = a << 3 (addition first!)
- Should be: (a << 2) + 1 or a << (2 + 1)

Mistake 3: Bitwise vs Logical
- a | b && c = (a | b) && c  [Bitwise first]
- NOT: a | (b && c)

Mistake 4: Assignment in condition
- if (x = 5) is assignment (always true if 5 is non-zero)
- if (x == 5) is comparison

SOLUTION: USE PARENTHESES

When in doubt, use parentheses:
- Makes intent explicit
- Prevents precedence bugs
- Improves readability
- Single character, saves hours of debugging

Examples:
- (a + b) * c [not a + b * c]
- (a < b) && (b < c) [not a < b < c]
- value * multiplier / divisor  [Left-to-right, OK]
- (value * multiplier) / divisor [Explicit, better]

ASSOCIATIVITY IMPACT:

Left-to-Right (Most familiar):
10 - 5 - 2 = (10 - 5) - 2 = 3 (NOT 7)

Right-to-Left (Assignment):
a = b = c = 5
First assigns 5 to c, then c to b, then b to a

Right-to-Left (Ternary):
a ? b : c ? d : e = a ? b : (c ? d : e)

ORDER OF EVALUATION:

Note: Precedence is NOT the same as order of evaluation
Precedence determines which operator to use
Order of evaluation depends on implementation

Example:
a() + b() * c()
Precedence: b() * c() happens before + 
But which function (a, b, c) is called first? UNDEFINED!`,

  useCases: [
    { case: 'Complex Expressions', example: 'a + b * c - d / e requires understanding order' },
    { case: 'Bitwise Operations', example: 'a & b | c needs careful precedence understanding' },
    { case: 'Conditional Logic', example: 'a < b && c > d requires proper bracketing' },
    { case: 'Assignment Chaining', example: 'a = b = c = value uses right-to-left' },
    { case: 'Mixed Operators', example: 'Combining arithmetic, relational, logical' },
    { case: 'Avoiding Bugs', example: 'Prevent precedence-related errors' }
  ],

  features: [
    { feature: 'Operator Precedence', example: 'Which operator evaluates first' },
    { feature: 'Associativity', example: 'Left-to-right or right-to-left evaluation' },
    { feature: 'Parentheses Override', example: 'Force different evaluation order' },
    { feature: 'Arithmetic Precedence', example: '* / before + -' },
    { feature: 'Logical Precedence', example: '! before && before ||' },
    { feature: 'Assignment Right-Associative', example: 'Enables chaining a = b = c' }
  ],

  tricks: [
    {
      trick: 'Remember: Multiplication/Division BEFORE Addition/Subtraction',
      description: 'Most common precedence rule',
      example: `// WRONG (if you think left-to-right):
2 + 3 * 4 = 20  // NO! This is wrong

// RIGHT:
2 + 3 * 4 = 2 + 12 = 14  // Multiply first

// More complex:
10 - 2 * 3 + 4 = 10 - 6 + 4 = 8
Step 1: 2 * 3 = 6 (multiplication first)
Step 2: 10 - 6 = 4 (left-to-right for - and +)
Step 3: 4 + 4 = 8

// Real example: Physics calculation
// s = ut + 0.5 * a * t * t
float distance = initial_velocity * time + 0.5 * accel * time * time;
// NOT: distance = (initial_velocity * time + 0.5) * accel * time * time

// Financial calculation
// total_price = base_price + base_price * tax_rate
float total = price + price * TAX_RATE;  // Correct
// NOT: (price + price) * TAX_RATE  [wrong due to precedence]

// Safe: Use parentheses
float distance = (initial_velocity * time) + (0.5 * accel * time * time);`
    },

    {
      trick: 'Logical operators: NOT > AND > OR',
      description: 'NOT has highest precedence',
      example: `// Precedence: ! > && > ||

// Expression: !a && b || c
// Evaluates as: ((!a) && b) || c

// Expression: a || b && c
// Evaluates as: a || (b && c)
// NOT: (a || b) && c

// Real example - confusing without understanding:
int x = 10, y = 0, z = 5;

if (!x && y || z) {
    printf("What prints?\\n");
}
// Evaluation:
// Step 1: !x = !10 = 0 (NOT 10 is false)
// Step 2: 0 && 0 = 0 (AND with y)
// Step 3: 0 || 5 = 1 (OR with z, z is true)
// Result: TRUE - prints

// Clear version with parentheses:
if ((!x && y) || z) {
    printf("Clearer intent\\n");
}

// Another example:
int authenticated = 0, admin = 0, premium = 1;

if (authenticated && admin || premium) {
    printf("Allowed!\\n");
}
// Evaluates as: (authenticated && admin) || premium
// = (0 && 0) || 1 = 0 || 1 = 1 TRUE
// User allowed if admin OR premium (authentication ignored!)

// Likely intended:
if (authenticated && (admin || premium)) {
    printf("Only if authenticated AND (admin OR premium)\\n");
}`
    },

    {
      trick: 'Assignment is Right-Associative - enables chaining',
      description: 'Unique among common operators',
      example: `// Right-associative: a = b = c = value

// Traditional way (verbose):
a = 5;
b = 5;
c = 5;

// Chained way (uses right-associativity):
a = b = c = 5;
// Evaluated as: a = (b = (c = 5))
// Step 1: c = 5 (returns 5)
// Step 2: b = 5 (returns 5)
// Step 3: a = 5 (returns 5)

// All three variables now equal 5

// Contrast with left-associative arithmetic:
int x = 10 - 5 - 2;
// Evaluated as: (10 - 5) - 2 = 3 (NOT 7)

// This matters for compound assignments too:
int a = 10, b, c;
b = c = a + 5;
// c = 15, b = 15

// Real world usage (but somewhat controversial):
if ((file = fopen("data.txt", "r")) != NULL) {
    // Opens file AND checks if successful
    // Uses assignment return value
}

// Preferred in modern code:
FILE *file = fopen("data.txt", "r");
if (file != NULL) {
    // Clearer intent - separate assignment from check
}`
    },

    {
      trick: 'Parentheses clarify intent - even when technically unnecessary',
      description: 'Best practice for complex expressions',
      example: `// Technically correct but unclear:
if (x > 0 && y < 10 || z == 5) {
    printf("What\'s the logic?\\n");
}
// Evaluates as: (x > 0 && y < 10) || (z == 5)

// Clear with parentheses:
if ((x > 0 && y < 10) || (z == 5)) {
    printf("Now the logic is obvious\\n");
}

// Mathematical expression:
float result = a + b * c / d - e;
// Unclear precedence at first glance

// Clear:
float result = a + ((b * c) / d) - e;

// Bitwise operations (critical):
int flags = A | B & C ^ D;
// What's the order?
// AND > XOR > OR
// So: A | (B & C) ^ D = (A | (B & C)) ^ D
// Confusing! Better:
int flags = (A | (B & C)) ^ D;

// KEY PRINCIPLE:
// If you must pause to think about precedence, use parentheses
// Code is read more often than written
// One character of clarity saves debugging time
// NEVER prioritize saving parentheses over clarity`
    },

    {
      trick: 'Avoid confusion: Bitwise vs Logical operators',
      description: 'Different operators, different precedence',
      example: `// BITWISE: & | ^ (higher precedence)
// LOGICAL: && || ! (lower precedence)

// Expression: a & b && c
// Evaluated as: (a & b) && c
// First: bitwise AND of a and b
// Then: logical AND with c

// Expression: a | b || c
// Evaluated as: (a | b) || c

// Real trap:
int x = 5, y = 3, z = 1;

if (x & y && z) {
    printf("What happens?\\n");
}
// Step 1: x & y = 5 & 3 = 0101 & 0011 = 0001 = 1 (non-zero, true)
// Step 2: 1 && 1 = 1 (true)
// Prints!

// But if you meant:
if ((x & y) == z) {
    printf("Equality check\\n");
}
// Now: (1 == 1) = true

// Confusion source - they look similar:
// | (bitwise OR) 
// || (logical OR)`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Arithmetic Expression Evaluation',
      code: `#include <stdio.h>

int main() {
    printf("=== Operator Precedence Demo ===\\n\\n");
    
    int a = 10, b = 5, c = 3, d = 2;
    
    printf("Values: a=%d, b=%d, c=%d, d=%d\\n\\n", a, b, c, d);
    
    // Example 1: * before +
    int result1 = a + b * c;
    printf("a + b * c = %d + %d * %d = %d\\n", 
           a, b, c, result1);
    printf("  (multiplication first: %d * %d = %d)\\n\\n", b, c, b*c);
    
    // Example 2: Left-to-right for - and /
    int result2 = a - b - c;
    printf("a - b - c = %d - %d - %d = %d\\n", 
           a, b, c, result2);
    printf("  (left-to-right: (%d - %d) - %d)\\n\\n", a, b, c);
    
    // Example 3: Division precedence
    float result3 = 20.0 / 4 / 2;
    printf("20 / 4 / 2 = %.2f\\n", result3);
    printf("  (left-to-right: (20 / 4) / 2 = 5 / 2)\\n\\n");
    
    // Example 4: Mixed operators
    int result4 = 2 + 3 * 4 - 6 / 2;
    printf("2 + 3 * 4 - 6 / 2 = %d\\n", result4);
    printf("  Step 1: 3 * 4 = 12\\n");
    printf("  Step 2: 6 / 2 = 3\\n");
    printf("  Step 3: 2 + 12 = 14\\n");
    printf("  Step 4: 14 - 3 = 11\\n\\n");
    
    // Example 5: With parentheses (different result)
    int result5 = (2 + 3) * (4 - 6) / 2;
    printf("(2 + 3) * (4 - 6) / 2 = %d\\n", result5);
    printf("  Step 1: (2 + 3) = 5\\n");
    printf("  Step 2: (4 - 6) = -2\\n");
    printf("  Step 3: 5 * -2 = -10\\n");
    printf("  Step 4: -10 / 2 = -5\\n");
    
    return 0;
}`,
      explanation: [
        'Shows precedence: * and / before + and -',
        'Demonstrates left-to-right evaluation',
        'Shows impact of parentheses',
        'Step-by-step breakdown',
        'Real arithmetic order of operations'
      ],
      output: `=== Operator Precedence Demo ===

Values: a=10, b=5, c=3, d=2

a + b * c = 10 + 5 * 3 = 25
  (multiplication first: 5 * 3 = 15)

a - b - c = 10 - 5 - 3 = 2
  (left-to-right: (10 - 5) - 3)

20 / 4 / 2 = 2.50
  (left-to-right: (20 / 4) / 2 = 5 / 2)

2 + 3 * 4 - 6 / 2 = 11
  Step 1: 3 * 4 = 12
  Step 2: 6 / 2 = 3
  Step 3: 2 + 12 = 14
  Step 4: 14 - 3 = 11

(2 + 3) * (4 - 6) / 2 = -5
  Step 1: (2 + 3) = 5
  Step 2: (4 - 6) = -2
  Step 3: 5 * -2 = -10
  Step 4: -10 / 2 = -5`
    },

    {
      example: 'Example 2: Logical Operator Precedence',
      code: `#include <stdio.h>

int main() {
    printf("=== Logical Operator Precedence ===\\n\\n");
    
    int x = 1, y = 0, z = 1;
    
    printf("Values: x=%d, y=%d, z=%d\\n\\n", x, y, z);
    
    // Expression 1: ! has highest precedence
    int expr1 = !x && y || z;
    printf("!x && y || z\\n");
    printf("  = (!%d && %d) || %d\\n", x, y, z);
    printf("  = (%d && %d) || %d\\n", !x, y, z);
    printf("  = %d || %d\\n", (!x && y), z);
    printf("  = %d\\n\\n", expr1);
    
    // Expression 2: && before ||
    int expr2 = x || y && z;
    printf("x || y && z\\n");
    printf("  = %d || (%d && %d)\\n", x, y, z);
    printf("  = %d || %d\\n", x, (y && z));
    printf("  = %d\\n\\n", expr2);
    
    // Expression 3: With parentheses (different)
    int expr3 = (x || y) && z;
    printf("(x || y) && z\\n");
    printf("  = (%d || %d) && %d\\n", x, y, z);
    printf("  = %d && %d\\n", (x || y), z);
    printf("  = %d\\n\\n", expr3);
    
    // Real-world authentication example
    printf("--- Real Example: Authentication ---\\n");
    int is_admin = 0, is_moderator = 0, is_verified = 1;
    int is_banned = 0;
    
    // Without parentheses (might be confusing):
    if (is_admin || is_moderator && !is_banned) {
        printf("Has access (precedence: && before ||)\\n");
    }
    // Evaluates as: is_admin || (is_moderator && !is_banned)
    // = 0 || (0 && 1) = 0 || 0 = 0 FALSE
    // Actually DOESN'T have access
    
    // Clear with parentheses:
    if ((is_admin || is_moderator) && !is_banned && is_verified) {
        printf("Has access (clear logic)\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Shows NOT (!) has highest precedence',
        'Demonstrates AND (&&) before OR (||)',
        'Explains evaluation step-by-step',
        'Compares with and without parentheses',
        'Real authentication logic example'
      ],
      output: `=== Logical Operator Precedence ===

Values: x=1, y=0, z=1

!x && y || z
  = (!1 && 0) || 1
  = (0 && 0) || 1
  = 0 || 1
  = 1

x || y && z
  = 1 || (0 && 1)
  = 1 || 0
  = 1

(x || y) && z
  = (1 || 0) && 1
  = 1 && 1
  = 1

--- Real Example: Authentication ---
Has access (clear logic)`
    },

    {
      example: 'Example 3: Assignment Associativity (Right-to-Left)',
      code: `#include <stdio.h>

int main() {
    printf("=== Assignment Right-Associativity ===\\n\\n");
    
    // Example 1: Chained assignment
    int a, b, c;
    printf("Before: a=?, b=?, c=?\\n");
    
    a = b = c = 10;  // Right-associative!
    printf("After a = b = c = 10:\\n");
    printf("a=%d, b=%d, c=%d\\n\\n", a, b, c);
    
    // Evaluation order (right to left):
    printf("Evaluation order:\\n");
    printf("  Step 1: c = 10 (returns 10)\\n");
    printf("  Step 2: b = 10 (returns 10)\\n");
    printf("  Step 3: a = 10\\n\\n");
    
    // Example 2: More complex chaining
    int x = 5, y = 10, z = 15;
    printf("Values: x=%d, y=%d, z=%d\\n", x, y, z);
    
    // What does this do?
    a = b = c = x + y;
    printf("a = b = c = x + y\\n");
    printf("Result: a=%d, b=%d, c=%d\\n\\n", a, b, c);
    printf("Explanation: x + y = 15, then assigned right-to-left\\n\\n");
    
    // Example 3: Assignment in condition (returns value)
    printf("Assignment in condition:\\n");
    if ((x = 20) > 15) {
        printf("x is reassigned to 20 and condition is true\\n");
        printf("x is now %d\\n\\n", x);
    }
    
    // Example 4: Difference from arithmetic (left-associative)
    printf("Contrast with subtraction (left-associative):\\n");
    int result1 = 20 - 10 - 5;
    printf("20 - 10 - 5 = %d\\n", result1);
    printf("(not 15, because: (20 - 10) - 5 = 10 - 5 = 5)\\n");
    
    return 0;
}`,
      explanation: [
        'Shows assignment is right-associative',
        'Enables chaining: a = b = c = value',
        'Contrasts with left-associative arithmetic',
        'Shows evaluation order (right to left)',
        'Demonstrates return value in condition'
      ],
      output: `=== Assignment Right-Associativity ===

Before: a=?, b=?, c=?
After a = b = c = 10:
a=10, b=10, c=10

Evaluation order:
  Step 1: c = 10 (returns 10)
  Step 2: b = 10 (returns 10)
  Step 3: a = 10

Values: x=5, y=10, z=15
a = b = c = x + y
Result: a=15, b=15, c=15

Explanation: x + y = 15, then assigned right-to-left

Assignment in condition:
x is reassigned to 20 and condition is true
x is now 20

Contrast with subtraction (left-associative):
20 - 10 - 5 = 5
(not 15, because: (20 - 10) - 5 = 10 - 5 = 5)`
    },

    {
      example: 'Example 4: Science Formula with Clear Parentheses',
      code: `#include <stdio.h>
#include <math.h>

int main() {
    printf("=== Formula Calculation with Parentheses ===\\n\\n");
    
    // Quadratic formula: x = (-b ± √(b²-4ac)) / 2a
    float a = 1, b = -5, c = 6;
    
    printf("Quadratic Equation: ax² + bx + c = 0\\n");
    printf("Coefficients: a=%.0f, b=%.0f, c=%.0f\\n\\n", a, b, c);
    
    // Calculate discriminant (clear parentheses show intent)
    float discriminant = (b * b) - (4 * a * c);
    printf("Discriminant = b² - 4ac\\n");
    printf("           = (%.0f)² - 4*(%.0f)*(%.0f)\\n", b, a, c);
    printf("           = %.0f\\n\\n", discriminant);
    
    // Calculate roots
    float root1 = ((-b) + sqrt(discriminant)) / (2 * a);
    float root2 = ((-b) - sqrt(discriminant)) / (2 * a);
    
    printf("Roots:\\n");
    printf("x₁ = (-b + √discriminant) / 2a\\n");
    printf("   = (%.0f + %.2f) / %.0f\\n", -b, sqrt(discriminant), 2*a);
    printf("   = %.2f\\n\\n", root1);
    
    printf("x₂ = (-b - √discriminant) / 2a\\n");
    printf("   = (%.0f - %.2f) / %.0f\\n", -b, sqrt(discriminant), 2*a);
    printf("   = %.2f\\n", root2);
    
    return 0;
}`,
      explanation: [
        'Uses parentheses for mathematical clarity',
        'Shows intent of each operation',
        '(b * b) clearly means b squared',
        '(4 * a * c) shows multiplication grouping',
        '(2 * a) in denominator is clear'
      ],
      output: `=== Formula Calculation with Parentheses ===

Quadratic Equation: ax² + bx + c = 0
Coefficients: a=1, b=-5, c=6

Discriminant = b² - 4ac
           = (-5)² - 4*(1)*(6)
           = 1

Roots:
x₁ = (-b + √discriminant) / 2a
   = (5 + 1.00) / 2
   = 3.00

x₂ = (-b - √discriminant) / 2a
   = (5 - 1.00) / 2
   = 2.00`
    }
  ],

  realWorldApplications: `Understanding precedence is crucial for correctness. Graphics programming uses complex mathematical expressions where precedence errors cause visual glitches. Financial calculations must be exact - precedence errors mean money calculations are wrong. Physics engines in games depend on correct formula evaluation. Real-world precedence bugs are subtle because they sometimes work accidentally (giving correct results by coincidence). The most insidious bugs are those that work 90% of the time. Many production bugs are caused by precedence misunderstandings that weren't caught because test data didn't expose them. The solution is simple: when in doubt, use parentheses. They're free in terms of performance and invaluable for clarity. Senior programmers use parentheses liberally because they know the cost of ambiguity is measured in debugging hours, not in saved characters.`
};
