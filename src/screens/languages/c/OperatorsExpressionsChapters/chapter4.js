// Chapter 4: Assignment Operators and Increment/Decrement Operators

export const operatorsChapter4 = {
  id: 'assignment_increment_operators',
  title: 'Chapter 4: Assignment Operators and Increment/Decrement - Modification and Updates',
  info: `Assignment operators modify variables and return the new value. Increment/decrement operators are shortcuts for common operations. Both have important subtle behaviors.

ASSIGNMENT OPERATORS:

1. SIMPLE ASSIGNMENT (=): a = b
   Assigns b to a, returns new value of a
   Example: x = 5; (x is now 5, expression returns 5)

2. COMPOUND ASSIGNMENTS (modify and assign):
   a += b    →    a = a + b  (add and assign)
   a -= b    →    a = a - b  (subtract and assign)
   a *= b    →    a = a * b  (multiply and assign)
   a /= b    →    a = a / b  (divide and assign)
   a %= b    →    a = a % b  (modulo and assign)

INCREMENT/DECREMENT OPERATORS:

1. PRE-INCREMENT (++a): Increment before using
   Increments a, THEN returns new value
   Example: x = 5; y = ++x;  → x becomes 6, y gets 6

2. POST-INCREMENT (a++): Increment after using
   Returns old value FIRST, THEN increments
   Example: x = 5; y = x++;  → y gets 5, x becomes 6

3. PRE-DECREMENT (--a): Decrement before using
   Decrements a, THEN returns new value
   Example: x = 5; y = --x;  → x becomes 4, y gets 4

4. POST-DECREMENT (a--): Decrement after using
   Returns old value FIRST, THEN decrements
   Example: x = 5; y = x--;  → y gets 5, x becomes 4

CRITICAL DISTINCTION: PRE vs POST

Timing matters only when using the return value:
- In loops: for (int i = 0; i < n; i++)
  Pre vs post doesn't matter for loop control - both increment
  But ++i might be slightly faster (no temporary for old value)

- In expressions: y = ++x vs y = x++
  Different values assigned!

Performance Note:
- Pre-increment (++i) preferred in C++
- In C, usually no difference
- Still good practice to use ++i (signals intent)

Compound Assignment Efficiency:
- a += b is more efficient than a = a + b
- Single operator vs two operations
- Compiler might optimize both the same

Side Effects:
- Increment/decrement have side effects (change variable)
- Be careful: i = ++i + ++i (undefined behavior!)
- Multiple side effects in one expression = dangerous

IMPORTANT NOTES:

Type Promotion in Assignment:
- Assignment doesn't change types automatically
- int x; float f = 3.14; x = f;  → x becomes 3 (truncates)
- Assignment returns assigned value with target type

Increment on Non-Integer:
- Can increment pointers (p++, ++p)
- Pointers move by sizeof(type) bytes
- Cannot increment floats (no ++ for floats)`,

  useCases: [
    { case: 'Loop Counters', example: 'for (int i = 0; i < n; i++)' },
    { case: 'Accumulation', example: 'sum += value for running total' },
    { case: 'Pointer Arithmetic', example: 'ptr++ moves pointer forward' },
    { case: 'Score Updates', example: 'score += points when action occurs' },
    { case: 'Counter Logic', example: 'count++ for frequency tracking' },
    { case: 'Efficient Assignment', example: 'x *= 2 vs x = x * 2' }
  ],

  features: [
    { feature: 'Simple Assignment (=)', example: 'Assign value and return it' },
    { feature: 'Compound Assignments (+=, -=, etc)', example: 'Modify in place' },
    { feature: 'Pre-Increment/Decrement (++a, --a)', example: 'Modify then use' },
    { feature: 'Post-Increment/Decrement (a++, a--)', example: 'Use then modify' },
    { feature: 'Pointer Increment', example: 'Move pointer through memory' },
    { feature: 'Side Effects', example: 'Modify variable during assignment' }
  ],

  tricks: [
    {
      trick: 'Understand pre vs post increment in expressions',
      description: 'Different behavior when return value is used',
      example: `#include <stdio.h>

int main() {
    int x, y;
    
    // PRE-INCREMENT: ++x
    // Increment FIRST, then return new value
    x = 5;
    y = ++x;
    printf("++x: x=%d, y=%d\\n", x, y);    // x=6, y=6
    
    // POST-INCREMENT: x++
    // Return old value FIRST, then increment
    x = 5;
    y = x++;
    printf("x++: x=%d, y=%d\\n", x, y);    // x=6, y=5
    
    // In loops, usually doesn't matter:
    for (int i = 0; i < 3; i++) {
        printf("%d ", i);
    }
    printf("\\n");  // Output: 0 1 2
    
    // But in expressions it matters!
    int a[3] = {10, 20, 30};
    int i = 0;
    int val1 = a[i++];  // Uses index 0, then i becomes 1
    int val2 = a[++i];  // i becomes 2 first, then uses index 2
    
    printf("a[i++] = %d, a[++i] = %d\\n", val1, val2);
    // val1=10 (a[0]), val2=30 (a[2])
    
    return 0;
}`
    },

    {
      trick: 'Avoid multiple side effects in single expression',
      description: 'Mixing assignments and increments = undefined behavior',
      example: `// DANGER ZONE: Undefined behavior

int i = 0;

// DON'T DO THIS:
int x = ++i + ++i;  // Undefined! Order not guaranteed
// Might be: (1) + (2) = 3, or (2) + (1) = 3, or anything!

// DON'T DO THIS:
i = i++;  // Modifies twice, undefined behavior

// DON'T DO THIS:
a[i++] = ++i;  // Multiple increments, undefined order

// Actually dangerous in real code:
// x[i++] = func(++i);  // func sees i as 1, then x[0] assigned

// BETTER: Separate statements
int i = 0;
int incr_i = ++i;
int x = incr_i + incr_i;  // Clear: x = 1 + 1 = 2

// REAL EXAMPLE FROM BUGS:
void process_array(int arr[]) {
    int i = 0;
    while (i < n) {
        // GOOD:
        func(arr[i]);
        i++;
        
        // NOT GOOD:
        func(arr[i++]);  // Works but less clear
        
        // Very bad:
        arr[i++] += arr[++i];  // Dangerous!
    }
}`
    },

    {
      trick: 'Use compound assignments for clarity and efficiency',
      description: 'x += 5 is clearer than x = x + 5',
      example: `// Clarity advantage
int score = 100;

// Old way:
score = score + 50;

// New way (clearer intent):
score += 50;

// Efficiency (usually same, but +=  signals accumulation):
int sum = 0;
for (int i = 0; i < 100; i++) {
    sum += i;  // Standard pattern for accumulation
}

// Compound assignments for all operations:
x += 5;    // Instead of: x = x + 5
x -= 3;    // Instead of: x = x - 3
x *= 2;    // Instead of: x = x * 2
x /= 10;   // Instead of: x = x / 10
x %= 3;    // Instead of: x = x % 3

// Real example: game score update
int health = 100;
health -= damage;  // Clearer than: health = health - damage

int money = 1000;
money += bonus;    // Clearer than: money = money + bonus

int grade_points = 0;
grade_points += (score / 10);  // Obviously accumulating`
    },

    {
      trick: 'Pointer increment moves by sizeof(type)',
      description: 'Critical for pointer arithmetic',
      example: `int arr[5] = {10, 20, 30, 40, 50};
int *ptr = arr;  // Points to arr[0]

ptr++;  // Moves to next int (size 4 bytes assumed)
// Now points to arr[1]

// This works for any pointer type:
char str[] = "Hello";
char *p = str;
p++;  // Moves 1 byte forward (char size)

float data[10];
float *fp = data;
fp++;  // Moves 4 bytes forward (float size)

// Why this matters:
int arr[3] = {100, 200, 300};
int *p = arr;

printf("%d\\n", *p++);     // Prints 100, then p advances
printf("%d\\n", *(p++));   // Same as above
printf("%d\\n", *++p);     // p advances first, prints 300
printf("%d\\n", *(++p));   // Same as above

// Loop through array using pointer:
int *p = arr;
for (int i = 0; i < 3; i++) {
    printf("%d\\n", *p);
    p++;  // Move to next element
}

// Or more idiomatically:
for (int *p = arr; p < arr + 3; p++) {
    printf("%d\\n", *p);
}`
    },

    {
      trick: 'Assignment returns a value - can be chained',
      description: 'Assignments can be chained: a = b = c = 5',
      example: `// Chained assignment:
int a, b, c;
a = b = c = 5;
// Equivalent to:
c = 5;
b = c;  // b gets 5
a = b;  // a gets 5

// All three variables are now 5

// But chaining can be confusing:
int x, y, z;
x = (y = 3) + (z = 4);
// y becomes 3, z becomes 4
// x becomes 3 + 4 = 7

// Usage in loops (less common, can be confusing):
int i;
while ((i = get_next_value()) != -1) {
    process(i);
}
// Gets value and checks if not -1, all in one

// Acceptable in some cases for efficiency:
FILE *file;
if ((file = fopen("data.txt", "r")) != NULL) {
    // Use file
    fclose(file);
}
// Opens file and checks success in one statement`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Accumulation Pattern - Sum and Statistics',
      code: `#include <stdio.h>

int main() {
    printf("=== Accumulation with Compound Assignment ===\\n\\n");
    
    int sum = 0;
    int product = 1;
    int max_val = 0;
    int count = 0;
    
    printf("Enter numbers (0 to stop):\\n");
    
    int num;
    while (1) {
        printf("Number: ");
        scanf("%d", &num);
        
        if (num == 0) break;
        
        sum += num;          // Accumulate sum
        product *= num;      // Accumulate product
        if (num > max_val)   // Track maximum
            max_val = num;
        count++;             // Count entries
    }
    
    printf("\\n--- Results ---\\n");
    printf("Count: %d\\n", count);
    printf("Sum: %d\\n", sum);
    if (count > 0) {
        printf("Average: %.2f\\n", (float)sum / count);
    }
    printf("Product: %d\\n", product);
    printf("Maximum: %d\\n", max_val);
    
    return 0;
}`,
      explanation: [
        'Uses += for accumulation (sum)',
        'Uses *= for running product',
        'Demonstrates standard accumulation pattern',
        'Compound assignment for clarity',
        'Real-world statistics calculation'
      ],
      output: `=== Accumulation with Compound Assignment ===

Enter numbers (0 to stop):
Number: 10
Number: 20
Number: 15
Number: 0

--- Results ---
Count: 3
Sum: 45
Average: 15.00
Product: 3000
Maximum: 20`
    },

    {
      example: 'Example 2: Pre vs Post Increment in Action',
      code: `#include <stdio.h>

int main() {
    printf("=== Pre vs Post Increment ===\\n\\n");
    
    // Example 1: In array access
    printf("Array Access:\\n");
    int arr[5] = {10, 20, 30, 40, 50};
    int i = 0;
    
    printf("arr[i++] = %d, i is now %d\\n", arr[i++], i);
    // Prints arr[0]=10, then i becomes 1
    
    printf("arr[++i] = %d, i is now %d\\n", arr[++i], i);
    // i becomes 2, then prints arr[2]=30
    
    printf("\\n");
    
    // Example 2: Loop counter (pre vs post - both work)
    printf("For Loop (post-increment - standard):\\n");
    for (int j = 0; j < 3; j++) {
        printf("%d ", j);
    }
    printf("\\n");
    
    // Example 3: Using in expressions
    printf("\\nExpression Results:\\n");
    int x = 5;
    int a = ++x;  // x becomes 6, then a gets 6
    printf("++x: x=%d, a=%d\\n", x, a);
    
    x = 5;
    int b = x++;  // b gets 5, then x becomes 6
    printf("x++: x=%d, b=%d\\n", x, b);
    
    // Example 4: Decrement
    printf("\\nDecrement:\\n");
    int y = 5;
    printf("--y: y becomes %d\\n", --y);  // y becomes 4, then printed
    
    y = 5;
    printf("y--: print %d, then y becomes %d\\n", y--, y);
    
    return 0;
}`,
      explanation: [
        'Shows difference between ++i and i++',
        'Demonstrates value returned in each case',
        'Pre-increment evaluated first',
        'Post-increment returns old value',
        'Both modify the variable'
      ],
      output: `=== Pre vs Post Increment ===

Array Access:
arr[i++] = 10, i is now 1
arr[++i] = 30, i is now 2

For Loop (post-increment - standard):
0 1 2 

Expression Results:
++x: x=6, a=6
x++: x=6, b=5

Decrement:
--y: y becomes 4
y--: print 5, then y becomes 4`
    },

    {
      example: 'Example 3: Score Update System with Compound Operators',
      code: `#include <stdio.h>

typedef struct {
    int score;
    int kills;
    int deaths;
    int assists;
} PlayerStats;

int main() {
    printf("=== Player Score System ===\\n\\n");
    
    PlayerStats player;
    player.score = 0;
    player.kills = 0;
    player.deaths = 0;
    player.assists = 0;
    
    printf("Starting score: %d\\n", player.score);
    printf("\\n--- Game Events ---\\n");
    
    // Event 1: Kill
    player.kills++;
    player.score += 100;
    printf("Event: Kill\\n");
    printf("  Kills: %d, Score: %d\\n", player.kills, player.score);
    
    // Event 2: Assist
    player.assists++;
    player.score += 30;
    printf("\\nEvent: Assist\\n");
    printf("  Assists: %d, Score: %d\\n", player.assists, player.score);
    
    // Event 3: Death
    player.deaths++;
    player.score -= 25;  // Subtract penalty
    printf("\\nEvent: Death\\n");
    printf("  Deaths: %d, Score: %d\\n", player.deaths, player.score);
    
    // Event 4: Multiple kills (combo)
    player.kills += 3;
    player.score += (3 * 100) + 50;  // Kill bonus + combo bonus
    printf("\\nEvent: Triple Kill!\n");
    printf("  Kills: %d, Score: %d\\n", player.kills, player.score);
    
    // Event 5: Score multiplier
    player.score *= 2;
    printf("\\nEvent: Double points activated!\\n");
    printf("  Score: %d\\n", player.score);
    
    // Final stats
    printf("\\n--- Final Stats ---\\n");
    printf("Score: %d\\n", player.score);
    printf("Kills: %d\\n", player.kills);
    printf("Deaths: %d\\n", player.deaths);
    printf("Assists: %d\\n", player.assists);
    
    return 0;
}`,
      explanation: [
        'Uses ++ for counters (kills, deaths)',
        'Uses += for score accumulation',
        'Uses -= for penalties',
        'Uses *= for multipliers',
        'Real game scoring system'
      ],
      output: `=== Player Score System ===

Starting score: 0

--- Game Events ---
Event: Kill
  Kills: 1, Score: 100

Event: Assist
  Assists: 1, Score: 130

Event: Death
  Deaths: 1, Score: 105

Event: Triple Kill!
  Kills: 4, Score: 455

Event: Double points activated!
  Score: 910

--- Final Stats ---
Score: 910
Kills: 4
Deaths: 1
Assists: 1`
    },

    {
      example: 'Example 4: String Building with Pointer Increment',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("=== Pointer Increment Through String ===\\n\\n");
    
    char str[] = "Hello World!";
    char *ptr = str;
    
    printf("Original string: %s\\n\\n", str);
    
    // Print character by character using pointer increment
    printf("Character by character (using ptr++):\\n");
    ptr = str;  // Reset to start
    while (*ptr != '\\0') {
        printf("%c", *ptr);
        ptr++;  // Move to next character
    }
    printf("\\n\\n");
    
    // Count specific character using pointer
    printf("Counting 'l' characters:\\n");
    int count = 0;
    ptr = str;
    while (*ptr) {
        if (*ptr == 'l') count++;
        ptr++;
    }
    printf("Found %d 'l' characters\\n\\n", count);
    
    // Find position of space
    printf("Finding space character:\\n");
    ptr = str;
    int pos = 0;
    while (*ptr != ' ' && *ptr != '\\0') {
        pos++;
        ptr++;
    }
    if (*ptr == ' ') {
        printf("Space found at position %d\\n", pos);
    }
    
    // Backward traversal using decrement
    printf("\\nString in reverse:\\n");
    ptr = str + strlen(str) - 1;  // Point to last character
    while (ptr >= str) {
        printf("%c", *ptr);
        ptr--;  // Move backward
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'ptr++ moves through string characters',
        'Each increment moves to next byte',
        'While loop controlled by pointer',
        'Demonstrates pointer arithmetic',
        'Real string processing example'
      ],
      output: `=== Pointer Increment Through String ===

Original string: Hello World!

Character by character (using ptr++):
Hello World!

Counting 'l' characters:
Found 3 'l' characters

Finding space character:
Space found at position 5

String in reverse:
!dlroW olleH`
    }
  ],

  realWorldApplications: `Assignment and increment operators are everywhere. Game engines use score += points constantly. Web servers use count++ for request counters. Database loops use i++ as standard. Pointer arithmetic with ++ is fundamental to array and string processing. The pre vs post distinction rarely matters in practice, but understanding it prevents bugs. Compound assignments like += are industry standard - they signal intent (accumulation) to other programmers. Production code avoids multiple side effects in one expression because it causes subtle bugs that take days to debug. Understanding these operators deeply - especially pointer arithmetic - is what separates beginners from professionals.`
};
