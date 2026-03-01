// Chapter 1: Arithmetic Operators - Addition, Subtraction, Multiplication, Division, Modulo

export const operatorsChapter1 = {
  id: 'arithmetic_operators',
  title: 'Chapter 1: Arithmetic Operators - Fundamentals and Practical Applications',
  info: `Arithmetic operators perform mathematical calculations. Understanding them deeply means knowing not just how to use them, but their edge cases, type conversions, and real-world implications.

CORE OPERATORS:

1. ADDITION (+): a + b
   Type: Binary operator
   Result type: Follows type promotion rules
   Example: 5 + 3 = 8

2. SUBTRACTION (-): a - b
   Type: Binary operator (also has unary negation: -a)
   Result type: Follows type promotion rules
   Example: 5 - 3 = 2

3. MULTIPLICATION (*): a * b
   Type: Binary operator
   Result type: Follows type promotion rules
   Example: 5 * 3 = 15

4. DIVISION (/): a / b
   Type: Binary operator
   CRITICAL: Division by zero → undefined behavior (crash)
   Integer division: 5 / 2 = 2 (truncates, not rounds!)
   Float division: 5.0 / 2 = 2.5
   Example: 5 / 2 = 2 (integer), 5.0 / 2 = 2.5 (float)

5. MODULO (%): a % b
   Type: Binary operator (integers only - not valid for floats)
   Returns: Remainder after division
   Sign: Result has same sign as dividend
   Special: a % b undefined if b == 0
   Example: 5 % 2 = 1, -5 % 2 = -1

CRITICAL CONCEPTS:

Type Promotion:
- int + int = int
- int + float = float
- float + float = float
- Result type depends on operand types

Integer Division Behavior:
- C truncates toward zero
- 5 / 2 = 2 (not 2.5!)
- This is different from mathematical division
- Cast to float for true division: (float)5 / 2 = 2.5

Modulo Sign:
- 7 % 3 = 1 (positive)
- -7 % 3 = -1 (follows dividend sign, not divisor)
- (-7 % 3) != (7 % 3)

Overflow:
- int overflow is undefined behavior
- 2147483647 + 1 = crash or unpredictable

Order of Operations (left to right for arithmetic):
- *, /, % have higher priority than +, -
- 2 + 3 * 4 = 14 (not 20)`,

  useCases: [
    { case: 'Calculator Programs', example: 'Implement basic or scientific calculator with operations' },
    { case: 'Physics Simulations', example: 'Acceleration, velocity, distance: s = ut + 0.5*a*t²' },
    { case: 'Financial Calculations', example: 'Interest, taxes, discounts with proper division handling' },
    { case: 'Geometry & Graphics', example: 'Area, volume, coordinate transformations' },
    { case: 'Statistics', example: 'Averages, weighted calculations, distributions' },
    { case: 'Game Development', example: 'Score calculations, health updates, damage systems' }
  ],

  features: [
    { feature: 'Addition (+)', example: 'Combine values, accumulation' },
    { feature: 'Subtraction (-)', example: 'Find differences, countdown' },
    { feature: 'Multiplication (*)', example: 'Scaling, repeated addition' },
    { feature: 'Division (/)', example: 'Splitting, ratios, scaling down' },
    { feature: 'Modulo (%)', example: 'Remainders, cycling, even/odd checks' },
    { feature: 'Operator Chaining', example: 'a + b + c or a * b / c order matters' }
  ],

  tricks: [
    {
      trick: 'Always ensure integer division is intentional',
      description: 'Integer division truncates - often not what you want',
      example: `// TRAP: Intended to get 50% of points
int total = 100;
int half = total / 2;  // OK: 50

// But with fractions:
int points = 5;
int half_points = points / 2;  // WRONG: 2 (not 2.5!)

// FIX: Cast to float explicitly
float half_points = (float)points / 2;  // 2.5
// OR use floating point from start
float half_points = points / 2.0;  // 2.5

// REAL EXAMPLE: Average calculation
int a = 5, b = 6, c = 7;
int avg = (a + b + c) / 3;  // OK: 6 (exact)

int x = 5, y = 6, z = 8;
int avg = (x + y + z) / 3;  // WRONG: 6 (should be 6.33...)
float avg_f = (float)(x + y + z) / 3;  // RIGHT: 6.33...`
    },

    {
      trick: 'Use modulo for cycling and boundary checks',
      description: 'Modulo naturally wraps numbers',
      example: `// Cycling through days of week
int day = 10;
int day_of_week = day % 7;  // 0-6

// Check if even/odd
int num = 5;
if (num % 2 == 0) printf("Even");
else printf("Odd");

// Boundary wrapping (game grid)
int x = 105, width = 100;
int wrapped_x = x % width;  // 5 (wraps around)

// Pattern cycling (every nth element)
for (int i = 0; i < 20; i++) {
    if (i % 3 == 0) printf("*");  // Every 3rd element
    else printf("-");
}
// Output: *--*--*--*--*--*--*`
    },

    {
      trick: 'Watch for division by zero',
      description: 'Undefined behavior - program will crash or hang',
      example: `// DANGEROUS: No error checking
int result = a / b;  // If b == 0, crash!

// SAFE: Check before dividing
if (b != 0) {
    int result = a / b;
    printf("Result: %d\\n", result);
} else {
    printf("Cannot divide by zero\\n");
}

// Real world: User input vulnerable to this
printf("Enter divisor: ");
int divisor;
scanf("%d", &divisor);

if (divisor == 0) {
    printf("Error: divisor cannot be zero\\n");
    return;
}

int quotient = numerator / divisor;`
    },

    {
      trick: 'Understand type promotion in mixed operations',
      description: 'int vs float matters for precision',
      example: `#include <stdio.h>

int main() {
    // int / int = int (truncates)
    printf("%d\\n", 5 / 2);      // 2
    printf("%f\\n", 5 / 2.0);    // 2.5
    printf("%f\\n", 5.0 / 2);    // 2.5
    
    // Type casting forces precision
    printf("%f\\n", (float)5 / 2);    // 2.5
    printf("%d\\n", (int)5.0 / 2.0);  // 2
    
    // Accumulation example
    int money = 100;
    float tax_rate = 0.18;  // 18%
    float total = money * tax_rate;  // 18.0 (promotion)
    
    // Order matters
    int a = 10, b = 3;
    printf("%f\\n", a / b);         // 3 printed as float = 3.000000
    printf("%f\\n", (float)a / b);  // 3.333333
    
    return 0;
}`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Calculator - Four Operations',
      code: `#include <stdio.h>

int main() {
    printf("=== Simple Calculator ===\\n\\n");
    
    float a, b;
    char op;
    
    printf("Enter first number: ");
    scanf("%f", &a);
    
    printf("Enter operation (+, -, *, /): ");
    scanf(" %c", &op);  // Space before %c skips whitespace
    
    printf("Enter second number: ");
    scanf("%f", &b);
    
    printf("\\n");
    
    if (op == '+') {
        printf("%.2f + %.2f = %.2f\\n", a, b, a + b);
    } else if (op == '-') {
        printf("%.2f - %.2f = %.2f\\n", a, b, a - b);
    } else if (op == '*') {
        printf("%.2f * %.2f = %.2f\\n", a, b, a * b);
    } else if (op == '/') {
        if (b != 0) {
            printf("%.2f / %.2f = %.2f\\n", a, b, a / b);
        } else {
            printf("Error: Cannot divide by zero!\\n");
        }
    } else {
        printf("Invalid operation!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Uses float for precision in division',
        'Checks for division by zero',
        'Demonstrates all four basic operations',
        'Real-world program: basic calculator',
        '%.2f formats output to 2 decimal places'
      ],
      output: `=== Simple Calculator ===

Enter first number: 15.5
Enter operation (+, -, *, /): /
Enter second number: 2.5

15.50 / 2.50 = 6.20`
    },

    {
      example: 'Example 2: Physics - Kinematic Equation',
      code: `#include <stdio.h>
#include <math.h>

// s = ut + 0.5 * a * t^2 (distance in uniformly accelerated motion)

int main() {
    printf("=== Kinematics Calculator ===\\n");
    printf("s = ut + 0.5*a*t^2\\n\\n");
    
    float u, a, t;  // initial velocity, acceleration, time
    
    printf("Initial velocity (u) in m/s: ");
    scanf("%f", &u);
    
    printf("Acceleration (a) in m/s^2: ");
    scanf("%f", &a);
    
    printf("Time (t) in seconds: ");
    scanf("%f", &t);
    
    // Calculate distance
    float s = u * t + 0.5 * a * t * t;
    
    printf("\\n--- Results ---\\n");
    printf("Distance traveled: %.2f meters\\n", s);
    
    // Final velocity: v = u + at
    float v = u + a * t;
    printf("Final velocity: %.2f m/s\\n", v);
    
    return 0;
}`,
      explanation: [
        'Real physics formula: kinematic equation',
        'Demonstrates multiplication and order of operations',
        '0.5 * a * t * t avoids confusing exponents',
        'Can calculate multiple related values',
        '(u*t) + (0.5*a*t*t) - both terms matter'
      ],
      output: `=== Kinematics Calculator ===
s = ut + 0.5*a*t^2

Initial velocity (u) in m/s: 10
Acceleration (a) in m/s^2: 5
Time (t) in seconds: 3

--- Results ---
Distance traveled: 52.50 meters
Final velocity: 25.00 m/s`
    },

    {
      example: 'Example 3: Financial Calculation - Compound Interest',
      code: `#include <stdio.h>
#include <math.h>

// A = P(1 + r/100)^t

int main() {
    printf("=== Compound Interest Calculator ===\\n\\n");
    
    float principal, rate, time;
    
    printf("Principal amount ($): ");
    scanf("%f", &principal);
    
    printf("Rate of interest (%% per year): ");
    scanf("%f", &rate);
    
    printf("Time (years): ");
    scanf("%f", &time);
    
    // Calculate amount using compound interest formula
    float amount = principal * pow(1 + rate / 100, time);
    float interest = amount - principal;
    
    printf("\\n--- Results ---\\n");
    printf("Principal:        $%.2f\\n", principal);
    printf("Interest earned:  $%.2f\\n", interest);
    printf("Total amount:     $%.2f\\n", amount);
    printf("\\nBreakdown:\\n");
    
    // Show year-by-year
    for (int year = 1; year <= (int)time; year++) {
        float yearly_amount = principal * pow(1 + rate / 100, year);
        printf("After year %d: $%.2f\\n", year, yearly_amount);
    }
    
    return 0;
}`,
      explanation: [
        'Real-world financial formula',
        'Uses pow() for exponentiation',
        'Demonstrates subtraction for net calculation',
        'Loop shows progression over time',
        'Division and multiplication in rate calculation'
      ],
      output: `=== Compound Interest Calculator ===

Principal amount ($): 1000
Rate of interest (% per year): 5
Time (years): 3

--- Results ---
Principal:        $1000.00
Interest earned:  $157.63
Total amount:     $1157.63

Breakdown:
After year 1: $1050.00
After year 2: $1102.50
After year 3: $1157.63`
    },

    {
      example: 'Example 4: Even/Odd Detector and Number Analysis',
      code: `#include <stdio.h>

int main() {
    printf("=== Number Analysis ===\\n\\n");
    
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);
    
    printf("\\n--- Analysis ---\\n");
    
    // Even or odd using modulo
    printf("Number: %d\\n", num);
    if (num % 2 == 0) {
        printf("Status: EVEN\\n");
    } else {
        printf("Status: ODD\\n");
    }
    
    // Divisibility check
    printf("\\nDivisibility:\\n");
    if (num % 3 == 0) printf("- Divisible by 3\\n");
    if (num % 5 == 0) printf("- Divisible by 5\\n");
    if (num % 10 == 0) printf("- Divisible by 10\\n");
    
    // Last digit using modulo
    int last_digit = num % 10;
    printf("\\nLast digit: %d\\n", last_digit);
    
    // First digit (divide until < 10)
    int first_digit = num;
    while (first_digit >= 10) {
        first_digit = first_digit / 10;
    }
    printf("First digit: %d\\n", first_digit);
    
    // Sum of digits using modulo and division
    int sum = 0;
    int temp = num;
    while (temp > 0) {
        sum = sum + (temp % 10);
        temp = temp / 10;
    }
    printf("Sum of digits: %d\\n", sum);
    
    return 0;
}`,
      explanation: [
        'Uses modulo % for digit extraction',
        'Even/odd check: n % 2',
        'Last digit: n % 10',
        'Divisibility checking with modulo',
        'Loop + division extracts first digit'
      ],
      output: `=== Number Analysis ===

Enter a number: 12345

--- Analysis ---
Number: 12345
Status: ODD

Divisibility:
- Divisible by 3
- Divisible by 5

Last digit: 5
First digit: 1
Sum of digits: 15`
    }
  ],

  realWorldApplications: `Arithmetic operators are fundamental to every program. Banking systems depend on precise addition and subtraction (representing currency in integers or floats). Game engines use modulo for inventory cycling, health calculations use division and subtraction. Graphics programs use multiplication for scaling and transformations. Physics engines rely on complex arithmetic for collision detection and motion. Scientific applications perform sophisticated calculations. The key insight: it's not just about knowing what + does, but understanding integer vs float division, type promotion, overflow behavior, and edge cases like division by zero. These small details cause production bugs worth millions.`
};
