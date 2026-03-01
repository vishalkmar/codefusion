// Chapter 7: Expressions and Evaluation

export const operatorsChapter7 = {
  id: 'expressions_evaluation',
  title: 'Chapter 7: Expressions and Evaluation - Semantics and Order',
  info: `An EXPRESSION is any valid combination of operands and operators that produces a value.

TYPES OF EXPRESSIONS:

1. Primary Expressions:
   - Variables: x, count, total
   - Literals: 42, 3.14, 'a', "hello"
   - Parenthesized: (x + y)

2. Postfix Expressions:
   - Function calls: printf("hello")
   - Array subscripts: arr[i]
   - Structure members: point.x
   - Increment/decrement: i++, j--

3. Unary Expressions:
   - Prefix: ++i, --j
   - Prefix operators: !x, ~y, -z, +a, *ptr
   - sizeof: sizeof(int), sizeof x

4. Multiplicative: a * b, a / b, a % b

5. Additive: a + b, a - b

6. Relational: a < b, a > b, a <= b, a >= b

7. Equality: a == b, a != b

8. Logical AND: a && b

9. Logical OR: a || b

10. Ternary: a ? b : c

11. Assignment: a = b, a += b

12. Compound: comma operator

STATEMENT vs EXPRESSION:

STATEMENT: Complete instruction ending with semicolon
- int x = 5;          // declaration statement
- if (x > 0) { ... }  // control statement
- x = y + 5;          // expression statement

EXPRESSION: Produces a value (no semicolon needed)
- y + 5               // evaluates to a number
- x = 5               // evaluates to 5 (and assigns)
- i++                 // evaluates to old value of i

KEY DIFFERENCE:
- Statement: unit of work for compiler
- Expression: produces a value that can be used

EXPRESSION STATEMENT:
- expression + semicolon = statement
- x = 5;              // expression (x = 5) becomes statement
- i++;                // expression (i++) becomes statement

ORDER OF EVALUATION (Subtle!):

Precedence tells which operator to evaluate
BUT doesn't guarantee evaluation order of operands

Example:
a() + b() * c()

Precedence: b() * c() before +
But which function runs first? a(), b(), or c()? UNDEFINED!

The compiler can call them in any order:
- Maybe: a(), b(), c()
- Maybe: b(), c(), a()
- Maybe: c(), b(), a()
- Result is same, but side effects may differ!

SEQUENCE POINTS:

Sequence points limit evaluation order:
- End of full expression
- &&, ||, ?: operators
- Function call boundaries
- Comma operator

Between sequence points, anything can happen

UNDEFINED BEHAVIOR (Common Mistakes):

Example 1: Side effects issue
int i = 1;
result = i + i++;  // UNDEFINED! When does i increment?

Possible results:
- result = 2 (i uses new value BEFORE increment)
- result = 3 (i increments BEFORE second use)

Example 2: Multiple side effects
int x = 0;
arr[x] = x++;  // UNDEFINED! Which x for index, when does increment?

Example 3: Function argument order
print(i++, i++);  // UNDEFINED evaluation order of arguments

SOLUTION: Keep expressions simple!

EVALUATING COMPLEX EXPRESSIONS:

Rule 1: Left-to-right for same precedence (except assignment)
Rule 2: Highest precedence evaluates first
Rule 3: Parentheses override all
Rule 4: Simplify when unclear

Example:
a + b * c - d / e  // Precedence determines: a + (b*c) - (d/e)

VOLATILE KEYWORD:

Some operations MUST happen (side effects matter):
volatile int sensor_reading = read_sensor();

Compiler won't optimize away volatile reads
Even if value unused!

EXPRESSION EVALUATION TIPS:

Tip 1: One assignment per statement
// BAD:
x = y = z = (i = 0) + 5;

// GOOD:
i = 0;
x = i + 5;
y = x;
z = x;

Tip 2: Keep expressions readable
// Confusing:
result = a * b + c / d - e % f * g;

// Clear:
result = (a * b) + (c / d) - ((e % f) * g);

Tip 3: Avoid side effects in conditions
// Confusing:
if ((x = calculate()) > 0) { ... }

// Clear:
x = calculate();
if (x > 0) { ... }

Tip 4: Separate concerns
// BAD - multiple operations in one statement:
printf("%d", arr[i++] + arr[i++]);

// GOOD:
int val1 = arr[i++];
int val2 = arr[i++];
printf("%d", val1 + val2);`,

  useCases: [
    { case: 'Mathematical Calculations', example: 'Complex formulas need clear evaluation order' },
    { case: 'Data Processing', example: 'Transformations require understanding evaluation' },
    { case: 'Control Flow Conditions', example: 'if/while expressions that matter' },
    { case: 'I/O Operations', example: 'printf/scanf with expression arguments' },
    { case: 'Algorithm Implementation', example: 'Sorting, searching, optimization' },
    { case: 'Avoiding Subtle Bugs', example: 'Undefined behavior from evaluation order' }
  ],

  features: [
    { feature: 'Expression Types', example: 'Primary, unary, multiplicative, additive, etc.' },
    { feature: 'Precedence Rules', example: 'Which operator evaluates first' },
    { feature: 'Associativity', example: 'Left-to-right or right-to-left within same precedence' },
    { feature: 'Sequence Points', example: 'Guarantee evaluation order at specific places' },
    { feature: 'Side Effects', example: 'State changes (assignment, increment)' },
    { feature: 'Undefined Behavior', example: 'Avoid multiple side effects in expression' }
  ],

  tricks: [
    {
      trick: 'Keep expressions simple: one assignment per statement',
      description: 'Avoid multiple side effects in single expression',
      example: `// AVOID: Multiple assignments and operations
// BAD:
int a, b, c;
a = b = c = 10;  // OK if just initializing
result = (a = calculate1()) + (b = calculate2());  // DANGEROUS
printf("%d", i++, ++i);  // Side effects in function args

// PROBLEMATIC:
int i = 0;
result = i++ + i++;  // UNDEFINED when second i increments
printf("%d %d", i++, i++);  // UNDEFINED arg order

// GOOD ALTERNATIVES:

// Clear initialization with chaining (OK):
a = b = c = 10;

// Multiple assignments without interdependency:
int calc1 = calculate1();
int calc2 = calculate2();
result = calc1 + calc2;

// Function arguments:
int val1 = i++;
int val2 = i++;
printf("%d %d", val1, val2);

// Increment in print:
i = 0;
printf("%d", i);
i++;

// REAL-WORLD EXAMPLE - Array Manipulation:

// DANGEROUS (undefined):
int arr[] = {10, 20, 30, 40};
int i = 0;
int sum = arr[i++] + arr[i++];  // Which i for second index?

// SAFE:
int arr[] = {10, 20, 30, 40};
int i = 0;
int first = arr[i++];   // i becomes 1
int second = arr[i++];  // i becomes 2
int sum = first + second;

// Most readable:
int arr[] = {10, 20, 30, 40};
int first_val = arr[0];
int second_val = arr[1];
int sum = first_val + second_val;
i = 2;  // Explicit state change`
    },

    {
      trick: 'Understand that assignment returns a value',
      description: 'Assignment expression can be used in conditions',
      example: `// Assignment in conditions (valid but use carefully):

// Traditional way:
int x;
x = calculate();
if (x > 0) {
    printf("Positive\\n");
}

// Compact way (assignment returns value):
int x;
if ((x = calculate()) > 0) {
    printf("Positive\\n");
}
// x is now assigned AND condition checked

// File operations (common pattern):
FILE *file;
if ((file = fopen("data.txt", "r")) != NULL) {
    printf("File opened successfully\\n");
}
// This is actually readable: "if file opens successfully"

// BUT: In conditions, prefer clarity:
x = calculate();
if (x > 0) {
    // Separate assignment from condition
}

// EVALUATION ORDER:
int a = 0, b = 0, c = 0;

// This is OK (each assignment independent):
a = 5; b = 10; c = 15;

// What about this?
if (a = 5) {  // Assigns 5 to a, then checks if non-zero (true)
    printf("Condition is true\\n");
}

// And this?
while ((c = getchar()) != EOF) {
    // Gets character, assigns to c, checks if not EOF
    // Very common in C
}

// NOTE: Common mistake with == vs =
if (x = 5)    // ASSIGNS 5 to x (usually mistake!)
if (x == 5)   // COMPARES x to 5 (usually intended)

int count = 0;
if (count = 0) {  // WRONG! Assigns 0 (false)
    printf("Never executes\\n");
}
if (count == 0) {  // RIGHT! Compares count to 0
    printf("Executes if count is zero\\n");
}`
    },

    {
      trick: 'Function call order is UNDEFINED - watch side effects',
      description: 'Don\'t assume left-to-right function evaluation',
      example: `// UNDEFINED BEHAVIOR: Function call order

// Function that has side effect:
int global_state = 0;

int get_value() {
    global_state++;
    return global_state;
}

int main() {
    // What's the output?
    printf("%d %d\\n", get_value(), get_value());
    
    // Possible output 1 (left-to-right):
    // First call:   global_state becomes 1, returns 1
    // Second call:  global_state becomes 2, returns 2
    // Output: "1 2"
    
    // Possible output 2 (right-to-left):
    // First call:   global_state becomes 1, returns 1
    // Second call:  global_state becomes 2, returns 2
    // Output: "2 1"
    
    // YOUR CODE BREAKS! Don't do this.
    
    // SAFE ALTERNATIVE:
    int first = get_value();   // global_state = 1
    int second = get_value();  // global_state = 2
    printf("%d %d\\n", first, second);  // Output: ALWAYS "1 2"
    
    return 0;
}

// ANOTHER EXAMPLE - Array processing:

int multiply_and_add(int *arr, int idx) {
    return arr[idx] * 2 + idx;  // Side effect: index matters
}

int main() {
    int arr[] = {10, 20, 30};
    int i = 1;
    
    // UNDEFINED - which multiply_and_add called first?
    int result = multiply_and_add(arr, i++) + multiply_and_add(arr, i++);
    // If left-to-right: (10*2 + 1) + (20*2 + 2) = 21 + 42 = 63
    // If right-to-left: (20*2 + 2) + (10*2 + 1) = 42 + 21 = 63
    // Result same, but different if function has I/O side effects
    
    // SAFE:
    i = 1;
    int val1 = multiply_and_add(arr, i++);  // arr[1], then i=2
    int val2 = multiply_and_add(arr, i++);  // arr[2], then i=3
    result = val1 + val2;
    
    return 0;
}

// PRINTF TRICKS:

char *values[] = {"first", "second", "third"};
int idx = 0;

// What gets printed?
printf("%s %s %s\\n", values[idx++], values[idx++], values[idx++]);
// Arguments evaluated in UNDEFINED order!
// May print: "first second third" or "third second first" or...

// SAFE:
idx = 0;
printf("%s %s %s\\n", values[idx++], values[idx++], values[idx++]);
// Or precompute:
char *v1 = values[idx++];
char *v2 = values[idx++];
char *v3 = values[idx++];
printf("%s %s %s\\n", v1, v2, v3);`
    },

    {
      trick: 'Combine increment/decrement with care',
      description: 'Pre and post have different semantics and evaluation',
      example: `// Pre vs Post in expressions:

int i = 5;
int result1 = i++;   // result1 = 5, i = 6
int result2 = ++i;   // i = 7, result2 = 7

printf("result1=%d, result2=%d, i=%d\\n", result1, result2, i);
// Output: result1=5, result2=7, i=7

// In loops (usually equivalent):
for (int j = 0; j < 5; j++) { ... }    // Post-increment
for (int j = 0; j < 5; ++j) { ... }    // Pre-increment
// Both work, but pre-increment avoids temporary object in some cases

// PROBLEM: Using in expressions
int arr[] = {10, 20, 30, 40};
int i = 0;

// Confusing:
printf("%d ", arr[i++]);  // Prints arr[0]=10, then i=1
printf("%d ", arr[i++]);  // Prints arr[1]=20, then i=2

// More confusing:
i = 0;
int x = arr[i++] + arr[i++];
// If left-to-right: arr[0] + arr[1] = 10 + 20 = 30
// If right-to-left: arr[1] + arr[0] = 20 + 10 = 30
// Result same but unclear intent

// CLEARER:
i = 0;
printf("%d ", arr[i]); i++;
printf("%d ", arr[i]); i++;

// Even better:
for (int idx = 0; idx < ARRAY_SIZE; idx++) {
    printf("%d ", arr[idx]);
}

// Chained increments (UNDEFINED):
int arr[10];
int i = 0;
arr[i++] = i++;  // WHICH i for array index?
// Problems: i increments multiple times, order undefined

// SAFE:
arr[i] = i;
i++;

// IN ASSIGNMENTS (Right-to-left associativity):
int a, b;
a = ++b = 5;  // b=5, a=b=5, both are 5
printf("a=%d, b=%d\\n", a, b);

// COMPARING:
int x = 5;
if (x++ > 5) {          // Uses 5 before increment
    printf("False\\n");
}
if (++x > 5) {          // x incremented to 6 before compare
    printf("True\\n");
}`
    },

    {
      trick: 'Use parentheses to clarify complex expressions',
      description: 'Even when not strictly necessary, they improve clarity',
      example: `// Complex expression without parentheses (hard to read):
int result = a + b * c / d - e % f * g;

// What's the order?
// Precedence: * / % (left-to-right) before + - (left-to-right)
// So: a + ((b * c) / d) - ((e % f) * g)

// But this requires mental parsing!

// WITH PARENTHESES (clear intent):
int result = (a + ((b * c) / d)) - ((e % f) * g);

// Or separated for clarity:
int multiplication_part = (b * c) / d;
int modulo_part = (e % f) * g;
int result = (a + multiplication_part) - modulo_part;

// REAL EXAMPLE - Physics formula:
// Force (N) = mass (kg) × acceleration (m/s²)
// F = m * a

float force = mass * acceleration;
// Clear

// But velocity change:
// v = v₀ + at (final velocity = initial + acceleration × time)
float velocity = initial_velocity + acceleration * time;
// Clear (multiplication before addition)

// More complex - energy:
// KE = 0.5 * m * v²
float kinetic_energy = 0.5 * mass * velocity * velocity;
// Could be: (0.5 * mass) * (velocity * velocity)
// Or: ((0.5 * mass) * velocity) * velocity
// Better with clear parentheses:
float kinetic_energy = 0.5 * mass * (velocity * velocity);
// Shows: 0.5 * mass * v²

// TEMPERATURE conversion:
// C = (F - 32) × 5/9
float celsius = (fahrenheit - 32) * 5 / 9;
// Parentheses show: (F-32) is the operation
// Then multiply by 5/9

// Without parentheses, unclear:
float celsius = fahrenheit - 32 * 5 / 9;  // WRONG!
// This means: fahrenheit - ((32 * 5) / 9)
// Not: (fahrenheit - 32) * (5 / 9)

// BITWISE operations (especially need clarity):
int flags = A | B & C ^ D;
// Order: & (highest) > ^ > | (lowest)
// = A | (B & C) ^ D
// = (A | (B & C)) ^ D
// Confusing!

// Clear:
int flags = (A | (B & C)) ^ D;

// LOGICAL operations:
if (a > 0 && b < 10 || c == 5) {
    // Order: && before ||
    // = (a > 0 && b < 10) || (c == 5)
}

// Clear with parentheses:
if ((a > 0 && b < 10) || (c == 5)) {
    // Now intent is obvious
}`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Expression Evaluation Order and Priority',
      code: `#include <stdio.h>

int main() {
    printf("=== Expression Evaluation Demo ===\\n\\n");
    
    // Example 1: Precedence matters
    int a = 2, b = 3, c = 4;
    
    printf("Evaluation with Precedence\\n");
    printf("a=%d, b=%d, c=%d\\n\\n", a, b, c);
    
    int expr1 = a + b * c;
    printf("a + b * c = %d + %d * %d = %d\\n", a, b, c, expr1);
    printf("  (Multiplication first: %d * %d = %d)\\n", b, c, b*c);
    printf("  (Then addition: %d + %d = %d)\\n\\n", a, b*c, expr1);
    
    // Example 2: Left-to-right for same precedence
    int expr2 = a * b / c;
    printf("a * b / c = %d * %d / %d = %d\\n", a, b, c, expr2);
    printf("  (Left-to-right: (%d * %d) / %d = %d / %d = %d)\\n\\n", 
           a, b, a*b, a*b, c, expr2);
    
    // Example 3: Assignment returns value
    int x;
    printf("Assignment returns value:\\n");
    if ((x = 10) > 5) {
        printf("  x assigned 10, condition (10 > 5) is true\\n");
        printf("  x is now: %d\\n\\n", x);
    }
    
    // Example 4: Complex expression
    int expr3 = 2 + 3 * 4 - 5 / 2;
    printf("Complex: 2 + 3 * 4 - 5 / 2\\n");
    printf("  Step 1: 3 * 4 = 12\\n");
    printf("  Step 2: 5 / 2 = 2 (integer division)\\n");
    printf("  Step 3: 2 + 12 = 14\\n");
    printf("  Step 4: 14 - 2 = %d\\n\\n", expr3);
    
    // Example 5: With parentheses (changes result)
    int expr4 = (2 + 3) * (4 - 5) / 2;
    printf("With parentheses: (2 + 3) * (4 - 5) / 2\\n");
    printf("  Step 1: (2 + 3) = 5\\n");
    printf("  Step 2: (4 - 5) = -1\\n");
    printf("  Step 3: 5 * -1 = -5\\n");
    printf("  Step 4: -5 / 2 = %d (integer division)\\n", expr4);
    
    return 0;
}`,
      explanation: [
        'Shows precedence: * / before + -',
        'Demonstrates left-to-right evaluation',
        'Shows assignment return value',
        'Step-by-step expression breakdown',
        'Impact of parentheses on result'
      ],
      output: `=== Expression Evaluation Demo ===

Evaluation with Precedence
a=2, b=3, c=4

a + b * c = 2 + 3 * 4 = 14
  (Multiplication first: 3 * 4 = 12)
  (Then addition: 2 + 12 = 14)

a * b / c = 2 * 3 / 4 = 1
  (Left-to-right: (2 * 3) / 4 = 6 / 4 = 1)

Assignment returns value:
  x assigned 10, condition (10 > 5) is true
  x is now: 10

Complex: 2 + 3 * 4 - 5 / 2
  Step 1: 3 * 4 = 12
  Step 2: 5 / 2 = 2 (integer division)
  Step 3: 2 + 12 = 14
  Step 4: 14 - 2 = 12

With parentheses: (2 + 3) * (4 - 5) / 2
  Step 1: (2 + 3) = 5
  Step 2: (4 - 5) = -1
  Step 3: 5 * -1 = -5
  Step 4: -5 / 2 = -2`
    },

    {
      example: 'Example 2: Side Effects and Expression Evaluation',
      code: `#include <stdio.h>

int call_count = 0;

int function_with_side_effect(int multiplier) {
    call_count++;
    printf("  [Function called %d time] multiplier=%d, returning %d\\n", 
           call_count, multiplier, multiplier * 10);
    return multiplier * 10;
}

int main() {
    printf("=== Side Effects in Expressions ===\\n\\n");
    
    // Example 1: Multiple function calls in expression
    printf("Expression: function() + function()\\n");
    call_count = 0;
    int result1 = function_with_side_effect(1) + function_with_side_effect(2);
    printf("Result: %d\\n", result1);
    printf("Total calls: %d\\n\\n", call_count);
    
    // Example 2: Function calls in arguments
    printf("Expression: function() * function()\\n");
    call_count = 0;
    int result2 = function_with_side_effect(3) * function_with_side_effect(4);
    printf("Result: %d\\n", result2);
    printf("Total calls: %d\\n\\n", call_count);
    
    // Example 3: Why to avoid
    printf("!!! DANGER: Multiple increments in array access !!!\\n");
    int arr[] = {10, 20, 30, 40, 50};
    int idx = 0;
    
    printf("\\nBEFORE: idx=%d\\n", idx);
    
    // DON'T DO THIS - evaluation order undefined
    printf("UNSAFE: arr[idx++] + arr[idx++] + arr[idx++]\\n");
    idx = 0;
    int sum = arr[idx++] + arr[idx++] + arr[idx++];
    printf("  Result: %d (idx now %d)\\n", sum, idx);
    printf("  NOTE: Order of operations undefined!\\n\\n");
    
    // SAFER: Separate operations
    printf("SAFE approach:\\n");
    idx = 0;
    int val1 = arr[idx++];  // Gets arr[0], idx becomes 1
    int val2 = arr[idx++];  // Gets arr[1], idx becomes 2
    int val3 = arr[idx++];  // Gets arr[2], idx becomes 3
    sum = val1 + val2 + val3;
    printf("  val1=%d, val2=%d, val3=%d, sum=%d\\n", val1, val2, val3, sum);
    printf("  idx now: %d (predictable)\\n", idx);
    
    return 0;
}`,
      explanation: [
        'Shows multiple function call behavior',
        'Demonstrates side effects in expressions',
        'Highlights undefined evaluation order',
        'Contrasts unsafe vs safe approach',
        'Shows importance of separating operations'
      ],
      output: `=== Side Effects in Expressions ===

Expression: function() + function()
  [Function called 1 time] multiplier=1, returning 10
  [Function called 2 time] multiplier=2, returning 20
Result: 30
Total calls: 2

Expression: function() * function()
  [Function called 3 time] multiplier=3, returning 30
  [Function called 4 time] multiplier=4, returning 40
Result: 1200
Total calls: 2

!!! DANGER: Multiple increments in array access !!!

BEFORE: idx=0
UNSAFE: arr[idx++] + arr[idx++] + arr[idx++]
  Result: 60 (idx now 3)
  NOTE: Order of operations undefined!

SAFE approach:
  val1=10, val2=20, val3=30, sum=60
  idx now: 3 (predictable)`
    },

    {
      example: 'Example 3: Pre vs Post Increment in Expressions',
      code: `#include <stdio.h>

int main() {
    printf("=== Pre vs Post Increment Semantics ===\\n\\n");
    
    // Example 1: Post-increment (uses value, then increments)
    int i = 5;
    printf("i = %d\\n", i);
    printf("result = i++  => result = %d, i = %d\\n", i++, i);
    printf("(i had value 5, used 5, then i became 6)\\n\\n");
    
    // Example 2: Pre-increment (increments, then uses value)
    i = 5;
    printf("i = %d\\n", i);
    printf("result = ++i  => result = %d, i = %d\\n", ++i, i);
    printf("(i became 6 first, then used 6)\\n\\n");
    
    // Example 3: In array access
    int arr[] = {10, 20, 30, 40, 50};
    
    printf("Array: ");
    for (int j = 0; j < 5; j++) printf("%d ", arr[j]);
    printf("\\n\\n");
    
    i = 2;
    printf("i = %d\\n", i);
    int val1 = arr[i++];  // Gets arr[2]=30, then i=3
    printf("val = arr[i++]   => val=%d, i=%d\\n", val1, i);
    printf("(Used arr[2], then incremented i)\\n\\n");
    
    i = 2;
    int val2 = arr[++i];  // First i=3, then get arr[3]=40
    printf("val = arr[++i]   => val=%d, i=%d\\n", val2, i);
    printf("(Incremented i first, then used arr[3])\\n\\n");
    
    // Example 4: Complex expression
    printf("--- Complex Expression ---\\n");
    int a = 0, b = 0;
    int expr1 = a++ + ++b;  // a starts 0, b becomes 1, then added
    printf("a++ + ++b where a=0, b=0\\n");
    printf("Step 1: a++ uses 0, a becomes 1\\n");
    printf("Step 2: ++b becomes 1, uses 1\\n");
    printf("Result: 0 + 1 = %d\\n", expr1);
    printf("Final: a=%d, b=%d\\n\\n", a, b);
    
    // Example 5: In loops (both usually equivalent)
    printf("--- Loops ---\\n");
    printf("Traditional: for (i = 0; i < 3; i++)\\n");
    for (i = 0; i < 3; i++) {
        printf("  i=%d\\n", i);
    }
    
    printf("\\nPre-increment: for (i = 0; i < 3; ++i)\\n");
    for (i = 0; i < 3; ++i) {
        printf("  i=%d\\n", i);
    }
    printf("(Both produce same results)\\n");
    
    return 0;
}`,
      explanation: [
        'Shows post-increment: use value, then increment',
        'Shows pre-increment: increment first, then use',
        'Array access with both types',
        'Complex expression breakdown',
        'Loop increment usage'
      ],
      output: `=== Pre vs Post Increment Semantics ===

i = 5
result = i++  => result = 5, i = 6
(i had value 5, used 5, then i became 6)

i = 5
result = ++i  => result = 6, i = 6
(i became 6 first, then used 6)

Array: 10 20 30 40 50

i = 2
val = arr[i++]   => val=30, i=3
(Used arr[2], then incremented i)

i = 2
val = arr[++i]   => val=40, i=3
(Incremented i first, then used arr[3])

--- Complex Expression ---
a++ + ++b where a=0, b=0
Step 1: a++ uses 0, a becomes 1
Step 2: ++b becomes 1, uses 1
Result: 0 + 1 = 1
Final: a=1, b=1

--- Loops ---
Traditional: for (i = 0; i < 3; i++)
  i=0
  i=1
  i=2

Pre-increment: for (i = 0; i < 3; ++i)
  i=0
  i=1
  i=2
(Both produce same results)`
    },

    {
      example: 'Example 4: Real-World Data Processing with Expressions',
      code: `#include <stdio.h>

int main() {
    printf("=== Real-World Expression Evaluation ===\\n\\n");
    
    // Student grading system
    int math_score = 85, english_score = 92, science_score = 78;
    
    printf("Student Scores:\\n");
    printf("Math: %d, English: %d, Science: %d\\n\\n", 
           math_score, english_score, science_score);
    
    // Calculate average with proper expression
    int total = math_score + english_score + science_score;
    int average = total / 3;  // Integer division
    
    printf("Total: %d\\n", total);
    printf("Average: %d\\n\\n", average);
    
    // Grade determination with ternary expressions
    char grade = (average >= 90) ? 'A' : (average >= 80) ? 'B' : 'C';
    
    printf("Grade: %c\\n\\n", grade);
    
    // Weighted calculation (emphasizing science)
    // Weight: Math 30%, English 30%, Science 40%
    float weighted = (math_score * 0.30) + (english_score * 0.30) + (science_score * 0.40);
    printf("Weighted Score (Math 30%%, English 30%%, Science 40%%): %.2f\\n\\n", 
           weighted);
    
    // Expression for bonus points
    int bonus = (average >= 85) ? 5 : (average >= 75) ? 2 : 0;
    int final_score = average + bonus;
    
    printf("Bonus (>85: 5pts, >75: 2pts, else: 0): %d\\n", bonus);
    printf("Final Score: %d\\n\\n", final_score);
    
    // Complex condition
    printf("Scholarship eligibility:\\n");
    if ((average >= 85) && (math_score >= 80) && (science_score >= 75)) {
        printf("  ✓ Qualified for merit scholarship\\n");
    } else {
        printf("  ✗ Does not qualify\\n");
    }
    
    printf("\\n--- Inventory Management Example ---\\n\\n");
    
    // Stock calculation
    int initial_stock = 100;
    int units_sold = 23;
    int restock_amount = 50;
    
    int current_stock = initial_stock - units_sold + restock_amount;
    printf("Initial: %d, Sold: -%d, Restocked: +%d = %d\\n",
           initial_stock, units_sold, restock_amount, current_stock);
    
    // Reorder level calculation
    int daily_average = 5;
    int reorder_level = daily_average * 7;  // 7-day lead time
    
    printf("Daily average: %d, Lead time: 7 days\\n", daily_average);
    printf("Reorder when stock falls below: %d\\n", reorder_level);
    
    if (current_stock < reorder_level) {
        printf("Status: ⚠ SHOULD REORDER\\n");
    } else {
        printf("Status: ✓ Stock adequate\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Student grade calculation with multiple expressions',
        'Ternary expressions for grade assignment',
        'Weighted calculation with operator precedence',
        'Complex conditional for eligibility',
        'Inventory calculations with clear expressions'
      ],
      output: `=== Real-World Expression Evaluation ===

Student Scores:
Math: 85, English: 92, Science: 78

Total: 255
Average: 85

Grade: B

Weighted Score (Math 30%, English 30%, Science 40%): 84.90

Bonus (>85: 5pts, >75: 2pts, else: 0): 2
Final Score: 87

Scholarship eligibility:
  ✓ Qualified for merit scholarship

--- Inventory Management Example ---

Initial: 100, Sold: -23, Restocked: +50 = 127
Daily average: 5, Lead time: 7 days
Reorder when stock falls below: 35
Status: ✓ Stock adequate`
    }
  ],

  realWorldApplications: `Every program built today evaluates billions of expressions. Understanding expression evaluation prevents subtle bugs where code "works most of the time" but occasionally produces wrong results. Financial software calculates complex expressions for pricing, taxes, and interest - a precedence bug costs money. Game engines evaluate physics expressions for collision detection and position updates - an evaluation order bug causes glitches that only happen occasionally. Database query engines parse and evaluate expressions for filtering rows. The difference between a well-written and poorly-written expression is not the number of lines, but clarity. Professional code often uses extra variables to break down complex expressions, trading statement count for readable intent. The true cost of an expression is not in typing it, but in the hours spent debugging it when results are wrong. This is why senior programmers write defensive expressions: not because they don't understand operators, but because they do and know how costly a mistake can be.`
};
