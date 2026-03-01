// Chapter 4: switch-case Statement - Multiple Branch Selection

export const controlFlowChapter4 = {
  id: 'switch_case_statement',
  title: 'Chapter 4: switch-case Statement - Multiple Branches, Cleaner Alternative to if-else, Jump Tables',
  info: `The switch statement provides a cleaner alternative to long if-else chains when comparing a single variable against multiple discrete values. It's optimized for checking equality against constants.

BASIC switch-case STRUCTURE:
switch (expression) {
    case value1:
        // Code if expression == value1
        break;
    case value2:
        // Code if expression == value2
        break;
    default:
        // Code if expression matches no case
}

HOW IT WORKS:
1. Evaluate expression (usually a variable)
2. Compare expression value with each case constant
3. If match found, execute code starting from that case
4. break statement jumps out of switch
5. default is optional; executes if no case matches

SWITCH vs if-else:
- switch: compares one expression against many constants (uses EQUALITY only ==)
- if-else: can check ranges, complex conditions, different variables
- switch: cleaner for discrete values (grades, menu options, keys)
- if-else: necessary for ranges (x > 10), compound conditions (x && y)

EXPRESSION TYPES:
- Integers: int, char, long
- NOT floats (floating point comparison unreliable)
- NOT strings in C (use strcmp with if-else instead)

FALL-THROUGH BEHAVIOR:
Without break: execution continues to next case
This is common source of bugs but sometimes intentional:
    case 'a':
    case 'e':
    case 'i':  // All vowels share same code
    case 'o':
    case 'u':
        vowel_count++;
        break;

BREAK IMPORTANCE:
- Without break: goes through cases until break found
- Causes unintended execution of multiple cases
- ALWAYS include break unless specifically using fall-through
- Last case before default doesn't need break (optional)

SCOPE NOTE:
Variables declared in cases should use braces:
    case 1: {
        int x = 5;  // Safe with braces
        break;
    }`,

  useCases: [
    { case: 'Menu Selection', example: 'User enters 1-5 for different menu options' },
    { case: 'Day of Week', example: 'Convert 1-7 to Monday-Sunday display' },
    { case: 'Game Controls', example: 'Keypress 1=Jump, 2=Attack, 3=Defend, 4=Run' },
    { case: 'HTTP Status Codes', example: 'Handle 200=OK, 404=NotFound, 500=ServerError' },
    { case: 'Calculator Operations', example: 'Switch on operator: +, -, *, /' },
    { case: 'State Machines', example: 'Current state determines what transitions are allowed' }
  ],

  features: [
    { feature: 'Cleaner Syntax', example: 'More readable than long if-else chains for discrete values' },
    { feature: 'Equality Comparison Only', example: 'Compares using == against specific constants' },
    { feature: 'Fall-through Capability', example: 'Multiple cases can share same code block' },
    { feature: 'Default Case', example: 'Catches any value not explicitly handled' },
    { feature: 'Break Statement', example: 'Exits switch immediately, prevents fall-through' },
    { feature: 'Constant Expressions', example: 'Case labels must be compile-time constants' }
  ],

  tricks: [
    {
      trick: 'ALWAYS use break unless intentionally using fall-through',
      description: 'Forgetting break causes code from next case to execute - common bug called fall-through.',
      example: `int day = 2;

// WRONG - missing breaks:
switch (day) {
    case 1:
        printf("Monday\\n");
        // Missing break!
    case 2:
        printf("Tuesday\\n");  // Prints (case 2 matches)
        // Missing break!
    case 3:
        printf("Wednesday\\n");  // ALSO PRINTS! (fall-through)
        // Missing break!
    case 4:
        printf("Thursday\\n");  // ALSO PRINTS! (fall-through)
        break;
}
// Output: Tuesday, Wednesday, Thursday

// CORRECT - with breaks:
switch (day) {
    case 1:
        printf("Monday\\n");
        break;
    case 2:
        printf("Tuesday\\n");   // Prints (case 2 matches)
        break;   // Exits immediately
    case 3:
        printf("Wednesday\\n");
        break;
    case 4:
        printf("Thursday\\n");
        break;
}
// Output: Tuesday (only)`
    },
    {
      trick: 'Use break in default case too (good practice)',
      description: 'Even though default is usually last, include break for consistency and safety.',
      example: `int choice = 5;

// GOOD - break in default:
switch (choice) {
    case 1:
        printf("Option 1\\n");
        break;
    case 2:
        printf("Option 2\\n");
        break;
    default:
        printf("Invalid choice\\n");  // Prints
        break;  // Even though last, break here
}

// If you later add cases after default during editing,
// having break in default prevents accidental fall-through`
    },
    {
      trick: 'Use fall-through intentionally for OR logic (multiple cases, same code)',
      description: 'When multiple values should execute the same code, stack cases without break.',
      example: `int grade = 'A';

// Check for passing grades (A, B, C):
switch (grade) {
    case 'A':
    case 'B':
    case 'C':  // All three grades reach this code
        printf("PASS\\n");  // Prints for a, b, or c
        break;
    case 'D':
    case 'F':
        printf("FAIL\\n");
        break;
    default:
        printf("Invalid grade\\n");
}

// Use braces if declaring variables in any case:
char month = 3;
switch (month) {
    case 12:
    case 1:
    case 2:  // Winter months
        printf("Winter\\n");
        break;
    case 3:  // Single case with variable:
    case 4:
    case 5: {  // Braces needed when declaring var
        int days = 90;  // Safe with braces
        printf("Spring (%d days)\\n", days);
        break;
    }
}`
    },
    {
      trick: 'Switch on char works like int (char is integer type)',
      description: 'Characters are actually small integers (ASCII values), so switch handles them same as int.',
      example: `char operation = '+';
double a = 10.0;
double b = 5.0;

switch (operation) {
    case '+':
        printf("%.1f + %.1f = %.1f\\n", a, b, a + b);
        break;
    case '-':
        printf("%.1f - %.1f = %.1f\\n", a, b, a - b);
        break;
    case '*':
        printf("%.1f * %.1f = %.1f\\n", a, b, a * b);
        break;
    case '/':
        if (b != 0)
            printf("%.1f / %.1f = %.1f\\n", a, b, a / b);
        else
            printf("Cannot divide by zero\\n");
        break;
    default:
        printf("Invalid operation\\n");
}

// Output: 10.0 + 5.0 = 15.0

// Note: Char literals ('a', 'b') and int (1, 2) work in same switch
// but mixing them is confusing`
    },
    {
      trick: 'Use switch for better performance than many if-else',
      description: 'Switch can be compiled to jump table, O(1) lookup vs if-else O(n).',
      example: `int option = 3;

// Many if-else: checks 1, 2, 3 sequentially (3 comparisons)
if (option == 1) {
    printf("First\\n");
} else if (option == 2) {
    printf("Second\\n");
} else if (option == 3) {
    printf("Third\\n");  // Finally matches
} else if (option == 4) {
    printf("Fourth\\n");
}

// Switch: can jump directly to case 3 (compiler optimization)
switch (option) {
    case 1:
        printf("First\\n");
        break;
    case 2:
        printf("Second\\n");
        break;
    case 3:
        printf("Third\\n");  // Direct jump possible
        break;
    case 4:
        printf("Fourth\\n");
        break;
}

// For many options: switch is faster
// For 2-3 options: no practical difference
// For ranges: if-else necessary (switch can't do ranges)`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Day of Week Display',
      code: `#include <stdio.h>

int main() {
    printf("=== Day of Week Converter ===\\n");
    
    int days[] = {1, 2, 3, 4, 5, 6, 7};
    
    for (int i = 0; i < 7; i++) {
        int day = days[i];
        printf("Day %d: ", day);
        
        switch (day) {
            case 1:
                printf("Monday\\n");
                break;
            case 2:
                printf("Tuesday\\n");
                break;
            case 3:
                printf("Wednesday\\n");
                break;
            case 4:
                printf("Thursday\\n");
                break;
            case 5:
                printf("Friday\\n");
                break;
            case 6:
                printf("Saturday\\n");
                break;
            case 7:
                printf("Sunday\\n");
                break;
            default:
                printf("Invalid day\\n");
        }
    }
    
    return 0;
}`,
      explanation: [
        'Switch expression is variable day',
        'Each case compares against specific constant',
        'Matching case executes its code block',
        'Break prevents fall-through to next case'
      ],
      output: `=== Day of Week Converter ===
Day 1: Monday
Day 2: Tuesday
Day 3: Wednesday
Day 4: Thursday
Day 5: Friday
Day 6: Saturday
Day 7: Sunday`
    },

    {
      example: 'Example 2: Calculator with switch-case',
      code: `#include <stdio.h>

int main() {
    printf("=== Simple Calculator ===\\n");
    
    double num1 = 20.0;
    double num2 = 4.0;
    char op = '/';
    double result = 0;
    
    printf("Operation: %.1f %c %.1f\\n", num1, op, num2);
    
    switch (op) {
        case '+':
            result = num1 + num2;
            printf("Result: %.1f\\n", result);
            break;
        case '-':
            result = num1 - num2;
            printf("Result: %.1f\\n", result);
            break;
        case '*':
            result = num1 * num2;
            printf("Result: %.1f\\n", result);
            break;
        case '/':
            if (num2 != 0) {
                result = num1 / num2;
                printf("Result: %.1f\\n", result);
            } else {
                printf("ERROR: Division by zero\\n");
            }
            break;
        default:
            printf("ERROR: Invalid operator '%c'\\n", op);
    }
    
    return 0;
}`,
      explanation: [
        'Expression is char operator (op)',
        'Each case handles different operation',
        'Division case includes validation (zero check)',
        'Default catches invalid operators'
      ],
      output: `=== Simple Calculator ===
Operation: 20.0 / 4.0
Result: 5.0`
    },

    {
      example: 'Example 3: User Menu System with switch',
      code: `#include <stdio.h>

int main() {
    printf("=== Banking System Menu ===\\n");
    
    double balance = 5000.0;
    int choice = 3;
    
    printf("\\nCurrent Balance: $%.2f\\n", balance);
    printf("\\n1. Check Balance\\n");
    printf("2. Deposit\\n");
    printf("3. Withdraw\\n");
    printf("4. Exit\\n");
    printf("\\nEnter choice (1-4): %d\\n\\n", choice);
    
    switch (choice) {
        case 1:
            printf("Your current balance: $%.2f\\n", balance);
            break;
        case 2: {
            double deposit = 500.0;
            balance += deposit;
            printf("Deposited: $%.2f\\n", deposit);
            printf("New balance: $%.2f\\n", balance);
            break;
        }
        case 3: {
            double withdraw = 1000.0;
            if (withdraw > 0 && withdraw <= balance) {
                balance -= withdraw;
                printf("Withdrawn: $%.2f\\n", withdraw);
                printf("New balance: $%.2f\\n", balance);
            } else {
                printf("ERROR: Invalid withdrawal amount\\n");
            }
            break;
        }
        case 4:
            printf("Thank you for banking with us!\\n");
            break;
        default:
            printf("ERROR: Invalid choice. Please select 1-4\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Menu system with 4 options plus default',
        'Each case handles different transaction',
        'Braces used when declaring variables in case',
        'Default handles invalid input'
      ],
      output: `=== Banking System Menu ===

Current Balance: $5000.00

1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter choice (1-4): 3

Withdrawn: $1000.00
New balance: $4000.00`
    },

    {
      example: 'Example 4: Vowel Detector with Fall-through',
      code: `#include <stdio.h>
#include <ctype.h>

int main() {
    printf("=== Character Classifier ===\\n");
    
    char letters[] = {'a', 'b', 'e', 'x', 'i', 'o', 'u', 'y'};
    int vowels = 0, consonants = 0;
    
    for (int i = 0; i < 8; i++) {
        char ch = tolower(letters[i]);
        printf("'%c': ", ch);
        
        switch (ch) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':  // All vowels reach here (fall-through)
                printf("Vowel\\n");
                vowels++;
                break;
            default:
                printf("Consonant\\n");
                consonants++;
        }
    }
    
    printf("\\nTotal vowels: %d\\n", vowels);
    printf("Total consonants: %d\\n", consonants);
    
    return 0;
}`,
      explanation: [
        'Fall-through used intentionally for vowels',
        'Cases a, e, i, o, u all execute same code',
        'Break only after last case (case u)',
        'Default handles all other characters'
      ],
      output: `=== Character Classifier ===
'a': Vowel
'b': Consonant
'e': Vowel
'x': Consonant
'i': Vowel
'o': Vowel
'u': Vowel
'y': Consonant

Total vowels: 5
Total consonants: 3`
    }
  ],

  realWorldApplications: `Switch statements are everywhere in production code. Web servers use them to route HTTP requests (GET, POST, PUT, DELETE). Game engines use them for game state (MENU, PLAYING, PAUSED, GAME_OVER). Database drivers use them for SQL statement types (SELECT, INSERT, UPDATE, DELETE). Compilers use them to identify token types (KEYWORD, IDENTIFIER, NUMBER, OPERATOR). Network protocols parse message types with switch. Operating systems handle system calls with massive switch tables. Debuggers use them to decode CPU instruction opcodes. Graphics libraries route rendering commands. Audio engines switch between effect types (reverb, echo, chorus). IDEs switch on file extensions to choose syntax highlighting. Firmware uses switch statements for state machines (idle, processing, error, shutdown). The switch statement remains one of the most efficient control structures for discrete value selection.`
};
