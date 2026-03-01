// Chapter 2: Relational Operators - Comparison and Validation

export const operatorsChapter2 = {
  id: 'relational_operators',
  title: 'Chapter 2: Relational Operators - Comparison, Validation, and Common Pitfalls',
  info: `Relational operators compare two values and return a Boolean result (1 for true, 0 for false). They're fundamental to decision-making in programs.

CORE OPERATORS:

1. EQUAL TO (==): a == b
   Returns: 1 if equal, 0 if not equal
   Example: 5 == 5 → 1 (true)
   TRAP: Don't confuse with assignment (=)

2. NOT EQUAL TO (!=): a != b
   Returns: 1 if not equal, 0 if equal
   Example: 5 != 3 → 1 (true)
   Opposite of ==

3. LESS THAN (<): a < b
   Returns: 1 if a strictly less than b
   Example: 5 < 10 → 1 (true)
   Excludes equality

4. GREATER THAN (>): a > b
   Returns: 1 if a strictly greater than b
   Example: 5 > 3 → 1 (true)
   Excludes equality

5. LESS THAN OR EQUAL (<=): a <= b
   Returns: 1 if a less than or equal to b
   Example: 5 <= 5 → 1 (true)
   Includes boundary

6. GREATER THAN OR EQUAL (>=): a >= b
   Returns: 1 if a greater than or equal to b
   Example: 5 >= 3 → 1 (true)
   Includes boundary

CRITICAL CONCEPTS:

Result Type:
- Relational operators always return int (0 or 1)
- Can be used in arithmetic: x = (a < b) + 1
- 1 represents true, 0 represents false

Common Mistake: Assignment vs Comparison:
- if (x = 5) → WRONG! Assigns 5 to x, returns 5 (true)
- if (x == 5) → RIGHT! Compares x with 5

Floating Point Comparison Problem:
- NEVER use == for floats
- 0.1 + 0.2 == 0.3 → FALSE (precision issues!)
- Use epsilon: abs(a - b) < 0.0001
- Rounding errors accumulate in calculations

Chaining Comparisons (C doesn't support naturally):
- Python: 0 < x < 10 (works)
- C: 0 < x < 10 evaluates wrong!
- Must use logical operators: (0 < x) && (x < 10)

Type Promotion in Comparison:
- char compared to int: char promoted to int
- int compared to float: int promoted to float
- Affects result if signs differ or ranges vary`,

  useCases: [
    { case: 'Input Validation', example: 'Check if age is 18+, score is in range [0,100]' },
    { case: 'Grading System', example: 'Route to appropriate grade based on marks' },
    { case: 'Access Control', example: 'Check if user age meets requirement' },
    { case: 'Game Logic', example: 'Health > 0 to continue, score >= highscore' },
    { case: 'Data Bounds', example: 'Ensure values fit in valid ranges' },
    { case: 'Conditional Processing', example: 'Take different paths based on comparisons' }
  ],

  features: [
    { feature: 'Equality (==, !=)', example: 'Check exact match or difference' },
    { feature: 'Ordering (<, >, <=, >=)', example: 'Compare relative magnitude' },
    { feature: 'Boolean Result', example: 'All return 0 or 1' },
    { feature: 'Type Promotion', example: 'Auto-converts for comparison' },
    { feature: 'Chaining Logic', example: 'Combine with && or || for ranges' },
    { feature: 'Range Checking', example: 'Validate values fall within bounds' }
  ],

  tricks: [
    {
      trick: 'Never use == to compare floating-point numbers',
      description: 'Precision errors make direct comparison fail',
      example: `#include <stdio.h>
#include <math.h>

int main() {
    // TRAP 1: Direct float comparison fails
    float a = 0.1 + 0.2;  // Should be 0.3
    if (a == 0.3) {
        printf("Equal\\n");  // DON'T EXPECT THIS!
    } else {
        printf("Not equal (precision error)\\n");  // This runs!
    }
    printf("a = %.20f\\n", a);  // Shows: 0.30000001192092895508
    
    // SOLUTION 1: Use epsilon comparison
    float epsilon = 1e-6;
    if (fabs(a - 0.3) < epsilon) {
        printf("Close enough!\\n");  // This works
    }
    
    // SOLUTION 2: Use fabs for absolute difference
    float x = 1.0, y = 1.0000001;
    if (fabs(x - y) < epsilon) {
        printf("Essentially equal\\n");
    }
    
    // Real example: Physics simulation
    float velocity = 10.0 / 3.0;  // Not exact: 3.333...
    float target = 10.0 / 3.0;
    
    // WRONG:
    // if (velocity == target) ...
    
    // RIGHT:
    if (fabs(velocity - target) < 1e-9) {
        printf("Reached target velocity\\n");
    }
    
    return 0;
}`
    },

    {
      trick: 'Don\'t use == to chain comparisons - use logical operators',
      description: 'C doesn\'t support natural chaining',
      example: `// WRONG: Python style chaining
int x = 5;
if (0 < x < 10) {  // This is WRONG in C!
    printf("In range\\n");
}
// This evaluates as: (0 < x) → 1, then (1 < 10) → 1 (always true!)

// RIGHT: Use logical operators
if (x > 0 && x < 10) {
    printf("In range\\n");
}

// Examples:
int age = 21;
int min_age = 18, max_age = 65;

// WRONG (always true for positive):
// if (min_age < age < max_age) { ... }

// RIGHT:
if (age >= min_age && age <= max_age) {
    printf("Valid working age\\n");
}

// Grade validation
int score = 85;
if (score >= 0 && score <= 100) {
    printf("Valid score\\n");
} else {
    printf("Invalid: outside 0-100\\n");
}`
    },

    {
      trick: 'Remember: == is comparison, = is assignment',
      description: 'Most common beginner error in conditionals',
      example: `// TRAP: Assignment in condition
int x = 0;
if (x = 5) {  // WRONG! Assigns 5 to x
    printf("x is %d\\n", x);  // x is now 5, and condition is true!
}

// RIGHT: Comparison
if (x == 5) {
    printf("x equals 5\\n");
}

// Why = in condition is dangerous:
// 1. It changes the variable (side effect)
// 2. Assignment returns the assigned value
// 3. Any non-zero value is true
// 4. Hard to debug

// Real trap in loops:
while (c = getchar()) {  // This is legal but confusing!
    // Assigns character to c, continues if non-zero
}

// Better to separate:
while ((c = getchar()) != EOF) {
    // Clear intent: get char AND check it's not EOF
}`
    },

    {
      trick: 'Use relational operators to find min/max without if-else',
      description: 'Clever technique for conditional assignment',
      example: `int a = 15, b = 28;

// Traditional: find max
int max = (a > b) ? a : b;  // Covered in ternary chapter

// But you can also do:
int is_greater = (a > b);  // Returns 1 or 0
// Then use in expressions...

// In loop: track maximum
int max_val = array[0];
for (int i = 1; i < n; i++) {
    max_val = max_val > array[i] ? max_val : array[i];
}

// Or simpler (will cover ternary):
// This comparison chain is useful for bounds checking:
int valid = (score >= 0) * (score <= 100);  // 1 if valid
`
    },

    {
      trick: 'Type promotion affects comparison results',
      description: 'Unexpected results from mixed types',
      example: `// Type promotion in comparisons
char c = 'A';  // ASCII 65
int num = 65;

if (c == num) {
    printf("Equal (char promoted to int)\\n");  // Runs
}

// Negative number with unsigned:
int x = -5;
unsigned int y = 10;

if (x < y) {
    printf("True\\n");  // x promoted to unsigned = very large positive
    // Actually: (unsigned)-5 = 4294967291 (on 32-bit)
    // So: 4294967291 < 10 is FALSE
}

// Real problem:
unsigned char data = 250;
int check = data > 200;
if (check) {
    printf("Data is large\\n");  // Works OK here
}

// But mixing signed/unsigned in calculations:
int balance = -100;
unsigned int debit = 200;
// if (balance < debit) { ... }  // Unexpected due to promotion`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Grading System - Marks to Grade',
      code: `#include <stdio.h>

int main() {
    printf("=== Grading System ===\\n\\n");
    
    int marks;
    printf("Enter marks (0-100): ");
    scanf("%d", &marks);
    
    // Validate input
    if (marks < 0 || marks > 100) {
        printf("Invalid marks! Must be 0-100\\n");
        return 1;
    }
    
    printf("\\n--- Result ---\\n");
    printf("Marks: %d\\n", marks);
    
    // Determine grade using relational operators
    char grade;
    if (marks >= 90) {
        grade = 'A';
    } else if (marks >= 80) {
        grade = 'B';
    } else if (marks >= 70) {
        grade = 'C';
    } else if (marks >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }
    
    printf("Grade: %c\\n", grade);
    
    // Status
    if (marks >= 40) {
        printf("Status: PASS\\n");
    } else {
        printf("Status: FAIL\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Validates input: marks >= 0 AND marks <= 100',
        'Uses >= for inclusive boundary checks',
        'Chain of comparisons to determine grade',
        'Real-world grading logic',
        'Shows importance of validation'
      ],
      output: `=== Grading System ===

Enter marks (0-100): 85

--- Result ---
Marks: 85
Grade: B
Status: PASS`
    },

    {
      example: 'Example 2: Age Eligibility Checker',
      code: `#include <stdio.h>

int main() {
    printf("=== Age Eligibility Checker ===\\n\\n");
    
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    
    printf("\\n--- Eligibility Status ---\\n");
    printf("Age: %d years\\n\\n", age);
    
    // Various eligibility checks using comparisons
    
    // Check 1: Student discount (< 18)
    if (age < 18) {
        printf("✓ Eligible for student discount\\n");
    }
    
    // Check 2: Can vote (>= 18)
    if (age >= 18) {
        printf("✓ Can vote\\n");
    }
    
    // Check 3: Can drive (>= 16 AND < 18 is minor driver)
    if (age >= 16 && age < 18) {
        printf("✓ Can drive with restrictions\\n");
    }
    
    // Check 4: Can drive without restrictions (>= 18)
    if (age >= 18) {
        printf("✓ Can drive without restrictions\\n");
    }
    
    // Check 5: Can buy alcohol (>= 21 in some countries)
    if (age >= 21) {
        printf("✓ Can legally purchase alcohol\\n");
    } else {
        printf("✗ Cannot legally purchase alcohol\\n");
    }
    
    // Check 6: Senior citizen (>= 60)
    if (age >= 60) {
        printf("✓ Eligible for senior citizen benefits\\n");
    }
    
    // Check 7: Retirement age (>= 65 in most countries)
    if (age >= 65) {
        printf("✓ Retirement eligible\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Multiple boundary checks using >=, <, >',
        'AND conditions for range validation',
        'Real-world eligibility rules',
        'Shows logical progression through checks',
        'Clear use of comparison operators'
      ],
      output: `=== Age Eligibility Checker ===

Enter your age: 22

--- Eligibility Status ---
Age: 22 years

✓ Can vote
✓ Can drive without restrictions
✓ Can legally purchase alcohol`
    },

    {
      example: 'Example 3: Temperature Range Validation',
      code: `#include <stdio.h>

int main() {
    printf("=== Temperature Validator ===\\n\\n");
    
    float temp;
    printf("Enter temperature (°C): ");
    scanf("%f", &temp);
    
    printf("\\n--- Analysis ---\\n");
    printf("Temperature: %.2f°C\\n", temp);
    
    // Category based on comparison
    if (temp < 0) {
        printf("Category: FREEZING\\n");
        printf("Status: Danger - freezing cold\\n");
    } else if (temp >= 0 && temp < 15) {
        printf("Category: COLD\\n");
        printf("Status: Wear winter clothes\\n");
    } else if (temp >= 15 && temp < 25) {
        printf("Category: MILD\\n");
        printf("Status: Comfortable outdoor temperature\\n");
    } else if (temp >= 25 && temp < 35) {
        printf("Category: WARM\\n");
        printf("Status: Sunny day, drink water\\n");
    } else if (temp >= 35 && temp < 45) {
        printf("Category: HOT\\n");
        printf("Status: Extreme heat, stay hydrated\\n");
    } else {
        printf("Category: EXTREME HEAT\\n");
        printf("Status: Danger zone, avoid outdoors\\n");
    }
    
    // Safety checks
    printf("\\n--- Safety Alert ---\\n");
    
    int water_danger = (temp > 50.0);
    int freezing_danger = (temp < -30.0);
    
    if (water_danger) {
        printf("⚠ WARNING: Extremely hot water hazard!\\n");
    }
    if (freezing_danger) {
        printf("⚠ WARNING: Extreme cold hazard!\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Uses >= and < for inclusive boundaries',
        'Range checking with multiple AND conditions',
        'Comparison uses for safety determination',
        'Real-world temperature categorization',
        'Shows practical validation logic'
      ],
      output: `=== Temperature Validator ===

Enter temperature (°C): 28

--- Analysis ---
Temperature: 28.00°C
Category: WARM
Status: Sunny day, drink water

--- Safety Alert ---`
    },

    {
      example: 'Example 4: Score Ranking System',
      code: `#include <stdio.h>

int main() {
    printf("=== Score Ranking System ===\\n");
    printf("(Demonstrates multiple comparisons)\\n\\n");
    
    int score;
    printf("Enter score: ");
    scanf("%d", &score);
    
    printf("\\n");
    
    // Rank determination
    int rank;
    if (score >= 1000) {
        rank = 1;  // Legend
    } else if (score >= 500) {
        rank = 2;  // Master
    } else if (score >= 250) {
        rank = 3;  // Expert
    } else if (score >= 100) {
        rank = 4;  // Intermediate
    } else if (score >= 0) {
        rank = 5;  // Beginner
    } else {
        printf("Invalid score!\\n");
        return 1;
    }
    
    // Display rank with details
    printf("Score: %d\\n", score);
    printf("Rank: %d\\n", rank);
    
    switch(rank) {
        case 1:
            printf("Title: LEGEND\\n");
            break;
        case 2:
            printf("Title: MASTER\\n");
            break;
        case 3:
            printf("Title: EXPERT\\n");
            break;
        case 4:
            printf("Title: INTERMEDIATE\\n");
            break;
        case 5:
            printf("Title: BEGINNER\\n");
            break;
    }
    
    // Progress to next rank
    int thresholds[] = {0, 100, 250, 500, 1000};
    for (int i = 0; i < 5; i++) {
        if (score >= thresholds[i] && (i == 4 || score < thresholds[i+1])) {
            printf("\\n--- Progress ---\\n");
            if (i < 4) {
                printf("Points to next rank: %d\\n", thresholds[i+1] - score);
            } else {
                printf("Maximum rank achieved!\\n");
            }
            break;
        }
    }
    
    return 0;
}`,
      explanation: [
        'Chain of >= comparisons for ranking',
        'Boundary checking with intervals',
        'Invalid input checking with else',
        'Real-world gamification system',
        'Shows progression tracking'
      ],
      output: `=== Score Ranking System ===
(Demonstrates multiple comparisons)

Enter score: 375

Score: 375
Title: EXPERT

--- Progress ---
Points to next rank: 125`
    }
  ],

  realWorldApplications: `Every program makes decisions based on comparisons. E-commerce sites check if user age >= 18 for age-restricted products. Banking systems compare account balance > withdrawal amount. Game engines check if player health <= 0 to end game. Phone apps validate if coordinates are within screen bounds. Machine learning models compare predictions >= threshold for classification. The critical insight is understanding not just the operator, but the edge cases: floating-point precision (never ==), type promotion effects, and the importance of comprehensive validation to catch invalid inputs early before they cause cascading failures downstream.`
};
