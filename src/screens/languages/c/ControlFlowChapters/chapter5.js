// Chapter 5: break and default - Control Flow Finalization and Error Handling

export const controlFlowChapter5 = {
  id: 'break_and_default',
  title: 'Chapter 5: break and default - Switch Termination, Fall-through Prevention, Default Handling',
  info: `The break statement and default case are critical components of switch statements that control execution flow and handle edge cases. Understanding their behavior prevents common bugs.

BREAK STATEMENT:
Immediately exits the switch block, preventing fall-through.
Without break: execution continues to next case (fall-through).

break SYNTAX:
switch (expression) {
    case value1:
        statement1;
        break;  // Exits switch immediately
    case value2:
        statement2;
        break;
}

DEFAULT CASE:
Executes when expression matches no case.
Similar to 'else' in if-else chains.
OPTIONAL but highly recommended for robustness.

switch (expression) {
    case value1:
        // code
        break;
    case value2:
        // code
        break;
    default:
        // code if no case matched
        break;  // Optional but good practice
}

FALL-THROUGH BEHAVIOR:
When case lacks break, execution CONTINUES to next case.
Can be intentional (multiple cases sharing code):
    case 'a':
    case 'e':
        vowel_count++;  // Both a and e reach here
        break;

WHEN break IS NEEDED:
- After each case (except intentional fall-through)
- Even in last case before default (for safety if cases added later)
- In default case (good practice)

WHEN default IS NEEDED:
- Always: handles unexpected/invalid values
- Prevents silent failures when input doesn't match any case
- Documents what should happen for unhandled values
- Required for complete coverage in switch logic

COMMON PATTERNS:
1. Normal: each case has break
2. Grouped: multiple cases share code using fall-through
3. Validation: default handles errors/invalid input
4. Exhaustive: default should never be reached (assert/log)`,

  useCases: [
    { case: 'Error Handling', example: 'default case catches invalid menu choices or unexpected status codes' },
    { case: 'Shared Logic', example: 'Multiple cases without break share execution (e.g., vowels a,e,i,o,u)' },
    { case: 'Input Validation', example: 'default logs/reports unexpected input values' },
    { case: 'Protocol Parsing', example: 'Switch on message type, default handles unknown protocol versions' },
    { case: 'Feature Flags', example: 'default returns default behavior when feature not explicitly handled' },
    { case: 'Graceful Degradation', example: 'default provides safe fallback for unimplemented features' }
  ],

  features: [
    { feature: 'break Termination', example: 'Instantly exits switch, goes to code after switch block' },
    { feature: 'Fall-through Control', example: 'Without break, continues to next case label' },
    { feature: 'Multiple Cases', example: 'Several cases can share code by stacking without break' },
    { feature: 'Default Fallback', example: 'Catches any expression value not explicitly matched' },
    { feature: 'Error Catching', example: 'default enables handling of unexpected/invalid inputs' },
    { feature: 'Execution Roadmap', example: 'break and default clarify intended control flow paths' }
  ],

  tricks: [
    {
      trick: 'Add break in default even though usually last (defensive programming)',
      description: 'If code is reorganized and default moves up, missing break causes bugs.',
      example: `int status = 99;

// RISKY - no break in default:
switch (status) {
    case 0:
        printf("Success\\n");
        break;
    case 1:
        printf("Error\\n");
        break;
    default:
        printf("Unknown status\\n");
        // Missing break here - OK for now since default is last
    // Later, if default is moved up during refactoring:
    case 2:  // This line added after default
        printf("Pending\\n");  // Would print after Unknown!
        break;
}

// SAFE - break in default:
switch (status) {
    case 0:
        printf("Success\\n");
        break;
    case 1:
        printf("Error\\n");
        break;
    default:
        printf("Unknown status\\n");
        break;  // Safe even if code reorganized
}

// Best practice: always include break in default`
    },
    {
      trick: 'Use assert or logging in unreachable default',
      description: 'If default should never execute, add assert/log to verify assumptions.',
      example: `typedef enum { RED = 1, GREEN = 2, BLUE = 3 } Color;

Color current = RED;

switch (current) {
    case RED:
        printf("Display red\\n");
        break;
    case GREEN:
        printf("Display green\\n");
        break;
    case BLUE:
        printf("Display blue\\n");
        break;
    default:
        // This should NEVER execute if enum only has 3 values
        // But if uninitialized or memory corrupted, we catch it:
        printf("ERROR: Invalid color value %d\\n", current);
        return ERROR;  // or handle gracefully
}

// If enum is complete and default truly unreachable:
switch (current) {
    case RED:
        printf("Red\\n");
        break;
    case GREEN:
        printf("Green\\n");
        break;
    case BLUE:
        printf("Blue\\n");
        break;
    default:
        // Should never reach here - logic error if we do
        abort();  // Force notification of programmer error
}` 
    },
    {
      trick: 'Intent fall-through with comment to prevent bugs during code review',
      description: 'When intentionally omitting break, clearly comment why.',
      example: `int grade_group = 3;

switch (grade_group) {
    case 1:
    case 2:  // Fall through intentionally (no break)
    case 3:
        printf("Advanced student\\n");
        student_count++;
        break;
    case 4:
    case 5:  // Fall through intentionally (no break)
    case 6:
        printf("Intermediate student\\n");
        student_count++;
        break;
    case 7:
    case 8:  // Fall through intentionally (no break)
    case 9:
        printf("Beginner student\\n");
        student_count++;
        break;
    default:
        printf("Unknown group\\n");
        break;
}

// Comment alternative:
switch (grade_group) {
    case 1:
    case 2:
    case 3:  // INTENTIONAL FALL-THROUGH: all groups 1-3 are advanced
        printf("Advanced\\n");
        break;
    default:
        printf("Other\\n");
        break;
}`
    },
    {
      trick: 'Use braces in cases with variable declarations',
      description: 'Variables declared in a case are scoped incorrectly without braces.',
      example: `int choice = 1;

// WRONG - variable scope conflicts:
switch (choice) {
    case 1:
        int x = 10;  // Compiler warning/error in some compilers
        printf("x=%d\\n", x);
        break;
    case 2:
        int x = 20;  // Conflicts with case 1's x
        printf("x=%d\\n", x);
        break;
}

// CORRECT - braces create proper scope:
switch (choice) {
    case 1: {
        int x = 10;  // Scoped to case 1 only
        printf("x=%d\\n", x);
        break;
    }
    case 2: {
        int x = 20;  // Different scope, no conflict
        printf("x=%d\\n", x);
        break;
    }
    default: {
        int x = 0;
        printf("Default: x=%d\\n", x);
        break;
    }
}

// Each { } creates separate variable scope`
    },
    {
      trick: 'Group cases that should never occur to catch logic errors',
      description: 'Cases that logically should never execute together help identify bugs.',
      example: `int user_role = 5;  // 1=Admin, 2=User, 3=Guest (5 is INVALID)

switch (user_role) {
    case 1:  // Admin
        printf("Full access\\n");
        break;
    case 2:  // User
        printf("Limited access\\n");
        break;
    case 3:  // Guest
        printf("Read-only\\n");
        break;
    default:
        // This catches unexpected role values
        printf("ERROR: Invalid role %d. Defaulting to Guest.\\n", user_role);
        user_role = 3;  // Recover safely
        // Could also log this error, alert admin, etc.
        break;
}

// Alternative with fallback cases:
switch (user_role) {
    case 1:
        printf("Admin\\n");
        access_level = FULL;
        break;
    case 2:
        printf("User\\n");
        access_level = LIMITED;
        break;
    case 3:
        printf("Guest\\n");
        access_level = READONLY;
        break;
    case 0:  // Fallback for 0 (uninitialized)
    case 99: // Fallback for anything > 3
    default: // Fallback for anything else
        printf("Invalid role, treating as Guest\\n");
        access_level = READONLY;
        break;
}`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: HTTP Status Code Handler with default',
      code: `#include <stdio.h>

int main() {
    printf("=== HTTP Status Code Handler ===\\n");
    
    int status_codes[] = {200, 404, 500, 403, 999};
    
    for (int i = 0; i < 5; i++) {
        int code = status_codes[i];
        printf("\\nStatus %d: ", code);
        
        switch (code) {
            case 200:
                printf("OK - Request succeeded\\n");
                break;
            case 404:
                printf("Not Found - Resource not found\\n");
                break;
            case 500:
                printf("Server Error - Internal error\\n");
                break;
            case 403:
                printf("Forbidden - Access denied\\n");
                break;
            default:
                printf("Unknown status code\\n");
                break;
        }
    }
    
    return 0;
}`,
      explanation: [
        'Each case handles specific HTTP status',
        'default catches unknown status codes',
        'break prevents fall-through in each case',
        'Demonstrates proper error handling'
      ],
      output: `=== HTTP Status Code Handler ===

Status 200: OK - Request succeeded

Status 404: Not Found - Resource not found

Status 500: Server Error - Internal error

Status 403: Forbidden - Access denied

Status 999: Unknown status code`
    },

    {
      example: 'Example 2: Size Classification with Intentional Fall-through',
      code: `#include <stdio.h>

int main() {
    printf("=== Size Classifier ===\\n");
    
    char sizes[] = {'S', 'M', 'L', 'X', 'Z', 'A'};
    int small_count = 0;
    int large_count = 0;
    
    for (int i = 0; i < 6; i++) {
        char size = sizes[i];
        printf("Size '%c': ", size);
        
        switch (size) {
            case 'S':
            case 'M':  // INTENTIONAL FALL-THROUGH
                printf("Small/Medium category\\n");
                small_count++;
                break;
            case 'L':
            case 'X':  // INTENTIONAL FALL-THROUGH
                printf("Large/XL category\\n");
                large_count++;
                break;
            case 'T':
            case 'U':  // INTENTIONAL FALL-THROUGH
                printf("Custom size\\n");
                break;
            default:
                printf("Unknown size\\n");
                break;
        }
    }
    
    printf("\\nSmall/Medium: %d\\n", small_count);
    printf("Large/XL: %d\\n", large_count);
    
    return 0;
}`,
      explanation: [
        'Multiple cases intentionally share code',
        'Cases S and M grouped without break',
        'Cases L and X grouped without break',
        'Last case in group has break'
      ],
      output: `=== Size Classifier ===
Size 'S': Small/Medium category
Size 'M': Small/Medium category
Size 'L': Large/XL category
Size 'X': Large/XL category
Size 'Z': Unknown size
Size 'A': Unknown size

Small/Medium: 2
Large/XL: 2`
    },

    {
      example: 'Example 3: Transaction Type Handler with Safety',
      code: `#include <stdio.h>

int main() {
    printf("=== Transaction Processor ===\\n");
    
    double balance = 1000.0;
    int trans_codes[] = {1, 2, 1, 2, 5, 3};  // 5 is invalid
    
    for (int i = 0; i < 6; i++) {
        int type = trans_codes[i];
        double amount = 100.0;
        
        printf("\\nTransaction %d (Code: %d): ", i+1, type);
        
        switch (type) {
            case 1: {  // Deposit
                balance += amount;
                printf("Deposit - Balance: $%.2f\\n", balance);
                break;
            }
            case 2: {  // Withdrawal
                if (balance >= amount) {
                    balance -= amount;
                    printf("Withdrawal - Balance: $%.2f\\n", balance);
                } else {
                    printf("Withdrawal FAILED - Insufficient funds\\n");
                }
                break;
            }
            case 3: {  // Transfer (falls through to default)
                printf("Transfer feature (processing)\\n");
                break;
            }
            case 0:      // Invalid codes
            case 4:      // Invalid codes (fall-through)
            default:     // Catch-all for unknown
                printf("ERROR: Invalid transaction code\\n");
                break;
        }
    }
    
    printf("\\nFinal Balance: $%.2f\\n", balance);
    return 0;
}`,
      explanation: [
        'Cases 1 and 2 use braces for variable declarations',
        'Invalid codes (0, 4) grouped with default',
        'default provides safety for unknown codes',
        'Each case has explicit break'
      ],
      output: `=== Transaction Processor ===

Transaction 1 (Code: 1): Deposit - Balance: $1100.00

Transaction 2 (Code: 2): Withdrawal - Balance: $1000.00

Transaction 3 (Code: 1): Deposit - Balance: $1100.00

Transaction 4 (Code: 2): Withdrawal - Balance: $1000.00

Transaction 5 (Code: 5): ERROR: Invalid transaction code

Transaction 6 (Code: 3): Transfer feature (processing)

Final Balance: $1000.00`
    },

    {
      example: 'Example 4: Grade Category with Error Handling',
      code: `#include <stdio.h>

int main() {
    printf("=== Grade Category System ===\\n");
    
    int grades[] = {95, 85, 75, 65, 55, 105, -1, 80};
    int valid_count = 0;
    int error_count = 0;
    
    for (int i = 0; i < 8; i++) {
        int grade = grades[i];
        printf("Grade %d: ", grade);
        
        // First, validate range
        if (grade < 0 || grade > 100) {
            printf("ERROR - Invalid grade (out of range)\\n");
            error_count++;
            continue;
        }
        
        // Then classify valid grades
        switch (grade / 10) {  // Convert to tens place
            case 10:  // 100
            case 9:   // 90-99
                printf("Excellent (A)\\n");
                valid_count++;
                break;
            case 8:   // 80-89
                printf("Good (B)\\n");
                valid_count++;
                break;
            case 7:   // 70-79
                printf("Average (C)\\n");
                valid_count++;
                break;
            case 6:   // 60-69
                printf("Passing (D)\\n");
                valid_count++;
                break;
            default:  // 0-59
                printf("Failing (F)\\n");
                valid_count++;
                break;
        }
    }
    
    printf("\\nValid grades: %d\\n", valid_count);
    printf("Errors: %d\\n", error_count);
    
    return 0;
}`,
      explanation: [
        'Input validation before switch prevents invalid cases',
        'Switch on derived value (grade / 10)',
        'Cases 10 and 9 grouped (fall-through)',
        'default handles failing grades'
      ],
      output: `=== Grade Category System ===
Grade 95: Excellent (A)
Grade 85: Good (B)
Grade 75: Average (C)
Grade 65: Passing (D)
Grade 55: Failing (F)
Grade 105: ERROR - Invalid grade (out of range)
Grade -1: ERROR - Invalid grade (out of range)
Grade 80: Good (B)

Valid grades: 6
Errors: 2`
    }
  ],

  realWorldApplications: `break and default are essential to production code quality. Game engines use default to handle unexpected game states. Network libraries break on timeout to prevent infinite loops. Database drivers use default to catch protocol violations. Operating system kernel uses break to exit interrupt handlers. Web frameworks use switch with proper defaults for route handlers. Firmware uses break to exit state machines. Message queues use defaults during protocol mismatches. Payment processors use defaults for unknown transaction codes. Telecom systems use break to exit call state handlers. IoT devices use defaults when sensors report unexpected values. Compilers use break in code generation to prevent fall-through bugs. Security software uses defaults to flag suspicious opcodes. The discipline of including break and default prevents some of the most subtle production bugs that only manifest under unusual conditions.`
};
