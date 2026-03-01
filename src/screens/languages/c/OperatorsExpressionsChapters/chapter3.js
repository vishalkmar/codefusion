// Chapter 3: Logical Operators - AND, OR, NOT

export const operatorsChapter3 = {
  id: 'logical_operators',
  title: 'Chapter 3: Logical Operators - Combining Conditions with AND, OR, NOT',
  info: `Logical operators combine Boolean expressions to create complex conditions. Understanding short-circuit evaluation is critical for both correctness and performance.

CORE OPERATORS:

1. LOGICAL AND (&&): a && b
   Returns: 1 if both a AND b are true, 0 otherwise
   Example: (5 > 3) && (10 < 20) → 1
   Truth table:
     0 && 0 = 0
     0 && 1 = 0
     1 && 0 = 0
     1 && 1 = 1

2. LOGICAL OR (||): a || b
   Returns: 1 if either a OR b (or both) is true, 0 otherwise
   Example: (5 < 3) || (10 < 20) → 1
   Truth table:
     0 || 0 = 0
     0 || 1 = 1
     1 || 0 = 1
     1 || 1 = 1

3. LOGICAL NOT (!): !a
   Returns: 1 if a is false (0), 0 if a is true (non-zero)
   Unary operator (only one operand)
   Example: !(5 < 3) → 1
   Truth table:
     !0 = 1
     !1 = 0

CRITICAL CONCEPT: SHORT-CIRCUIT EVALUATION

AND (&&) Short-Circuit:
- If left operand is 0 (false), right operand is NOT evaluated
- Example: (x == 0) && (1/x < 1)
  If x==0 is false, (1/x) is never calculated (no division by zero!)
- Optimization: Put cheaper/more likely false conditions first

OR (||) Short-Circuit:
- If left operand is 1 (true), right operand is NOT evaluated
- Example: (x != 0) || very_expensive_calculation()
  If x!=0 is true, expensive_calculation() is skipped
- Optimization: Put cheaper/more likely true conditions first

Performance Implication:
- Order matters! Put conditions that are likely to short-circuit first
- Avoids unnecessary function calls or expensive calculations
- Prevents accessing invalid memory (like division by zero)

De Morgan's Laws (for logic simplification):
- !(a && b) = (!a) || (!b)
- !(a || b) = (!a) && (!b)
- Useful for simplifying complex conditions

Complex Expression Precedence:
- ! (highest precedence)
- && (medium)
- || (lowest)
- ! > && > ||
- Example: !a && b || c is parsed as ((!a) && b) || c

Common Patterns:
- Range check: (x >= min) && (x <= max)
- Multiple options: (choice == 'A') || (choice == 'B') || (choice == 'C')
- Validity: (value != 0) && (str != NULL)
- Compound condition: (age >= 18) && (has_license) && (no_violations)`,

  useCases: [
    { case: 'Input Validation', example: 'Check age >= 18 AND score <= 100' },
    { case: 'Access Control', example: 'User is admin OR is_owner AND not_banned' },
    { case: 'Game Logic', example: 'Game continues if health > 0 AND bullets > 0' },
    { case: 'Filter Data', example: 'Include item if price >= min AND price <= max' },
    { case: 'Error Checking', example: 'Continue if file_opened && data_valid' },
    { case: 'Option Selection', example: 'Run option if choice==1 || choice==2' }
  ],

  features: [
    { feature: 'AND (&&)', example: 'Both conditions must be true' },
    { feature: 'OR (||)', example: 'At least one condition must be true' },
    { feature: 'NOT (!)', example: 'Reverses condition from true to false' },
    { feature: 'Short-Circuit', example: 'Stops evaluating when result known' },
    { feature: 'Complex Chains', example: 'Combine multiple logical operators' },
    { feature: 'De Morgan Laws', example: 'Simplify complex logical expressions' }
  ],

  tricks: [
    {
      trick: 'Use short-circuit evaluation to prevent errors',
      description: 'Check validity before using values',
      example: `// TRAP: Division by zero
int a = 10, b = 0;
if (b != 0 && a / b > 2) {
    printf("Ratio is large\\n");
}
// If b==0, (a/b) is never evaluated - safe!

// WRONG order (still risky):
if (a / b > 2 && b != 0) {
    printf("Ratio is large\\n");
}
// Here (a/b) is evaluated even if b==0 - crash!

// Pointer dereference example:
struct Node *ptr = ...;
if (ptr != NULL && ptr->value > 0) {
    printf("Valid positive value\\n");
}
// If ptr is NULL, ptr->value is never accessed

// Another example with array access:
int array[] = {1, 2, 3};
int index = get_index();
if (index >= 0 && index < 3 && array[index] == 5) {
    // All bounds checks happen first
    printf("Found value\\n");
}

// Performance optimization with OR:
if (cached_result || expensive_function_call()) {
    printf("Have result\\n");
}
// If cached_result is true (non-zero), 
// expensive_function_call() is never executed`
    },

    {
      trick: 'Order conditions by likelihood for performance',
      description: 'Put likely-false conditions first in AND, likely-true in OR',
      example: `// SCENARIO: Checking if user can access resource

// SLOWER approach:
if (check_database() && is_authenticated() && has_permission()) {
    grant_access();
}
// check_database() is slow, executed even if is_authenticated fails

// FASTER approach:
if (is_authenticated() && has_permission() && check_database()) {
    grant_access();
}
// Fast checks first; slow database check only if both succeed

// Real example: Web server authentication
// Common case: most requests are NOT authenticated
if (has_token && validate_token() && check_permissions()) {
    serve_content();
}

// OR operator - likely-true conditions first:
if (is_admin || is_owner || has_special_permission) {
    grant_access();
}
// If is_admin is true (likely for super-user), 
// other checks are skipped

// Production code considers:
// 1. Likelihood of condition being true/false
// 2. Cost of evaluation (microseconds, function calls, DB queries)
// 3. Side effects (does evaluation change state?)`
    },

    {
      trick: 'Use ! to invert conditions, but prefer positive phrasing',
      description: 'Double negatives are confusing',
      example: `// CONFUSING (double negative):
if (!(account_is_not_suspended)) {
    printf("Account is active\\n");
}

// BETTER (positive):
if (account_is_active) {
    printf("Account is active\\n");
}

// Reasonable use of ! (single negation):
if (!error_found) {
    printf("No errors\\n");
}

// De Morgan's Laws simplification:
// COMPLEX:
if (!(age < 18 || income < 30000)) {
    grant_loan();
}

// SIMPLIFIED using De Morgan: !(a || b) = !a && !b
if (age >= 18 && income >= 30000) {
    grant_loan();
}

// Real example: access control
// WRONG (confusing):
if (!(is_admin == 0)) { ... }

// RIGHT (clear):
if (is_admin) { ... }

// Guidelines:
// - Use ! for simple cases: !is_valid, !found
// - Avoid !! (double NOT)
// - Avoid !(complex && expression) - use De Morgan instead
// - Prefer positive variable names`
    },

    {
      trick: 'Understand operator precedence: NOT > AND > OR',
      description: 'Parenthesize complex expressions for clarity',
      example: `// Precedence: ! > && > ||
// These are equivalent (but which is clear?):
if (!a && b || c && !d) { }
if ((!a && b) || (c && !d)) { }  // Clearer

// REAL TRAP: People get operator precedence wrong
int a = 1, b = 0, c = 1;

// WITHOUT parentheses (relies on precedence):
if (a || b && c) {
    printf("True\\n");
}
// Evaluates as: a || (b && c)
// = 1 || (0 && 1) = 1 || 0 = 1

// If someone thinks left-to-right:
// (a || b) && c = (1 || 0) && 1 = 1 && 1 = 1
// (Same result, but by accident!)

// To avoid confusion: USE PARENTHESES
if (a || (b && c)) {
    printf("True\\n");
}

// Preference in industry:
// - Always use parentheses when mixing && and ||
// - It's 1 character, saves hours of debugging
// - Never rely on operator precedence in complex expressions
// - Code is read more often than written

// Example from real code:
if (user_authenticated && (is_admin || is_moderator) && !is_banned) {
    grant_special_access();
}
// Clear parentheses show logical grouping`
    },

    {
      trick: 'Combine multiple logical operators for comprehensive validation',
      description: 'Real-world conditions often need multiple checks',
      example: `// Example: Validate game player state

// Check 1: Player exists and is in valid state
int valid = (player != NULL) && (player->alive) && (player->health > 0);

// Check 2: Game can continue
int can_continue = (game_running) && (num_players > 1) && (time_remaining > 0);

// Check 3: Player can perform action
// Requires: not stunned AND not frozen AND has enough energy
int can_act = (!status->stunned) && (!status->frozen) && 
              (status->energy >= action_cost);

// Complex business logic:
int approved = (applicant_age >= 21) &&          // Age requirement
               (credit_score >= 700) &&          // Credit check
               (debt_to_income < 0.5) &&         // Financial ratio
               (!has_bankruptcy_record) &&       // History check
               (employment_years >= 2);          // Stability check

// Data processing example:
int process_record = (record != NULL) &&         // Null check
                     (record->type == VALID) &&  // Type check
                     (record->timestamp >= start_date) &&  // Date range
                     (record->timestamp <= end_date) &&
                     (!record->deleted) &&        // Not archived
                     (verify_checksum(record));   // Integrity check`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: User Authentication System',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("=== User Authentication ===\\n\\n");
    
    char username[50], password[50];
    int user_found = 0, password_correct = 0;
    int account_active = 1, not_locked = 1;
    
    printf("Username: ");
    scanf("%s", username);
    printf("Password: ");
    scanf("%s", password);
    
    // Simulate user database check
    user_found = (strcmp(username, "admin") == 0);
    password_correct = (strcmp(password, "secret123") == 0);
    
    printf("\\n--- Authentication Result ---\\n");
    
    // Check all conditions
    if (user_found && password_correct && account_active && not_locked) {
        printf("✓ Login successful!\\n");
        printf("Welcome, %s\\n", username);
    } else if (!user_found) {
        printf("✗ User not found\\n");
    } else if (!password_correct) {
        printf("✗ Wrong password\\n");
    } else if (!account_active) {
        printf("✗ Account inactive\\n");
    } else if (!not_locked) {
        printf("✗ Account locked\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Uses && to check multiple conditions',
        'All must be true for login success',
        'Short-circuit prevents unnecessary checks',
        'Real-world authentication validation',
        'Shows cascading error messages'
      ],
      output: `=== User Authentication ===

Username: admin
Password: secret123

--- Authentication Result ---
✓ Login successful!
Welcome, admin`
    },

    {
      example: 'Example 2: Game State - Can Player Act?',
      code: `#include <stdio.h>

typedef struct {
    int health;
    int energy;
    int stunned;
    int frozen;
} PlayerStatus;

int main() {
    printf("=== Player Action Validation ===\\n\\n");
    
    PlayerStatus player;
    player.health = 50;
    player.energy = 20;
    player.stunned = 0;
    player.frozen = 0;
    
    int action_cost = 15;
    int game_running = 1;
    int player_alive = (player.health > 0);
    
    printf("Player Status:\\n");
    printf("  Health: %d\\n", player.health);
    printf("  Energy: %d (action costs %d)\\n", player.energy, action_cost);
    printf("  Stunned: %s\\n", player.stunned ? "YES" : "NO");
    printf("  Frozen: %s\\n", player.frozen ? "YES" : "NO");
    printf("\\n");
    
    // Check if player can perform action
    if (game_running && player_alive && !player.stunned && 
        !player.frozen && player.energy >= action_cost) {
        printf("✓ Player can act!\\n");
        player.energy -= action_cost;
        printf("Energy used. New energy: %d\\n", player.energy);
    } else {
        printf("✗ Cannot act. Reasons:\\n");
        if (!game_running) printf("  - Game not running\\n");
        if (!player_alive) printf("  - Player is dead\\n");
        if (player.stunned) printf("  - Player is stunned\\n");
        if (player.frozen) printf("  - Player is frozen\\n");
        if (player.energy < action_cost) printf("  - Insufficient energy\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Complex condition with 5 checks',
        'Uses both && and ! operators',
        'Short-circuit evaluation saves checks',
        'Real game logic example',
        'Shows error reporting'
      ],
      output: `=== Player Action Validation ===

Player Status:
  Health: 50
  Energy: 20 (action costs 15)
  Stunned: NO
  Frozen: NO

✓ Player can act!
Energy used. New energy: 5`
    },

    {
      example: 'Example 3: Data Filtering with Multiple Conditions',
      code: `#include <stdio.h>

typedef struct {
    int id;
    int price;
    int in_stock;
    int rating;
    int discount;
} Product;

int main() {
    printf("=== Product Filter ===\\n\\n");
    
    Product products[] = {
        {1, 150, 1, 4, 0},    // Good product
        {2, 50, 1, 2, 0},     // Too cheap? Low rating
        {3, 200, 0, 5, 0},    // Out of stock
        {4, 100, 1, 3, 1},    // Has discount + good availability
        {5, 300, 1, 5, 1}     // Premium + discounted
    };
    int count = 5;
    
    // Filter criteria
    int min_price = 75;
    int max_price = 250;
    int min_rating = 3;
    
    printf("Filter: Price [%d-%d], Rating >= %d, In Stock\\n\\n",
           min_price, max_price, min_rating);
    
    printf("--- Results ---\\n");
    int found = 0;
    
    for (int i = 0; i < count; i++) {
        Product *p = &products[i];
        
        // Complex filter using logical operators
        if (p->price >= min_price && p->price <= max_price && 
            p->rating >= min_rating && p->in_stock) {
            found++;
            printf("Product ID: %d\\n", p->id);
            printf("  Price: $%d", p->price);
            if (p->discount) printf(" (DISCOUNTED!)");
            printf("\\n  Rating: %d/5\\n", p->rating);
            printf("\\n");
        }
    }
    
    if (found == 0) {
        printf("No products match filter\\n");
    } else {
        printf("Found %d product(s)\\n", found);
    }
    
    return 0;
}`,
      explanation: [
        'Uses && for range check: price >= min AND price <= max',
        'Multiple independent conditions joined with &&',
        'Real e-commerce filtering logic',
        'Shows practical data filtering',
        'Demonstrates result counter'
      ],
      output: `=== Product Filter ===

Filter: Price [75-250], Rating >= 3, In Stock

--- Results ---
Product ID: 1
  Price: $150
  Rating: 4/5

Product ID: 4
  Price: $100 (DISCOUNTED!)
  Rating: 3/5

Found 2 product(s)`
    },

    {
      example: 'Example 4: Multi-Level Access Control',
      code: `#include <stdio.h>

typedef struct {
    int is_admin;
    int is_moderator;
    int is_verified;
    int is_banned;
    int reputation_score;
} User;

int main() {
    printf("=== Access Control System ===\\n\\n");
    
    User user;
    user.is_admin = 0;
    user.is_moderator = 0;
    user.is_verified = 1;
    user.is_banned = 0;
    user.reputation_score = 450;
    
    printf("User Status:\\n");
    printf("  Admin: %s\\n", user.is_admin ? "YES" : "NO");
    printf("  Moderator: %s\\n", user.is_moderator ? "YES" : "NO");
    printf("  Verified: %s\\n", user.is_verified ? "YES" : "NO");
    printf("  Banned: %s\\n", user.is_banned ? "YES" : "NO");
    printf("  Reputation: %d\\n\\n", user.reputation_score);
    
    // Access levels using logical operators
    
    // Level 1: Can read content
    if (!user.is_banned) {
        printf("✓ Can read content\\n");
    }
    
    // Level 2: Can comment
    if (user.is_verified && !user.is_banned) {
        printf("✓ Can post comments\\n");
    }
    
    // Level 3: Can moderate
    if ((user.is_moderator || user.is_admin) && !user.is_banned) {
        printf("✓ Can moderate content\\n");
    }
    
    // Level 4: Can delete others' posts
    if (user.is_admin && !user.is_banned) {
        printf("✓ Can delete any post\\n");
    }
    
    // Level 5: Can manage users
    if (user.is_admin) {
        printf("✓ Can manage user accounts\\n");
    }
    
    // Special permission: trusted user (not banned + high reputation)
    if (!user.is_banned && user.reputation_score >= 500) {
        printf("✓ Trusted user - no post filtering\\n");
    }
    
    if (user.is_banned) {
        printf("\\n✗ BANNED - All actions restricted\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Uses || for multiple role checks',
        'Uses && for compound requirements',
        'Uses ! to check negation',
        'Real-world access control hierarchy',
        'Shows how permissions build on each other'
      ],
      output: `=== Access Control System ===

User Status:
  Admin: NO
  Moderator: NO
  Verified: YES
  Banned: NO
  Reputation: 450

✓ Can read content
✓ Can post comments`
    }
  ],

  realWorldApplications: `Logical operators are used in every decision-making system. Web servers use them to check authentication AND permissions AND rate limits. E-commerce sites use them to filter products by price AND rating AND inventory. Game engines use them to check game state (running AND not paused) AND player state (alive AND not stunned). Machine learning models combine logical conditions for classification. The key insight is understanding short-circuit evaluation - it's not just about correctness, but about performance. A well-ordered condition can skip expensive operations entirely. Banking systems check (account_exists && balance >= amount && !frozen) in that order to fail fast and save database queries. This is why senior developers obsess over condition ordering - they understand the business logic AND the performance implications.`
};
